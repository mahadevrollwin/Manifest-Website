"use client";

import { createContext, useContext } from "react";
import type { CmsSite } from "@/lib/cms/types";

const SiteContext = createContext<CmsSite | null>(null);

export function SiteProvider({ site, children }: { site: CmsSite; children: React.ReactNode }) {
  return <SiteContext.Provider value={site}>{children}</SiteContext.Provider>;
}

/** Client components (Header) read live site settings from the provider. */
export function useCmsSite(): CmsSite {
  const value = useContext(SiteContext);
  if (!value) {
    throw new Error("useCmsSite must be used within SiteProvider");
  }
  return value;
}

export function useCmsSiteOptional(): CmsSite | null {
  return useContext(SiteContext);
}
