"use server";

import { gunzipSync } from "zlib";
import { updateTag, revalidatePath } from "next/cache";
import { isCmsAuthenticated } from "./auth";
import { setAtPath } from "./get";
import {
  cmsStorageCanWrite,
  cmsStorageMode,
  isStageId,
  loadCmsDocument,
  readStagedCmsBytes,
  saveCmsDocument,
} from "./store";
import type { CmsDocument } from "./types";

export type PublishResult =
  | { ok: true; updatedAt: string; storage: ReturnType<typeof cmsStorageMode> }
  | { ok: false; error: string; storage: ReturnType<typeof cmsStorageMode> };

const WRITE_SETUP_ERROR =
  "Publishing needs durable write access. Ensure CMS_SECRET matches the value used to seal the GitHub credential (or set CMS_GITHUB_TOKEN / BLOB_READ_WRITE_TOKEN), then redeploy.";

/**
 * Saves CMS content and immediately expires the public `getCms()` cache.
 * Prefer this over the route handler so `updateTag` can force fresh reads.
 */
export async function publishCmsSection(path: string, value: unknown): Promise<PublishResult> {
  if (!(await isCmsAuthenticated())) {
    return { ok: false, error: "Unauthorized", storage: cmsStorageMode() };
  }
  if (!path) {
    return { ok: false, error: "Missing path", storage: cmsStorageMode() };
  }
  if (process.env.VERCEL && !cmsStorageCanWrite()) {
    return {
      ok: false,
      error: WRITE_SETUP_ERROR,
      storage: cmsStorageMode(),
    };
  }

  try {
    const current = await loadCmsDocument();
    const next = setAtPath(current, path, value);
    const saved = await saveCmsDocument(next);
    // Expire the cached CMS document and the prerendered pages built from it.
    updateTag("cms");
    revalidatePath("/", "layout");
    revalidatePath("/");
    return { ok: true, updatedAt: saved.updatedAt, storage: cmsStorageMode() };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Save failed",
      storage: cmsStorageMode(),
    };
  }
}

/** Largest section a staged publish may unpack to, as a guard against runaway uploads. */
const MAX_SECTION_BYTES = 60_000_000;

/**
 * Publishes a section that the admin sent as gzip pieces through /api/cms/stage/ (any size).
 * The pieces are joined in order, unzipped and saved exactly like publishCmsSection.
 */
export async function publishCmsSectionStaged(path: string, pieces: string[]): Promise<PublishResult> {
  if (!(await isCmsAuthenticated())) {
    return { ok: false, error: "Unauthorized", storage: cmsStorageMode() };
  }
  if (!Array.isArray(pieces) || pieces.length === 0 || pieces.length > 40 || !pieces.every(isStageId)) {
    return { ok: false, error: "Invalid upload pieces", storage: cmsStorageMode() };
  }
  let value: unknown;
  try {
    const parts = [];
    for (const id of pieces) parts.push(await readStagedCmsBytes(id));
    const json = gunzipSync(Buffer.concat(parts), { maxOutputLength: MAX_SECTION_BYTES }).toString("utf8");
    value = JSON.parse(json);
  } catch (error) {
    return {
      ok: false,
      error: `Could not read the uploaded content: ${error instanceof Error ? error.message : "unknown error"}`,
      storage: cmsStorageMode(),
    };
  }
  return publishCmsSection(path, value);
}

export async function publishCmsDocument(document: CmsDocument): Promise<PublishResult> {
  if (!(await isCmsAuthenticated())) {
    return { ok: false, error: "Unauthorized", storage: cmsStorageMode() };
  }
  if (process.env.VERCEL && !cmsStorageCanWrite()) {
    return {
      ok: false,
      error: WRITE_SETUP_ERROR,
      storage: cmsStorageMode(),
    };
  }
  try {
    const saved = await saveCmsDocument(document);
    updateTag("cms");
    revalidatePath("/", "layout");
    revalidatePath("/");
    return { ok: true, updatedAt: saved.updatedAt, storage: cmsStorageMode() };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Save failed",
      storage: cmsStorageMode(),
    };
  }
}
