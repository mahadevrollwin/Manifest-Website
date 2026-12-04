import { put, list, del } from "@vercel/blob";
import { promises as fs } from "fs";
import path from "path";
import type { CmsDocument } from "./types";
import { buildDefaultCmsDocument } from "./defaults";

const BLOB_PATHNAME = "cms/content.json";
const LOCAL_PATH = path.join(process.cwd(), ".data", "cms-content.json");

function hasBlob() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim());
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
  await fs.writeFile(LOCAL_PATH, JSON.stringify(doc, null, 2), "utf8");
}

async function readBlob(): Promise<CmsDocument | null> {
  const { blobs } = await list({ prefix: BLOB_PATHNAME, limit: 10 });
  const match = blobs.find((b) => b.pathname === BLOB_PATHNAME) ?? blobs[0];
  if (!match) return null;
  const res = await fetch(match.url, { cache: "no-store" });
  if (!res.ok) return null;
  return (await res.json()) as CmsDocument;
}

async function writeBlob(doc: CmsDocument) {
  // Replace any previous content.json versions so the store stays a single document.
  const { blobs } = await list({ prefix: "cms/", limit: 50 });
  await Promise.all(blobs.filter((b) => b.pathname.startsWith("cms/content")).map((b) => del(b.url)));
  await put(BLOB_PATHNAME, JSON.stringify(doc), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

/** Returns the published CMS document, or the built-in defaults when nothing is published yet. */
export async function loadCmsDocument(): Promise<CmsDocument> {
  try {
    const stored = hasBlob() ? await readBlob() : await readLocal();
    if (stored?.version === 1 && stored.site && stored.pages) return stored;
  } catch (error) {
    console.error("[cms] Failed to load stored content; using defaults.", error);
  }
  return buildDefaultCmsDocument();
}

/** Persists the document. Uses Vercel Blob in production when configured; otherwise a local .data file. */
export async function saveCmsDocument(doc: CmsDocument): Promise<CmsDocument> {
  const next: CmsDocument = { ...doc, version: 1, updatedAt: new Date().toISOString() };
  if (hasBlob()) await writeBlob(next);
  else await writeLocal(next);
  return next;
}

export async function uploadCmsAsset(file: File): Promise<{ url: string; name: string }> {
  const name = file.name.replace(/[^\w.\-]+/g, "-");
  if (hasBlob()) {
    const blob = await put(`cms/uploads/${Date.now()}-${name}`, file, { access: "public", addRandomSuffix: true });
    return { url: blob.url, name: file.name };
  }
  const dir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(dir, { recursive: true });
  const filename = `${Date.now()}-${name}`;
  const buf = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(dir, filename), buf);
  return { url: `/uploads/${filename}`, name: file.name };
}

export function cmsStorageMode(): "blob" | "local" {
  return hasBlob() ? "blob" : "local";
}
