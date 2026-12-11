import NextImage, { type ImageProps } from "next/image";

/** Shown when a CMS item has no image yet, so a half-filled post never breaks a page. */
const FALLBACK_IMAGE = "/images/dubai-marina.jpg";

/** Hosts next.config.ts lets the image optimizer fetch from (keep in sync with images.remotePatterns). */
function isOptimizableUrl(url: URL) {
  if (url.protocol !== "https:") return false;
  if (url.hostname.endsWith(".blob.vercel-storage.com")) return true;
  return url.hostname === "raw.githubusercontent.com" && url.pathname.startsWith("/mahadevrollwin/");
}

function normalizeSrc(src: string) {
  const s = src.trim();
  if (!s) return FALLBACK_IMAGE;
  if (s.startsWith("/") || /^(https?:|data:|blob:)/i.test(s)) return s;
  // "images/x.jpg" typed without the leading slash.
  return `/${s}`;
}

/**
 * next/image for CMS-provided sources. An empty source falls back to a default image, and an image
 * from a host the optimizer does not allow (e.g. a URL pasted from another site) is served as-is
 * instead of throwing and taking the whole page down.
 */
export default function CmsImage(props: ImageProps) {
  if (typeof props.src !== "string") return <NextImage {...props} />;
  const src = normalizeSrc(props.src);
  let optimizable = src.startsWith("/") && !src.startsWith("//");
  if (!optimizable) {
    try {
      optimizable = isOptimizableUrl(new URL(src));
    } catch {
      optimizable = false;
    }
  }
  return <NextImage {...props} src={src} unoptimized={props.unoptimized || !optimizable} />;
}
