import { createHash } from "crypto";
import type { PostAr } from "@/content/posts";
import { postsAr } from "@/content/posts-ar";
import { translateToArabic } from "@/lib/ai-translate";
import { splitHtml } from "@/lib/translate-html";
import { cmsRevision, cmsStorageCanWrite, loadCmsDocument, loadPostTranslations, updatePostTranslations } from "./store";
import type { CmsPost, PostTranslation, PostTranslations } from "./types";

/** A run that has not finished after this long was cut off (the route may run for 5 minutes). */
const RUN_LIMIT_MS = 6 * 60_000;
/** Pause after the 1st, 2nd, 3rd… failed run. */
const RETRY_AFTER_MS = [2, 10, 30, 60].map((m) => m * 60_000);

function fingerprint(post: CmsPost) {
  const { title, description, excerpt, category, html } = post;
  return createHash("sha256").update(JSON.stringify([title, description, excerpt, category, html])).digest("hex").slice(0, 20);
}

/** When the post may be translated next: 0 = now, Infinity = nothing to do. */
function dueAt(post: CmsPost, state: PostTranslation | undefined, now: number): number {
  if (postsAr[post.slug] || !post.title) return Infinity;
  const source = fingerprint(post);
  if (state?.source === source) return Infinity;
  const runEnds = Date.parse(state?.startedAt ?? "") + RUN_LIMIT_MS;
  if (runEnds > now) return runEnds;
  if (state?.attempts && state.failedSource === source) {
    return Date.parse(state.failedAt ?? "") + RETRY_AFTER_MS[Math.min(state.attempts, RETRY_AFTER_MS.length) - 1]!;
  }
  return 0;
}

/** Arabic name of a topic that other posts already use, so the blog's topic filter stays consistent. */
function knownCategory(category: string, posts: CmsPost[], translations: PostTranslations) {
  for (const p of posts) {
    if (p.category !== category) continue;
    const ar = postsAr[p.slug]?.category ?? translations[p.slug]?.post?.category;
    if (ar) return ar;
  }
  return undefined;
}

async function translatePost(post: CmsPost, category: string | undefined, vercelToken: string | null): Promise<PostAr> {
  const body = splitHtml(post.html);
  const fields = (["title", "description", "excerpt", "category"] as const).filter(
    (key) => post[key]?.trim() && !(key === "category" && category),
  );
  const plain = fields.map((key) => post[key].replace(/\s+/g, " ").trim());
  const translated = await translateToArabic([...plain, ...body.texts], vercelToken);
  const ar: PostAr = { html: body.join(translated.slice(fields.length)) };
  fields.forEach((key, i) => (ar[key] = translated[i]));
  if (category) ar.category = category;
  return ar;
}

// Runs every minute, so the (large) document is only read again after something changed or a retry is due.
let idle: { revision: string; until: number } | null = null;

export type TranslationRun = { translated?: string; failed?: string; error?: string };

/**
 * Translates the next post that has no up-to-date Arabic version: new posts, posts scheduled for later
 * (so both languages go live together) and posts edited after they were translated.
 * Posts with a hand-written version in posts-ar.ts are never touched.
 */
export async function translateNextPost(vercelToken: string | null): Promise<TranslationRun> {
  if (!cmsStorageCanWrite()) return {};
  const revision = await cmsRevision();
  if (revision && idle?.revision === revision && Date.now() < idle.until) return {};

  const [{ posts }, translations] = await Promise.all([loadCmsDocument(), loadPostTranslations(revision ?? undefined)]);
  const now = Date.now();
  const due = posts.map((post) => ({ post, at: dueAt(post, translations[post.slug], now) }));
  const post = due.find((d) => d.at <= now)?.post;
  if (!post) {
    idle = revision ? { revision, until: Math.min(...due.map((d) => d.at)) } : null;
    return {};
  }

  // Claim the post first, so a run that starts while this one is busy leaves it alone.
  const { slug } = post;
  const slugs = new Set(posts.map((p) => p.slug));
  const claimed = await updatePostTranslations(`Arabic translation started: ${slug}`, (current) => {
    if (dueAt(post, current[slug], Date.now()) > Date.now()) return null;
    const kept = Object.fromEntries(Object.entries(current).filter(([s]) => slugs.has(s)));
    return { ...kept, [slug]: { ...kept[slug], startedAt: new Date().toISOString() } };
  });
  if (!claimed) return {};

  const source = fingerprint(post);
  try {
    const ar = await translatePost(post, knownCategory(post.category, posts, translations), vercelToken);
    await updatePostTranslations(`Arabic translation: ${slug}`, (current) => ({
      ...current,
      [slug]: { post: ar, source, translatedAt: new Date().toISOString() },
    }));
    return { translated: slug };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Translation failed";
    console.error(`[cms] Arabic translation of "${slug}" failed`, message);
    await updatePostTranslations(`Arabic translation failed: ${slug}`, (current) => {
      const { post: ar, source: done, translatedAt, attempts = 0, failedSource } = current[slug] ?? {};
      return {
        ...current,
        [slug]: {
          ...(ar ? { post: ar, source: done, translatedAt } : {}),
          attempts: failedSource === source ? attempts + 1 : 1,
          failedAt: new Date().toISOString(),
          failedSource: source,
          error: message.slice(0, 400),
        },
      };
    });
    return { failed: slug, error: message };
  }
}

export type ArabicStatus = { state: "manual" | "ready" | "working" | "waiting" | "failed"; error?: string };

let stored: { revision: string; posts: { slug: string; source: string }[] } | null = null;

/** Arabic state of every stored post, for the admin. */
export async function arabicStatuses(): Promise<Record<string, ArabicStatus>> {
  // The admin asks every half minute; the large document is only read again after something changed.
  const revision = await cmsRevision();
  let posts = revision && stored?.revision === revision ? stored.posts : null;
  if (!posts) {
    posts = (await loadCmsDocument()).posts.map((post) => ({ slug: post.slug, source: fingerprint(post) }));
    stored = revision ? { revision, posts } : null;
  }
  const translations = await loadPostTranslations(revision ?? undefined);
  return Object.fromEntries(
    posts.map((post): [string, ArabicStatus] => {
      if (postsAr[post.slug]) return [post.slug, { state: "manual" }];
      const t = translations[post.slug];
      const { source } = post;
      if (t?.source === source) return [post.slug, { state: "ready" }];
      if (Date.parse(t?.startedAt ?? "") + RUN_LIMIT_MS > Date.now()) return [post.slug, { state: "working" }];
      if (t?.failedSource === source) return [post.slug, { state: "failed", error: t.error }];
      return [post.slug, { state: "waiting" }];
    }),
  );
}
