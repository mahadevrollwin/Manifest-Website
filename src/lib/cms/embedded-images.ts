/**
 * Images pasted into a post body (from Word, Google Docs, a web page…) can arrive as base64
 * `data:image/…` URLs. They bloat the CMS document, so before publishing they are uploaded like any
 * other image and replaced by their URL. Runs in the browser.
 */

const DATA_IMAGE_URL = /data:image\/([a-z0-9.+-]+);base64,([A-Za-z0-9+/=\s]|&#x?[0-9a-f]+;)+/gi;

function decodeEntities(value: string) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCharCode(Number(dec)));
}

function dataUrlToFile(dataUrl: string, index: number): File {
  const [, subtype = "png"] = /^data:image\/([a-z0-9.+-]+);/i.exec(dataUrl) ?? [];
  const base64 = decodeEntities(dataUrl.slice(dataUrl.indexOf(",") + 1)).replace(/\s+/g, "");
  const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
  const ext = subtype.toLowerCase() === "jpeg" ? "jpg" : subtype.toLowerCase().replace(/\+xml$/, "");
  return new File([bytes], `pasted-image-${index + 1}.${ext}`, { type: `image/${subtype.toLowerCase()}` });
}

function collectDataImageUrls(value: unknown, found: Set<string>) {
  if (typeof value === "string") {
    if (value.includes("data:image/")) for (const m of value.matchAll(DATA_IMAGE_URL)) found.add(m[0]);
  } else if (Array.isArray(value)) {
    value.forEach((item) => collectDataImageUrls(item, found));
  } else if (value && typeof value === "object") {
    Object.values(value).forEach((item) => collectDataImageUrls(item, found));
  }
}

function replaceUrls(value: unknown, urls: Map<string, string>): unknown {
  if (typeof value === "string") {
    return value.includes("data:image/") ? value.replace(DATA_IMAGE_URL, (m) => urls.get(m) ?? m) : value;
  }
  if (Array.isArray(value)) return value.map((item) => replaceUrls(item, urls));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, replaceUrls(v, urls)]));
  }
  return value;
}

/** Returns the value with every embedded image uploaded and replaced by its URL (same value if none). */
export async function uploadEmbeddedImages(
  value: unknown,
  upload: (file: File) => Promise<string>,
  onProgress?: (done: number, total: number) => void,
): Promise<{ value: unknown; count: number }> {
  const found = new Set<string>();
  collectDataImageUrls(value, found);
  if (found.size === 0) return { value, count: 0 };
  const urls = new Map<string, string>();
  let index = 0;
  for (const dataUrl of found) {
    onProgress?.(index, found.size);
    urls.set(dataUrl, await upload(dataUrlToFile(dataUrl, index)));
    index++;
  }
  onProgress?.(found.size, found.size);
  return { value: replaceUrls(value, urls), count: found.size };
}
