import type { PostAr } from "@/content/posts";

/** Serializable service-page payload (React-only `media` stays in code). */
export type CmsServicePage = {
  id: string;
  path: string;
  metaTitle: string;
  metaDescription: string;
  crumbs: { label: string; href?: string }[];
  eyebrow: string;
  h1: string;
  intro: string;
  heroImage: string;
  heroImageAlt?: string;
  facts?: { k: string; v: string }[];
  whatsappMessage?: string;
  forTitle: string;
  forItems: { t: string; d: string; image?: string }[];
  incTitle: string;
  included: string[];
  image?: string;
  imageAlt?: string;
  compare?: { title: string; cols: string[]; rows: { label: string; cells: string[] }[] };
  stepsTitle: string;
  steps: { n: string; t: string; d: string }[];
  docsTitle: string;
  docsNote: string;
  docs: string[];
  costs?: { k: string; v: string }[];
  costNote: string;
  faqs: { q: string; a: string }[];
  related: { t: string; href: string; d?: string }[];
  ctaTitle: string;
  ctaImage?: string;
};

export type CmsPost = {
  slug: string;
  title: string;
  date: string;
  category: string;
  image: string;
  description: string;
  excerpt: string;
  readingMinutes: number;
  html: string;
  legacyPath?: boolean;
  /** Set automatically when the post is added or changed in a publish; drives the blog listing order. */
  updatedAt?: string;
  /** ISO time a scheduled post goes live. Missing means it is live as soon as it is published. */
  publishAt?: string;
  /** Automatic Arabic translation, attached by getCms() for the public pages. Not part of the stored post. */
  ar?: PostAr;
};

/** State of one post's automatic Arabic translation. */
export type PostTranslation = {
  /** Latest finished translation, and the fingerprint of the English text it was made from. */
  post?: PostAr;
  source?: string;
  translatedAt?: string;
  /** Set while a run is working on the post. */
  startedAt?: string;
  /** Failed runs for the English text `failedSource`, for spacing out the retries. */
  attempts?: number;
  failedAt?: string;
  failedSource?: string;
  error?: string;
};

export type PostTranslations = Record<string, PostTranslation>;

export type CmsFaqGroup = {
  id: string;
  title: string;
  items: { q: string; a: string }[];
};

export type CmsPackage = {
  name: string;
  subtitle: string;
  badge?: string;
  features: string[];
  price: number;
  wasPrice?: number;
};

export type CmsNavLink = { label: string; href: string; description?: string };
export type CmsFooterLegalLink = { label: string; href: string };
export type CmsNavItem = CmsNavLink & { children?: CmsNavLink[] };

export type CmsSite = {
  name: string;
  shortName: string;
  tagline: string;
  url: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  address: string;
  addressLines: string[];
  addressShort: string;
  streetAddress: string;
  mapEmbed: string;
  social: {
    instagram: string;
    linkedin: string;
    facebook: string;
    youtube: string;
  };
  footerBlurb: string;
  consultationInterests: string[];
  coreServices: {
    key: string;
    title: string;
    href: string;
    text: string;
  }[];
  mainNav: CmsNavItem[];
  footerQuickLinks: CmsNavLink[];
  footerServiceLinks: CmsNavLink[];
  /** Bottom footer row: client stories, legal pages and sitemap. */
  footerLegalLinks: CmsFooterLegalLink[];
  whatsappMessages: {
    general: string;
    banking: string;
    pro: string;
  };
};

export type CmsHomePage = {
  metaTitle: string;
  heroEyebrow: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroIntro: string;
  heroPoints: string[];
  heroPoster: string;
  heroVideoDesktop: string;
  heroVideoMobile: string;
  ctaPrimary: string;
  ctaWhatsapp: string;
  servicesEyebrow: string;
  servicesTitle: string;
  servicesIntro: string;
  stepsEyebrow: string;
  stepsTitle: string;
  steps: { title: string; text: string }[];
  zonesEyebrow: string;
  zonesTitle: string;
  zones: { title: string; href: string; text: string; bestFor: string }[];
  stats: { value: number; decimals: number; suffix: string; label: string }[];
  googleReviewsUrl: string;
  testimonialsEyebrow: string;
  testimonialsTitle: string;
  testimonials: { quote: string; name: string; detail: string; rating: number }[];
  whyEyebrow: string;
  whyTitle: string;
  whyItems: { title: string; text: string }[];
  packagesEyebrow: string;
  packagesTitle: string;
  packagesIntro: string;
  faqEyebrow: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  consultEyebrow: string;
  consultTitle: string;
  consultIntro: string;
  visitTitle: string;
  mapTitle: string;
  insightsEyebrow: string;
  insightsTitle: string;
};

export type CmsAboutPage = {
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroTitle: string;
  heroIntro: string;
  heroImage: string;
  heroImageAlt: string;
  storyEyebrow: string;
  storyTitle: string;
  storyP1: string;
  storyP2: string;
  storyImage: string;
  storyImageAlt: string;
  storyVisionTitle: string;
  storyVisionLead: string;
  storyFounderLead: string;
  storyFounderText: string;
  storyOriginTitle: string;
  storyOriginP1: string;
  storyOriginP2: string;
  storyOriginP3: string;
  storyOriginImage: string;
  storyOriginImageAlt: string;
  storyClosingLead: string;
  storyClosingTitle: string;
  storyCtaLabel: string;
  stats: { v: string; k: string }[];
  valuesTitle: string;
  values: { n: string; t: string; d: string }[];
  teamTitle: string;
  teamIntro: string;
  team: { role: string; name?: string; languages?: string; photo?: string }[];
  ctaTitle: string;
  ctaImage: string;
};

export type CmsContactPage = {
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroTitle: string;
  heroIntro: string;
  heroImage: string;
  heroImageAlt: string;
  formTitle: string;
  interests: string[];
  reachTitle: string;
  stepsTitle: string;
  steps: { n: string; t: string; d: string }[];
  directionsUrl: string;
};

export type CmsSimpleHeroPage = {
  metaTitle: string;
  metaDescription?: string;
  heroEyebrow: string;
  heroTitle: string;
  heroIntro: string;
  heroImage: string;
  heroImageAlt: string;
  ctaTitle: string;
  ctaImage: string;
  /** Optional body sections (services index, etc.) */
  sections?: {
    setupTitle?: string;
    setupIntro?: string;
    setup?: { t: string; href: string; d: string }[];
    runTitle?: string;
    runIntro?: string;
    run?: { t: string; href: string; d: string }[];
    stepsEyebrow?: string;
    stepsTitle?: string;
    steps?: { n: string; t: string; d: string }[];
  };
};

/** Shared hero + SEO fields for the client stories, legal and sitemap pages. */
type CmsBasicPageHero = {
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroTitle: string;
  heroIntro: string;
  heroImage: string;
  heroImageAlt: string;
};

export type CmsClientStoriesPage = CmsBasicPageHero & {
  introEyebrow: string;
  introTitle: string;
  introText: string;
  stories: {
    name: string;
    detail: string;
    service: string;
    quote: string;
    rating: number;
    /** Optional client photo or company logo. */
    image: string;
    imageAlt: string;
  }[];
  reviewsLabel: string;
  reviewsUrl: string;
  ctaTitle: string;
  ctaImage: string;
};

/** Privacy policy, terms, disclaimer and copyright pages. */
export type CmsLegalPage = CmsBasicPageHero & {
  lastUpdated: string;
  intro: string;
  /** Body text: blank line between blocks, "- " bullet, "### " subheading, **bold**; URLs/emails auto-link. */
  sections: { heading: string; body: string }[];
  ctaTitle: string;
  ctaImage: string;
};

export type CmsSitemapPage = CmsBasicPageHero & {
  groups: { title: string; links: { label: string; href: string }[] }[];
  /** Heading of the group that links to the blog index. */
  blogTitle: string;
  /** Heading of the "free setup plan" form beside the links. */
  formTitle: string;
};

export type CmsDocument = {
  version: 1;
  updatedAt: string;
  site: CmsSite;
  packages: CmsPackage[];
  faqs: CmsFaqGroup[];
  posts: CmsPost[];
  pages: {
    home: CmsHomePage;
    about: CmsAboutPage;
    contact: CmsContactPage;
    servicesIndex: CmsSimpleHeroPage;
    faqsPage: CmsSimpleHeroPage;
    blogIndex: CmsSimpleHeroPage;
    clientStories: CmsClientStoriesPage;
    privacyPolicy: CmsLegalPage;
    terms: CmsLegalPage;
    disclaimer: CmsLegalPage;
    copyright: CmsLegalPage;
    sitemap: CmsSitemapPage;
  };
  servicePages: Record<string, CmsServicePage>;
  /** Free-zone-only media strips managed as plain data. */
  freeZoneExtras: {
    structuresTitle: string;
    structures: { title: string; short: string; image: string }[];
    freeZonesTitle: string;
    freeZones: { short: string; name: string }[];
  };
  mediaLibrary: { url: string; name: string; uploadedAt: string }[];
};

/** Admin navigation: which document paths to edit. */
export type CmsAdminSection = {
  id: string;
  label: string;
  description: string;
  /** Dot path into CmsDocument, e.g. "pages.home" or "site" */
  path: string;
};
