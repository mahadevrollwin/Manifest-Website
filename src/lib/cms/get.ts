import { cacheTag, cacheLife } from "next/cache";
import { loadCmsDocument } from "./store";
import type { CmsDocument, CmsServicePage, CmsSite } from "./types";

/**
 * Published CMS document. Tagged so a Publish (`updateTag("cms")`) refreshes the live site
 * without a redeploy.
 */
export async function getCms(): Promise<CmsDocument> {
  "use cache";
  cacheTag("cms");
  // Keep a short life as a safety net if a tag invalidation is missed.
  cacheLife({ stale: 60, revalidate: 60, expire: 3600 });
  return loadCmsDocument();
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
