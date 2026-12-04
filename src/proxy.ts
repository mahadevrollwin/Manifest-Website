import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isArPath, LOCALE_COOKIE, LOCALE_HEADER, stripLocale, withLocale } from "@/lib/i18n/locale-path";

function shouldSkip(pathname: string): boolean {
  if (pathname.startsWith("/api/")) return true;
  if (pathname.startsWith("/admin")) return true;
  if (pathname.startsWith("/_next/")) return true;
  // Static files and well-known assets
  if (/\.[a-zA-Z0-9]+$/.test(pathname)) return true;
  if (pathname === "/sitemap.xml" || pathname === "/robots.txt") return true;
  return false;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (shouldSkip(pathname)) {
    return NextResponse.next();
  }

  // Arabic URL → rewrite to the English route tree and mark the locale.
  if (isArPath(pathname)) {
    const destination = request.nextUrl.clone();
    destination.pathname = stripLocale(pathname);
    const response = NextResponse.rewrite(destination);
    response.headers.set(LOCALE_HEADER, "ar");
    response.cookies.set(LOCALE_COOKIE, "ar", {
      path: "/",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 365,
    });
    return response;
  }

  // Persist Arabic browsing: internal links without /ar still land on the Arabic URL.
  const pref = request.cookies.get(LOCALE_COOKIE)?.value;
  if (pref === "ar") {
    const destination = request.nextUrl.clone();
    destination.pathname = withLocale(pathname, "ar");
    return NextResponse.redirect(destination);
  }

  const response = NextResponse.next();
  response.headers.set(LOCALE_HEADER, "en");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\..*|api/|admin(?:/|$)).*)"],
};
