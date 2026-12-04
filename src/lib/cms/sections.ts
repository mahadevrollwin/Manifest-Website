import type { CmsAdminSection } from "./types";

/** Every editable area shown in the admin sidebar. */
export const cmsAdminSections: CmsAdminSection[] = [
  { id: "site", label: "Site settings", description: "Name, contact, address, social, navigation", path: "site" },
  { id: "home", label: "Homepage", description: "Hero, services, steps, zones, reviews, FAQs, visit", path: "pages.home" },
  { id: "about", label: "About page", description: "Story, stats, values, team, CTA", path: "pages.about" },
  { id: "contact", label: "Contact page", description: "Hero, form interests, steps, map", path: "pages.contact" },
  { id: "services-index", label: "Services index", description: "Services landing hero and CTA", path: "pages.servicesIndex" },
  { id: "faqs-page", label: "FAQs page chrome", description: "FAQs landing hero and CTA", path: "pages.faqsPage" },
  { id: "blog-index", label: "Blog index", description: "Blog landing hero and CTA", path: "pages.blogIndex" },
  { id: "faqs", label: "FAQ groups", description: "All FAQ categories and answers", path: "faqs" },
  { id: "packages", label: "Formation packages", description: "Package names, features and prices", path: "packages" },
  { id: "posts", label: "Blog posts", description: "Titles, excerpts, images and HTML bodies", path: "posts" },
  { id: "free-zone-extras", label: "Free zone extras", description: "Entity types and free-zone list", path: "freeZoneExtras" },
  { id: "sp-company-formation", label: "Service: Company formation", description: "Full service page content", path: "servicePages.company-formation" },
  { id: "sp-pro", label: "Service: PRO", description: "Full service page content", path: "servicePages.pro-services" },
  { id: "sp-visa", label: "Service: Visa", description: "Full service page content", path: "servicePages.visa-services" },
  { id: "sp-accounting", label: "Service: Accounting", description: "Full service page content", path: "servicePages.accounting" },
  { id: "sp-attestation", label: "Service: Attestation", description: "Full service page content", path: "servicePages.attestation" },
  { id: "sp-mainland", label: "Setup: Mainland", description: "Full setup page content", path: "servicePages.mainland" },
  { id: "sp-free-zone", label: "Setup: Free Zone", description: "Full setup page content", path: "servicePages.free-zone" },
  { id: "sp-offshore", label: "Setup: Offshore", description: "Full setup page content", path: "servicePages.offshore" },
  { id: "sp-banking", label: "Service: Banking", description: "Full banking page content", path: "servicePages.banking" },
  { id: "media", label: "Media library", description: "Uploaded images and assets", path: "mediaLibrary" },
];

export const servicePageRouteMap: Record<string, string> = {
  "company-formation": "/services/company-formation-in-dubai-experts/",
  "pro-services": "/services/pro-services-dubai/",
  "visa-services": "/services/visa-services-dubai/",
  accounting: "/services/accounting-bookkeeping/",
  attestation: "/services/attestation-translation-dubai/",
  mainland: "/dubai-mainland/",
  "free-zone": "/dubai-free-zone-business-setup/",
  offshore: "/dubai-offshore-company-formation/",
  banking: "/banking/",
};
