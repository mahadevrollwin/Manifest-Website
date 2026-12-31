import { cacheLife, cacheTag } from "next/cache";
import { isPostLive } from "@/content/posts";
import { loadCmsDocument, loadPostTranslations } from "./store";
import type { CmsDocument, CmsServicePage, CmsSite } from "./types";

/**
 * Published CMS document, cached so every public page is prerendered and a link
 * prefetch carries the whole page: navigation is instant, with no loading screen.
 *
 * Publishing in the admin calls `updateTag("cms")` (or `revalidateTag("cms")` from the
 * route handler), which expires this entry and the prerendered pages built from it, so
 * edits still go live on the next request. The hourly revalidate is only a safety net.
 *
 * Scheduled posts are left out until their time. The cache is set to refresh when the next one is
 * due, and the /api/cms/scheduled/ cron job expires it at that minute even without any visitors.
 *
 * Posts that were translated automatically carry their Arabic version in `ar`.
 */
export async function getCms(): Promise<CmsDocument> {
  "use cache";
  cacheTag("cms");
  const [doc, translations] = await Promise.all([
    loadCmsDocument(),
    loadPostTranslations().catch((error) => {
      console.error("[cms] Failed to load Arabic translations", error);
      return null;
    }),
  ]);
  const now = Date.now();
  const nextDue = Math.min(...doc.posts.filter((p) => !isPostLive(p, now)).map((p) => Date.parse(p.publishAt!) || Infinity));
  // Same as the "hours" profile, but refreshed earlier when a scheduled post is due within the hour.
  cacheLife({ stale: 300, revalidate: Math.min(translations ? 3600 : 60, Math.max(1, Math.ceil((nextDue - now) / 1000))), expire: 86400 });
  const posts = doc.posts
    .filter((p) => isPostLive(p, now))
    .map((p) => {
      const ar = translations?.[p.slug]?.post;
      return ar ? { ...p, ar } : p;
    });
  return { ...doc, posts };
}

export async function getCmsSite(): Promise<CmsSite> {
  return (await getCms()).site;
}

export async function getCmsServicePage(id: string): Promise<CmsServicePage | null> {
  const doc = await getCms();
  return doc.servicePages[id] ?? null;
}

/** Deep-get a value from the CMS document by dot path (e.g. "pages.home.heroTitle"). */
export function getAtPath(doc: CmsDocument, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, key) => {
    if (acc && typeof acc === "object" && key in (acc as object)) return (acc as Record<string, unknown>)[key];
    return undefined;
  }, doc);
}

/** Deep-set a value on a cloned document by dot path. */
export function setAtPath(doc: CmsDocument, path: string, value: unknown): CmsDocument {
  const clone = structuredClone(doc);
  const parts = path.split(".");
  let cur: Record<string, unknown> = clone as unknown as Record<string, unknown>;
  for (let i = 0; i < parts.length - 1; i++) {
    const key = parts[i]!;
    if (!cur[key] || typeof cur[key] !== "object") cur[key] = {};
    cur = cur[key] as Record<string, unknown>;
  }
  cur[parts[parts.length - 1]!] = value;
  return clone;
}
