import { cacheLife, cacheTag } from "next/cache";
import { loadCmsDocument } from "./store";
import type { CmsDocument, CmsServicePage, CmsSite } from "./types";

/**
 * Published CMS document, cached so every public page is prerendered and a link
 * prefetch carries the whole page: navigation is instant, with no loading screen.
 *
 * Publishing in the admin calls `updateTag("cms")` (or `revalidateTag("cms")` from the
 * route handler), which expires this entry and the prerendered pages built from it, so
 * edits still go live on the next request. The hourly revalidate is only a safety net.
 */
export async function getCms(): Promise<CmsDocument> {
  "use cache";
  cacheTag("cms");
  cacheLife("hours");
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
