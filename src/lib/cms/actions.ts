"use server";

import { updateTag, revalidatePath } from "next/cache";
import { isCmsAuthenticated } from "./auth";
import { setAtPath } from "./get";
import { cmsStorageCanWrite, cmsStorageMode, loadCmsDocument, saveCmsDocument } from "./store";
import type { CmsDocument } from "./types";

export type PublishResult =
  | { ok: true; updatedAt: string; storage: ReturnType<typeof cmsStorageMode> }
  | { ok: false; error: string; storage: ReturnType<typeof cmsStorageMode> };

const WRITE_SETUP_ERROR =
  "Publishing needs durable write access. Easiest: Vercel → Storage → Create Blob (adds BLOB_READ_WRITE_TOKEN). Or add CMS_GITHUB_TOKEN (GitHub PAT with Contents read/write on this repo). Then redeploy and publish again.";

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
    // Force the next public getCms() read to load from storage (no stale shell).
    updateTag("cms");
    revalidatePath("/", "layout");
    return { ok: true, updatedAt: saved.updatedAt, storage: cmsStorageMode() };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Save failed",
      storage: cmsStorageMode(),
    };
  }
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
    return { ok: true, updatedAt: saved.updatedAt, storage: cmsStorageMode() };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Save failed",
      storage: cmsStorageMode(),
    };
  }
}
