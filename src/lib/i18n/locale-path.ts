import type { Lang } from "@/content/i18n";

export const LOCALE_COOKIE = "manifest-lang";
export const LOCALE_HEADER = "x-manifest-locale";

/** True when the browser path is the Arabic locale prefix. */
export function isArPath(pathname: string): boolean {
  return pathname === "/ar" || pathname === "/ar/" || pathname.startsWith("/ar/");
}

/** Strip a leading `/ar` prefix (keeps a trailing slash on `/`). */
export function stripLocale(pathname: string): string {
  if (pathname === "/ar" || pathname === "/ar/") return "/";
  if (pathname.startsWith("/ar/")) {
    const rest = pathname.slice(3);
    return rest.startsWith("/") ? rest : `/${rest}`;
  }
  return pathname || "/";
}

/**
 * Build a localized href. English stays on the base path; Arabic gets `/ar` prefix.
 * External URLs, hashes, and API/admin paths are left unchanged.
 */
export function withLocale(href: string, lang: Lang): string {
  if (!href || href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("#")) {
    return href;
  }
  if (href.startsWith("/api/") || href.startsWith("/admin") || href.startsWith("/_next/")) {
    return href;
  }

  const pathOnly = href.split("?")[0] ?? href;
  const query = href.includes("?") ? href.slice(href.indexOf("?")) : "";
  const normalized = stripLocale(pathOnly.endsWith("/") || pathOnly === "" ? pathOnly || "/" : `${pathOnly}/`);

  if (lang !== "ar") return `${normalized}${query}`;
  if (normalized === "/") return `/ar/${query}`;
  return `/ar${normalized}${query}`;
}

export function langFromPath(pathname: string): Lang {
  return isArPath(pathname) ? "ar" : "en";
}
