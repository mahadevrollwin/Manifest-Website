import { put, list, del } from "@vercel/blob";
import { promises as fs } from "fs";
import path from "path";
import type { CmsDocument, CmsPost, PostTranslations } from "./types";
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

/** Commit the CMS branch points at right now, or null when GitHub can't be read. */
async function githubHeadSha(): Promise<string | null> {
  const refRes = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/git/ref/heads/${GITHUB_BRANCH}`, {
    headers: await githubHeaders(),
    cache: "no-store",
  });
  if (!refRes.ok) {
    console.error("[cms] GitHub ref lookup failed", refRes.status, await refRes.text());
    return null;
  }
  const ref = (await refRes.json()) as { object?: { sha?: string } };
  return ref.object?.sha || null;
}

async function readGithub(): Promise<CmsDocument | null> {
  // Resolve branch → commit, then fetch by commit (avoids stale raw branch CDN).
  const sha = await githubHeadSha();
  if (!sha) return null;

  const rawRes = await fetch(
    `https://raw.githubusercontent.com/${GITHUB_REPO}/${sha}/${GITHUB_PATH}`,
    { cache: "no-store" },
  );
  if (rawRes.ok) {
    return (await rawRes.json()) as CmsDocument;
  }

  // Fallback: Contents API, asking for the raw file (the JSON form leaves `content` empty over 1 MB).
  const apiRes = await fetch(
    `https://api.github.com/repos/${GITHUB_REPO}/contents/${GITHUB_PATH}?ref=${encodeURIComponent(sha)}`,
    { headers: await githubHeaders({ Accept: "application/vnd.github.raw+json" }), cache: "no-store" },
  );
  if (!apiRes.ok) {
    console.error("[cms] GitHub contents read failed", apiRes.status, await apiRes.text());
    return null;
  }
  return (await apiRes.json()) as CmsDocument;
}

/**
 * Commits one file to the CMS branch through the Git Data API (blob → tree → commit → ref). Unlike the
 * Contents API it handles files of many megabytes, so a long blog post never blocks a publish.
 * Other files on the branch are left as they are. `build` receives the commit being built on and runs
 * again if another write moved the branch in the meantime; returning null cancels the commit.
 */
async function commitGithubFile(
  filePath: string,
  build: (headSha: string) => Promise<{ content: string; message: string } | null>,
): Promise<boolean> {
  const token = githubToken();
  if (!token) {
    throw new Error(
      "Publishing to GitHub requires CMS_SECRET (to unlock sealed write access) or CMS_GITHUB_TOKEN / BLOB_READ_WRITE_TOKEN in Vercel.",
    );
  }
  const api = `https://api.github.com/repos/${GITHUB_REPO}/git`;
  const json = { "Content-Type": "application/json" };

  async function call<T>(url: string, init: RequestInit = {}): Promise<T> {
    const res = await fetch(url, {
      ...init,
      headers: await githubHeaders(init.body ? json : {}),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`GitHub save failed: ${res.status} ${await res.text()}`);
    return (await res.json()) as T;
  }

  let saved = { content: "", sha: "" };
  // Retry once if another publish moved the branch between reading and updating it.
  for (let attempt = 0; ; attempt++) {
    const ref = await call<{ object: { sha: string } }>(`${api}/ref/heads/${GITHUB_BRANCH}`);
    const file = await build(ref.object.sha);
    if (!file) return false;
    if (!saved.sha || saved.content !== file.content) {
      const blob = await call<{ sha: string }>(`${api}/blobs`, {
        method: "POST",
        body: JSON.stringify({ content: Buffer.from(file.content, "utf8").toString("base64"), encoding: "base64" }),
      });
      saved = { content: file.content, sha: blob.sha };
    }
    const parent = await call<{ tree: { sha: string } }>(`${api}/commits/${ref.object.sha}`);
    const tree = await call<{ sha: string }>(`${api}/trees`, {
      method: "POST",
      body: JSON.stringify({
        base_tree: parent.tree.sha,
        tree: [{ path: filePath, mode: "100644", type: "blob", sha: saved.sha }],
      }),
    });
    const commit = await call<{ sha: string }>(`${api}/commits`, {
      method: "POST",
      body: JSON.stringify({ message: file.message, tree: tree.sha, parents: [ref.object.sha] }),
    });
    try {
      await call(`${api}/refs/heads/${GITHUB_BRANCH}`, {
        method: "PATCH",
        body: JSON.stringify({ sha: commit.sha, force: false }),
      });
      return true;
    } catch (error) {
      if (attempt >= 1) throw error;
    }
  }
}

async function writeGithub(doc: CmsDocument) {
  const content = JSON.stringify(doc);
  await commitGithubFile(GITHUB_PATH, async () => ({ content, message: `CMS publish ${doc.updatedAt}` }));
}

/* ------------------------------------------------------------------------------------------------
 * Automatic Arabic translations live in their own file next to the content document, so saving one
 * can never overwrite something published in the admin at the same moment, and the other way round.
 * ---------------------------------------------------------------------------------------------- */

const TRANSLATIONS_FILE = "posts-ar.json";
const TRANSLATIONS_REDIS_KEY = "manifest:cms:posts-ar";

async function redisCommand(command: string[]): Promise<string | null> {
  const cfg = redisConfig()!;
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: { Authorization: `Bearer ${cfg.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Redis request failed: ${res.status}`);
  return ((await res.json()) as { result?: string | null }).result ?? null;
}

/** Saved translations by post slug. Throws when they can't be read, so a bad read is never saved back. */
export async function loadPostTranslations(atSha?: string): Promise<PostTranslations> {
  const mode = cmsStorageMode();
  if (mode === "github") {
    const sha = atSha ?? (await githubHeadSha());
    if (!sha) throw new Error("GitHub can't be read right now");
    const res = await fetch(`https://raw.githubusercontent.com/${GITHUB_REPO}/${sha}/${TRANSLATIONS_FILE}`, {
      cache: "no-store",
    });
    if (res.status === 404) return {};
    if (!res.ok) throw new Error(`Reading translations failed: ${res.status}`);
    return (await res.json()) as PostTranslations;
  }
  if (mode === "redis") {
    return JSON.parse((await redisCommand(["GET", TRANSLATIONS_REDIS_KEY])) || "{}") as PostTranslations;
  }
  if (mode === "blob") {
    const { blobs } = await list({ prefix: `cms/${TRANSLATIONS_FILE}`, limit: 1, token: blobToken() });
    if (!blobs[0]) return {};
    const res = await fetch(`${blobs[0].url}?v=${+new Date(blobs[0].uploadedAt)}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`Reading translations failed: ${res.status}`);
    return (await res.json()) as PostTranslations;
  }
  try {
    return JSON.parse(await fs.readFile(path.join(path.dirname(LOCAL_PATH), TRANSLATIONS_FILE), "utf8")) as PostTranslations;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return {};
    throw error;
  }
}

/** Reads, changes and saves the translations. `change` returns null to leave them as they are. */
export async function updatePostTranslations(
  message: string,
  change: (current: PostTranslations) => PostTranslations | null,
): Promise<boolean> {
  const mode = cmsStorageMode();
  if (mode === "github") {
    return commitGithubFile(TRANSLATIONS_FILE, async (sha) => {
      const next = change(await loadPostTranslations(sha));
      return next && { content: JSON.stringify(next), message };
    });
  }
  const next = change(await loadPostTranslations());
  if (!next) return false;
  const content = JSON.stringify(next);
  if (mode === "redis") {
    await redisCommand(["SET", TRANSLATIONS_REDIS_KEY, content]);
  } else if (mode === "blob") {
    await put(`cms/${TRANSLATIONS_FILE}`, content, {
      access: "public",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true,
      token: blobToken(),
    });
  } else {
    await fs.mkdir(path.dirname(LOCAL_PATH), { recursive: true });
    await fs.writeFile(path.join(path.dirname(LOCAL_PATH), TRANSLATIONS_FILE), content, "utf8");
  }
  return true;
}

/** Changes whenever anything stored in the CMS changes; null when the storage has no such marker. */
export async function cmsRevision(): Promise<string | null> {
  return cmsStorageMode() === "github" ? githubHeadSha() : null;
}

/* ------------------------------------------------------------------------------------------------
 * Publish staging. Vercel caps a request body at 4.5 MB, so the admin sends a large section as
 * gzip-compressed pieces: each piece is staged here first, then the publish names the pieces.
 * GitHub pieces are bare git blobs (no commit, nothing appears on the branch).
 * ---------------------------------------------------------------------------------------------- */

const STAGE_ID = /^(gh:[0-9a-f]{40}|local:[0-9a-f-]{36}|redis:[0-9a-f-]{36}|blob:https:\/\/[a-z0-9.-]+\.blob\.vercel-storage\.com\/\S+)$/i;

export function isStageId(id: unknown): id is string {
  return typeof id === "string" && STAGE_ID.test(id);
}

export async function stageCmsBytes(bytes: Buffer): Promise<string> {
  const mode = cmsStorageMode();
  if (mode === "github") {
    if (!githubToken()) throw new Error("GitHub write access is not configured.");
    const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/git/blobs`, {
      method: "POST",
      headers: await githubHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ content: bytes.toString("base64"), encoding: "base64" }),
    });
    if (!res.ok) throw new Error(`Staging failed: ${res.status} ${await res.text()}`);
    return `gh:${((await res.json()) as { sha: string }).sha}`;
  }
  if (mode === "blob") {
    const blob = await put(`cms/staging/${crypto.randomUUID()}`, bytes, {
      access: "public",
      addRandomSuffix: true,
      token: blobToken(),
    });
    return `blob:${blob.url}`;
  }
  const id = crypto.randomUUID();
  if (mode === "redis") {
    const cfg = redisConfig()!;
    const res = await fetch(cfg.url, {
      method: "POST",
      headers: { Authorization: `Bearer ${cfg.token}`, "Content-Type": "application/json" },
      body: JSON.stringify(["SET", `manifest:cms:stage:${id}`, bytes.toString("base64"), "EX", "3600"]),
    });
    if (!res.ok) throw new Error(`Staging failed: ${res.status}`);
    return `redis:${id}`;
  }
  const dir = path.join(path.dirname(LOCAL_PATH), "staging");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, id), bytes);
  return `local:${id}`;
}

export async function readStagedCmsBytes(id: string): Promise<Buffer> {
  if (!isStageId(id)) throw new Error("Invalid upload piece");
  const [kind, ...rest] = id.split(":");
  const ref = rest.join(":");
  if (kind === "gh") {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/git/blobs/${ref}`, {
      headers: await githubHeaders({ Accept: "application/vnd.github.raw+json" }),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Reading staged piece failed: ${res.status}`);
    return Buffer.from(await res.arrayBuffer());
  }
  if (kind === "blob") {
    const res = await fetch(ref, { cache: "no-store" });
    if (!res.ok) throw new Error(`Reading staged piece failed: ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await del(ref, { token: blobToken() }).catch(() => {});
    return buf;
  }
  if (kind === "redis") {
    const cfg = redisConfig();
    if (!cfg) throw new Error("Redis is not configured");
    const res = await fetch(cfg.url, {
      method: "POST",
      headers: { Authorization: `Bearer ${cfg.token}`, "Content-Type": "application/json" },
      body: JSON.stringify(["GET", `manifest:cms:stage:${ref}`]),
      cache: "no-store",
    });
    const payload = (await res.json()) as { result?: string | null };
    if (!payload.result) throw new Error("Staged piece expired; publish again.");
    return Buffer.from(payload.result, "base64");
  }
  const file = path.join(path.dirname(LOCAL_PATH), "staging", ref);
  const buf = await fs.readFile(file);
  await fs.rm(file, { force: true });
  return buf;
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
    pages: {
      ...defaults.pages,
      ...stored.pages,
      // The "Our story" section gained fields after the About page was first published.
      about: { ...defaults.pages.about, ...stored.pages.about },
    },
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

let scheduleMemo: { sha: string; times: number[] } | null = null;

/**
 * Go-live times of all posts that have a schedule. Called every minute by the cron job, so on GitHub
 * storage the (large) document is only downloaded again after the branch has moved.
 */
export async function loadPostSchedule(): Promise<number[]> {
  const sha = cmsStorageMode() === "github" ? await githubHeadSha() : null;
  if (sha && scheduleMemo?.sha === sha) return scheduleMemo.times;
  const { posts, updatedAt } = await loadCmsDocument();
  const times = posts.map((p) => Date.parse(p.publishAt || "")).filter((t) => !Number.isNaN(t));
  // Never remember the built-in defaults that stand in when the stored document can't be read.
  if (sha && updatedAt !== new Date(0).toISOString()) scheduleMemo = { sha, times };
  return times;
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
    const { publishAt, ...rest } = post;
    out.push({
      ...rest,
      ...(publishAt ? { publishAt: String(publishAt) } : {}),
      slug,
      title: String(post.title || ""),
      // Stray spaces would make the blog listing show the same topic filter twice.
      category: String(post.category || "").replace(/\s+/g, " ").trim(),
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
