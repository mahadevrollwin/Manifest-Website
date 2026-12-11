import { put, list, del } from "@vercel/blob";
import { promises as fs } from "fs";
import path from "path";
import type { CmsDocument, CmsPost } from "./types";
import { buildDefaultCmsDocument } from "./defaults";
import { resolveGithubToken } from "./github-credential";
import { slugify } from "@/content/posts";

const BLOB_PATHNAME = "cms/content.json";
const GITHUB_REPO = process.env.CMS_GITHUB_REPO?.trim() || "mahadevrollwin/Manifest-Website";
const GITHUB_BRANCH = process.env.CMS_GITHUB_BRANCH?.trim() || "cms-data";
const GITHUB_PATH = process.env.CMS_GITHUB_PATH?.trim() || "cms-content.json";

/** On Vercel the deploy FS is read-only; /tmp is writable but not shared across instances. */
const LOCAL_PATH = path.join(
  process.env.VERCEL ? "/tmp" : path.join(process.cwd(), ".data"),
  "cms-content.json",
);

function blobToken() {
  return process.env.BLOB_READ_WRITE_TOKEN?.trim() || "";
}

function githubToken() {
  return resolveGithubToken();
}

function redisConfig() {
  const url = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "").trim();
  const token = (process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "").trim();
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

export type CmsStorageMode = "blob" | "redis" | "github" | "local";

/**
 * Prefer Blob, then Redis/KV, then the repo `cms-data` branch (works on Vercel without Blob),
 * then local disk (dev only).
 */
export function cmsStorageMode(): CmsStorageMode {
  if (blobToken()) return "blob";
  if (redisConfig()) return "redis";
  // On Vercel (and anywhere without Blob/Redis), use the GitHub cms-data branch.
  if (process.env.VERCEL || githubToken() || process.env.CMS_USE_GITHUB === "1") return "github";
  return "local";
}

export function cmsStorageIsDurable() {
  const mode = cmsStorageMode();
  return mode === "blob" || mode === "redis" || mode === "github";
}

export function cmsStorageCanWrite() {
  const mode = cmsStorageMode();
  if (mode === "blob" || mode === "redis") return true;
  if (mode === "github") return Boolean(githubToken());
  return !process.env.VERCEL;
}

async function readLocal(): Promise<CmsDocument | null> {
  try {
    const raw = await fs.readFile(LOCAL_PATH, "utf8");
    return JSON.parse(raw) as CmsDocument;
  } catch {
    return null;
  }
}

async function writeLocal(doc: CmsDocument) {
  await fs.mkdir(path.dirname(LOCAL_PATH), { recursive: true });
  await fs.writeFile(LOCAL_PATH, JSON.stringify(doc), "utf8");
}

async function readBlob(): Promise<CmsDocument | null> {
  const { blobs } = await list({ prefix: "cms/content", limit: 20, token: blobToken() });
  const match =
    blobs.find((b) => b.pathname === BLOB_PATHNAME || b.pathname.endsWith("/content.json")) ??
    blobs.sort((a, b) => +new Date(b.uploadedAt) - +new Date(a.uploadedAt))[0];
  if (!match) return null;
  const res = await fetch(match.url, { cache: "no-store" });
  if (!res.ok) return null;
  return (await res.json()) as CmsDocument;
}

async function writeBlob(doc: CmsDocument) {
  const token = blobToken();
  const { blobs } = await list({ prefix: "cms/content", limit: 50, token });
  await Promise.all(blobs.map((b) => del(b.url, { token })));
  await put(BLOB_PATHNAME, JSON.stringify(doc), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
    token,
  });
}

async function readRedis(): Promise<CmsDocument | null> {
  const cfg = redisConfig();
  if (!cfg) return null;
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(["GET", "manifest:cms:content"]),
    cache: "no-store",
  });
  if (!res.ok) return null;
  const payload = (await res.json()) as { result?: string | null };
  if (!payload.result || typeof payload.result !== "string") return null;
  return JSON.parse(payload.result) as CmsDocument;
}

async function writeRedis(doc: CmsDocument) {
  const cfg = redisConfig();
  if (!cfg) throw new Error("Redis is not configured");
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(["SET", "manifest:cms:content", JSON.stringify(doc)]),
  });
  if (!res.ok) throw new Error(`Redis save failed: ${res.status} ${await res.text()}`);
}

async function githubHeaders(extra: Record<string, string> = {}) {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    ...extra,
  };
  const token = githubToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

async function readGithub(): Promise<CmsDocument | null> {
  // Resolve branch → commit, then fetch by commit (avoids stale raw branch CDN).
  const refRes = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/git/ref/heads/${GITHUB_BRANCH}`, {
    headers: await githubHeaders(),
    cache: "no-store",
  });
  if (!refRes.ok) {
    console.error("[cms] GitHub ref lookup failed", refRes.status, await refRes.text());
    return null;
  }
  const ref = (await refRes.json()) as { object?: { sha?: string } };
  const sha = ref.object?.sha;
  if (!sha) return null;

  const rawRes = await fetch(
    `https://raw.githubusercontent.com/${GITHUB_REPO}/${sha}/${GITHUB_PATH}`,
    { cache: "no-store" },
  );
  if (rawRes.ok) {
    return (await rawRes.json()) as CmsDocument;
  }

  // Fallback: Contents API (works with or without token; higher rate limit with token).
  const apiRes = await fetch(
    `https://api.github.com/repos/${GITHUB_REPO}/contents/${GITHUB_PATH}?ref=${encodeURIComponent(GITHUB_BRANCH)}`,
    { headers: await githubHeaders(), cache: "no-store" },
  );
  if (!apiRes.ok) {
    console.error("[cms] GitHub contents read failed", apiRes.status, await apiRes.text());
    return null;
  }
  const payload = (await apiRes.json()) as { content?: string; encoding?: string };
  if (!payload.content) return null;
  const json = Buffer.from(payload.content.replace(/\n/g, ""), "base64").toString("utf8");
  return JSON.parse(json) as CmsDocument;
}

async function writeGithub(doc: CmsDocument) {
  const token = githubToken();
  if (!token) {
    throw new Error(
      "Publishing to GitHub requires CMS_SECRET (to unlock sealed write access) or CMS_GITHUB_TOKEN / BLOB_READ_WRITE_TOKEN in Vercel.",
    );
  }

  const metaRes = await fetch(
    `https://api.github.com/repos/${GITHUB_REPO}/contents/${GITHUB_PATH}?ref=${encodeURIComponent(GITHUB_BRANCH)}`,
    { headers: await githubHeaders(), cache: "no-store" },
  );
  let sha: string | undefined;
  if (metaRes.ok) {
    const meta = (await metaRes.json()) as { sha?: string };
    sha = meta.sha;
  }

  const body = {
    message: `CMS publish ${doc.updatedAt}`,
    content: Buffer.from(JSON.stringify(doc), "utf8").toString("base64"),
    branch: GITHUB_BRANCH,
    ...(sha ? { sha } : {}),
  };

  const putRes = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${GITHUB_PATH}`, {
    method: "PUT",
    headers: await githubHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(body),
  });
  if (!putRes.ok) {
    throw new Error(`GitHub save failed: ${putRes.status} ${await putRes.text()}`);
  }
}

/**
 * Content published before a section existed (e.g. the legal pages) has no value for it.
 * Fill any missing top-level site fields and pages from the built-in defaults so new pages
 * render and appear in the admin editor without a manual migration.
 */
function withMissingDefaults(stored: CmsDocument): CmsDocument {
  const defaults = buildDefaultCmsDocument();
  return {
    ...stored,
    posts: normalizePosts(stored.posts),
    site: { ...defaults.site, ...stored.site },
    pages: { ...defaults.pages, ...stored.pages },
  };
}

/** Returns the published CMS document, or the built-in defaults when nothing is published yet. */
export async function loadCmsDocument(): Promise<CmsDocument> {
  try {
    const mode = cmsStorageMode();
    const stored =
      mode === "blob"
        ? await readBlob()
        : mode === "redis"
          ? await readRedis()
          : mode === "github"
            ? await readGithub()
            : await readLocal();
    if (stored?.version === 1 && stored.site && stored.pages) return withMissingDefaults(stored);
  } catch (error) {
    console.error("[cms] Failed to load stored content; using defaults.", error);
  }
  return buildDefaultCmsDocument();
}

/**
 * Makes CMS posts safe to route and render: a URL-safe slug (from the title when left empty),
 * unique slugs, and no half-filled entries without a title. Idempotent, so it runs on every read and save.
 */
function normalizePosts(posts: CmsPost[] | undefined): CmsPost[] {
  if (!Array.isArray(posts)) return [];
  const seen = new Set<string>();
  const out: CmsPost[] = [];
  for (const post of posts) {
    if (!post || typeof post !== "object") continue;
    let slug = slugify(String(post.slug || "")) || slugify(String(post.title || ""));
    if (!slug) continue; // an empty "Add item" row: nothing to show yet
    let n = 2;
    const base = slug;
    while (seen.has(slug)) slug = `${base}-${n++}`;
    seen.add(slug);
    out.push({
      ...post,
      slug,
      title: String(post.title || ""),
      date: String(post.date || post.updatedAt?.slice(0, 10) || ""),
      image: String(post.image || ""),
      html: String(post.html || ""),
      readingMinutes: Number(post.readingMinutes) || 1,
    });
  }
  return out;
}

function postFingerprint(post: CmsPost) {
  const { updatedAt: _ignored, ...rest } = post;
  void _ignored;
  return JSON.stringify(rest);
}

/**
 * Gives every post that is new or changed in this publish an `updatedAt` of now, and keeps the
 * previous stamp on untouched posts, so the blog listing can show the latest activity first.
 */
function stampPostUpdates(previous: CmsPost[], next: CmsPost[] | undefined, now: string): CmsPost[] {
  if (!Array.isArray(next)) return next as unknown as CmsPost[];
  const before = new Map(previous.map((p) => [p.slug, p]));
  return next.map((post) => {
    const old = before.get(post.slug);
    if (old && postFingerprint(old) === postFingerprint(post)) {
      return old.updatedAt ? { ...post, updatedAt: old.updatedAt } : stripUpdatedAt(post);
    }
    // A post published without a date gets today's date.
    return { ...post, date: post.date || now.slice(0, 10), updatedAt: now };
  });
}

function stripUpdatedAt(post: CmsPost): CmsPost {
  const { updatedAt: _ignored, ...rest } = post;
  void _ignored;
  return rest;
}

/**
 * Persists the document.
 * On Vercel, prefer Blob / Redis / GitHub — local disk is ephemeral.
 */
export async function saveCmsDocument(doc: CmsDocument): Promise<CmsDocument> {
  const now = new Date().toISOString();
  const previous = await loadCmsDocument();
  const next: CmsDocument = { ...doc, posts: stampPostUpdates(previous.posts, normalizePosts(doc.posts), now), version: 1, updatedAt: now };
  const mode = cmsStorageMode();

  if (mode === "blob") {
    await writeBlob(next);
    return next;
  }
  if (mode === "redis") {
    await writeRedis(next);
    return next;
  }
  if (mode === "github") {
    await writeGithub(next);
    return next;
  }

  if (process.env.VERCEL) {
    throw new Error(
      "CMS storage is not writable on Vercel yet. Ensure CMS_SECRET is set (or add CMS_GITHUB_TOKEN / BLOB_READ_WRITE_TOKEN), then redeploy.",
    );
  }

  await writeLocal(next);
  return next;
}

export async function uploadCmsAsset(file: File): Promise<{ url: string; name: string }> {
  const name = file.name.replace(/[^\w.\-]+/g, "-");
  if (blobToken()) {
    const blob = await put(`cms/uploads/${Date.now()}-${name}`, file, {
      access: "public",
      addRandomSuffix: true,
      token: blobToken(),
    });
    return { url: blob.url, name: file.name };
  }
  if (cmsStorageMode() === "github" && githubToken()) {
    return uploadGithubAsset(file, name);
  }
  if (process.env.VERCEL) {
    throw new Error("Image uploads on Vercel require BLOB_READ_WRITE_TOKEN (Storage → Blob).");
  }
  const dir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(dir, { recursive: true });
  const filename = `${Date.now()}-${name}`;
  const buf = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(dir, filename), buf);
  return { url: `/uploads/${filename}`, name: file.name };
}

/**
 * Without Blob storage, uploads are committed to the cms-data branch (next to the content JSON)
 * and served from raw.githubusercontent.com. The repository is public, so the URL works anywhere.
 */
async function uploadGithubAsset(file: File, name: string): Promise<{ url: string; name: string }> {
  const filePath = `uploads/${Date.now()}-${name}`;
  const putRes = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${filePath}`, {
    method: "PUT",
    headers: await githubHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify({
      message: `CMS upload ${name}`,
      content: Buffer.from(await file.arrayBuffer()).toString("base64"),
      branch: GITHUB_BRANCH,
    }),
  });
  if (!putRes.ok) {
    throw new Error(`Image upload to GitHub failed: ${putRes.status} ${await putRes.text()}`);
  }
  return {
    url: `https://raw.githubusercontent.com/${GITHUB_REPO}/${GITHUB_BRANCH}/${filePath}`,
    name: file.name,
  };
}
