"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { stripLocale } from "@/lib/i18n/locale-path";

/** Hide the marketing chrome on full-screen apps (AI assistant and CMS admin). */
export function HideOnAssistant({ children }: { children: ReactNode }) {
  const path = stripLocale(usePathname() || "/");
  if (path.startsWith("/ai-assistant") || path.startsWith("/admin")) return null;
  return <>{children}</>;
}
