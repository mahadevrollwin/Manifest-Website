import type { MetadataRoute } from "next";
import { postPath } from "@/content/posts";
import { getCms } from "@/lib/cms/get";
import { site } from "@/content/site";
import { withLocale } from "@/lib/i18n/locale-path";

/**
 * Last significant content update for static marketing pages.
 * Bump this when homepage/services/about copy or structure changes meaningfully.
 * (Do not use `new Date()` — Google expects verifiable content dates.)
 */
const SITE_LASTMOD = "2026-12-04T13:16:19+00:00";

/** Client stories, legal pages and HTML sitemap were added on this date. */
const LEGAL_LASTMOD = "2026-12-10T00:00:00+00:00";

type StaticRoute = {
  path: string;
  priority: number;
  changeFrequency?: MetadataRoute.Sitemap[number]["changeFrequency"];
};

/** Primary indexable routes (priority ≥ 0.8). */
const primaryRoutes: StaticRoute[] = [
  { path: "/", priority: 1 },
  { path: "/services/", priority: 0.8 },
  { path: "/services/company-formation-in-dubai-experts/", priority: 0.8 },
  { path: "/services/pro-services-dubai/", priority: 0.8 },
  { path: "/services/visa-services-dubai/", priority: 0.8 },
  { path: "/services/accounting-bookkeeping/", priority: 0.8 },
  { path: "/banking/", priority: 0.8 },
  { path: "/dubai-mainland/", priority: 0.8 },
  { path: "/dubai-free-zone-business-setup/", priority: 0.8 },
  { path: "/about-manifest-business-setup-experts/", priority: 0.8 },
  { path: "/faqs/", priority: 0.8 },
  { path: "/dubai-business-setup-blog/", priority: 0.8 },
  { path: "/contact-us/", priority: 0.8 },
];

/** Secondary service pages. */
const secondaryRoutes: StaticRoute[] = [
  { path: "/dubai-offshore-company-formation/", priority: 0.64 },
  { path: "/services/attestation-translation-dubai/", priority: 0.64 },
  { path: "/client-stories/", priority: 0.64 },
];

/** Legal and utility pages. */
const utilityRoutes: StaticRoute[] = [
  { path: "/privacy-policy/", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms-and-conditions/", priority: 0.3, changeFrequency: "yearly" },
  { path: "/disclaimer/", priority: 0.3, changeFrequency: "yearly" },
  { path: "/copyright/", priority: 0.3, changeFrequency: "yearly" },
  { path: "/sitemap/", priority: 0.3, changeFrequency: "monthly" },
];

function entry(
  path: string,
  priority: number,
  lastModified: string,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
): MetadataRoute.Sitemap[number] {
  return {
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
  };
}

function toLastmod(date: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) return `${date}T00:00:00+00:00`;
  return date;
}

function bilingual(
  path: string,
  priority: number,
  lastModified: string,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
): MetadataRoute.Sitemap {
  return [
    entry(path, priority, lastModified, changeFrequency),
    entry(withLocale(path, "ar"), priority, lastModified, changeFrequency),
  ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Blog posts come from the published CMS document, so new posts are listed without a redeploy.
  const { posts } = await getCms();
  // Indexable public URLs only — /admin and /ai-assistant are noindex and omitted.
  // Each page is listed in English (base path) and Arabic (`/ar/...`).
  return [
    ...primaryRoutes.flatMap((r) => bilingual(r.path, r.priority, SITE_LASTMOD, r.changeFrequency ?? "monthly")),
    ...posts.filter((post) => post.slug).flatMap((post) => bilingual(postPath(post), 0.8, toLastmod(post.date), "yearly")),
    ...secondaryRoutes.flatMap((r) => bilingual(r.path, r.priority, SITE_LASTMOD, r.changeFrequency ?? "monthly")),
    ...utilityRoutes.flatMap((r) => bilingual(r.path, r.priority, LEGAL_LASTMOD, r.changeFrequency ?? "yearly")),
  ];
}
