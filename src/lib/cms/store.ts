import { put, list, del } from "@vercel/blob";
import { promises as fs } from "fs";
import path from "path";
import type { CmsDocument } from "./types";
import { buildDefaultCmsDocument } from "./defaults";

const BLOB_PATHNAME = "cms/content.json";
/** On Vercel the deploy FS is read-only; /tmp is writable but not shared across instances. */
const LOCAL_PATH = path.join(
  process.env.VERCEL ? "/tmp" : path.join(process.cwd(), ".data"),
  "cms-content.json",
);

function blobToken() {
  return process.env.BLOB_READ_WRITE_TOKEN?.trim() || "";
}

function redisConfig() {
  const url = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "").trim();
  const token = (process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "").trim();
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

export type CmsStorageMode = "blob" | "redis" | "local";

export function cmsStorageMode(): CmsStorageMode {
  if (blobToken()) return "blob";
  if (redisConfig()) return "redis";
  return "local";
}

export function cmsStorageIsDurable() {
  const mode = cmsStorageMode();
  return mode === "blob" || mode === "redis";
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
  if (!payload.result) return null;
  return typeof payload.result === "string" ? (JSON.parse(payload.result) as CmsDocument) : null;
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
  if (!res.ok) {
    throw new Error(`Redis save failed: ${res.status} ${await res.text()}`);
  }
}

/** Returns the published CMS document, or the built-in defaults when nothing is published yet. */
export async function loadCmsDocument(): Promise<CmsDocument> {
  try {
    const mode = cmsStorageMode();
    const stored =
      mode === "blob" ? await readBlob() : mode === "redis" ? await readRedis() : await readLocal();
    if (stored?.version === 1 && stored.site && stored.pages) return stored;
  } catch (error) {
    console.error("[cms] Failed to load stored content; using defaults.", error);
  }
  return buildDefaultCmsDocument();
}

/**
 * Persists the document.
 * On Vercel, local disk is ephemeral — Blob or Redis/KV is required for publishes to stick.
 */
export async function saveCmsDocument(doc: CmsDocument): Promise<CmsDocument> {
  const next: CmsDocument = { ...doc, version: 1, updatedAt: new Date().toISOString() };
  const mode = cmsStorageMode();

  if (mode === "blob") {
    await writeBlob(next);
    return next;
  }
  if (mode === "redis") {
    await writeRedis(next);
    return next;
  }

  if (process.env.VERCEL) {
    throw new Error(
      "CMS storage is not durable on Vercel. Create a Blob store (Storage → Blob) or a Redis/KV store so BLOB_READ_WRITE_TOKEN or KV_REST_API_URL/TOKEN are set, then redeploy.",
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
