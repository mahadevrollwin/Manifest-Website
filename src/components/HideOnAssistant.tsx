"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Hide the marketing chrome on full-screen apps (AI assistant and CMS admin). */
export function HideOnAssistant({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/ai-assistant") || pathname.startsWith("/admin")) return null;
  return <>{children}</>;
}
