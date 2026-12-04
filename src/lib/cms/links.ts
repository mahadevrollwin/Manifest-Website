import type { CmsSite } from "./types";

export function cmsWhatsappLink(site: Pick<CmsSite, "whatsappNumber">, message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function cmsSocialLinks(social: CmsSite["social"]) {
  return social;
}
