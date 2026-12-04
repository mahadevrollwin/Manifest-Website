"use client";

import { useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ar, type Lang } from "@/content/i18n";
import { LOCALE_COOKIE, langFromPath, stripLocale, withLocale } from "@/lib/i18n/locale-path";

const STORAGE_KEY = "manifest-lang";

function writeLocalePreference(lang: Lang) {
  try {
    document.cookie = `${LOCALE_COOKIE}=${lang};path=/;max-age=${60 * 60 * 24 * 365};samesite=lax`;
  } catch {
    // Cookie may be blocked; URL navigation still switches language.
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // private mode
  }
}

/** Current language from the URL (`/ar/...` → Arabic), plus helpers to translate and switch locales. */
export function useLang() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const lang = langFromPath(pathname);
  const dir = lang === "ar" ? ("rtl" as const) : undefined;

  const tr = useCallback((text: string) => (lang === "ar" ? (ar[text] ?? text) : text), [lang]);

  const localePath = useCallback((href: string) => withLocale(href, lang), [lang]);

  const setLang = useCallback(
    (next: Lang) => {
      writeLocalePreference(next);
      const target = withLocale(stripLocale(pathname), next);
      if (target !== pathname) router.push(target);
    },
    [pathname, router],
  );

  return { lang, dir, tr, setLang, localePath };
}
