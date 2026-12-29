import { faqGroups } from "@/content/faqs";
import { formationPackages } from "@/content/packages";
import { posts } from "@/content/posts";
import {
  consultationInterests,
  coreServices,
  footerQuickLinks,
  footerServiceLinks,
  mainNav,
  site,
  whatsappMessages,
} from "@/content/site";
import {
  clientStoriesPage,
  copyrightPage,
  disclaimerPage,
  footerLegalLinks,
  privacyPolicyPage,
  sitemapPage,
  termsPage,
} from "@/content/legal";
import type { CmsDocument } from "./types";
import servicePagesJson from "./seed/service-pages.json";

export function buildDefaultCmsDocument(): CmsDocument {
  return {
    version: 1,
    updatedAt: new Date(0).toISOString(),
    site: {
      name: site.name,
      shortName: site.shortName,
      tagline: site.tagline,
      url: site.url,
      email: site.email,
      phoneDisplay: site.phoneDisplay,
      phoneHref: site.phoneHref,
      whatsappNumber: site.whatsappNumber,
      address: site.address,
      addressLines: [...site.addressLines],
      addressShort: site.addressShort,
      streetAddress: site.streetAddress,
      mapEmbed: site.mapEmbed,
      social: { ...site.social },
      footerBlurb: "Business setup in Dubai, handled end to end.",
      consultationInterests: [...consultationInterests],
      coreServices: coreServices.map((s) => ({ ...s })),
      mainNav: JSON.parse(JSON.stringify(mainNav)),
      footerQuickLinks: footerQuickLinks.map((l) => ({ ...l })),
      footerServiceLinks: footerServiceLinks.map((l) => ({ ...l })),
      footerLegalLinks: footerLegalLinks.map((l) => ({ ...l })),
      whatsappMessages: { ...whatsappMessages },
    },
    packages: formationPackages.map((p) => ({ ...p, features: [...p.features] })),
    faqs: faqGroups.map((g) => ({
      id: g.id,
      title: g.title,
      items: g.items.map((i) => ({ ...i })),
    })),
    posts: posts.map((p) => ({ ...p })),
    pages: {
      home: {
        metaTitle: "Dubai Company Formation Services | Fast & Hassle-Free Setup",
        heroEyebrow: "Business setup in Dubai",
        heroTitleLine1: "Your Dubai company,",
        heroTitleLine2: "set up properly from day one",
        heroIntro:
          "Mainland, free zone or offshore. We help you choose the right licence, then handle the paperwork, visas and bank account so you can start trading sooner.",
        heroPoints: [
          "Mainland, free zone & offshore",
          "Licence, visas, PRO & banking under one roof",
          "Clear quote before you commit",
          "Office in Bur Dubai, meet us in person",
        ],
        heroPoster: "/images/hero-poster.jpg",
        heroVideoDesktop: "/video/manifest-hero-banner.mp4",
        heroVideoMobile: "/video/manifest-hero-banner-mobile.mp4",
        ctaPrimary: "Get my free setup plan",
        ctaWhatsapp: "Chat on WhatsApp",
        servicesEyebrow: "What we do",
        servicesTitle: "Everything you need to start and run in Dubai",
        servicesIntro: "One team for formation, visas, PRO, banking and accounts.",
        stepsEyebrow: "How it works",
        stepsTitle: "From first call to trading, without the runaround",
        steps: [
          { title: "Free consultation", text: "Tell us about your business, budget and visa needs. No obligation." },
          {
            title: "Your setup plan",
            text: "We recommend the jurisdiction, licence and office option, with a full written quote.",
          },
          {
            title: "We handle the approvals",
            text: "Trade name, initial approval, documents and government submissions, with updates at every stage.",
          },
          { title: "Visas, bank & launch", text: "Residence visas, Emirates ID and bank account, so you are ready to trade." },
        ],
        zonesEyebrow: "Choose your path",
        zonesTitle: "Mainland, free zone or offshore",
        zones: [
          {
            title: "Dubai Mainland",
            href: "/dubai-mainland/",
            text: "Trade anywhere in the UAE, work directly with government clients and open an office anywhere in Dubai. 100% foreign ownership is available for most activities.",
            bestFor: "retail, services to UAE customers, contracting",
          },
          {
            title: "Dubai Free Zone",
            href: "/dubai-free-zone-business-setup/",
            text: "100% ownership, fast setup and flexible office packages. Trading directly with the UAE mainland usually needs a distributor or an extra permit.",
            bestFor: "global-facing and online businesses",
          },
          {
            title: "Offshore",
            href: "/contact-us/",
            text: "A structure for holding assets and running international business from the UAE. It cannot trade inside the UAE or sponsor residence visas.",
            bestFor: "holding companies, international trading",
          },
        ],
        stats: [
          { value: 4.9, decimals: 1, suffix: "", label: "Google rating" },
          { value: 98, decimals: 0, suffix: "%", label: "Client satisfaction" },
          { value: 92, decimals: 0, suffix: "%", label: "Customer retention rate" },
          { value: 100, decimals: 0, suffix: "%", label: "Client happiness" },
        ],
        googleReviewsUrl:
          "https://www.google.com/search?q=Manifest+Business+Services+Dubai+reviews&sei=nCcIa-LIN8HD5OUPiKCkwAw",
        testimonialsEyebrow: "Client stories",
        testimonialsTitle: "What founders say about working with us",
        testimonials: [
          {
            quote:
              "Outstanding service from start to finish! The team is highly professional, knowledgeable, and always ready to provide the right guidance. They made the entire business setup process smooth, transparent, and hassle-free.",
            name: "Abdul Nafaay",
            detail: "Google review",
            rating: 5,
          },
          {
            quote:
              "We had a wonderful experience with Manifest Services from start to finish. The entire team was professional, helpful, responsive, and made the whole process incredibly smooth and stress-free for us.",
            name: "Aishwarya Kapoor",
            detail: "Google review · Local Guide",
            rating: 5,
          },
          {
            quote:
              "Really grateful to Manifest Business Services for making my business setup journey so much easier. Thank you for your support, guidance, and patience throughout the process. Truly appreciated!",
            name: "Seejan Dulal",
            detail: "Google review",
            rating: 5,
          },
        ],
        whyEyebrow: "Why Manifest",
        whyTitle: "Built for founders who want clarity",
        whyItems: [
          {
            title: "One team, end to end",
            text: "Licence, visas, PRO, banking and accounting under one roof. No handoffs, no chasing three different agents.",
          },
          {
            title: "Advice first, paperwork second",
            text: "We recommend the structure that suits your plan, not the one that is easiest to sell.",
          },
          {
            title: "Clear, itemised quotes",
            text: "Government fees and our service fees are listed separately before you start.",
          },
          {
            title: "Start before you land",
            text: "Most of the process can be done remotely. Sign documents and track progress from anywhere.",
          },
          {
            title: "Still here after setup",
            text: "Renewals, compliance reminders and support as you hire and grow. Everything you share stays confidential.",
          },
        ],
        packagesEyebrow: "Packages",
        packagesTitle: "Transparent formation packages",
        packagesIntro: "Popular starting points. Your final quote is itemised for your exact activity and visa needs.",
        faqEyebrow: "FAQs",
        faqTitle: "Quick answers before you book a call",
        faqs: [
          {
            q: "How long does company formation in Dubai take?",
            a: "It depends on the jurisdiction and activity. The Dubai company registration process typically takes 3–7 working days once your documents are ready. Visas and bank accounts take additional time.",
          },
          {
            q: "How much does it cost to set up a company in Dubai?",
            a: "Costs depend on the jurisdiction, licence type, office option and number of visas. We give you an itemised quote before you commit.",
          },
          {
            q: "Can I own 100% of a mainland company?",
            a: "Yes, for most commercial and professional activities. A small number of activities still have ownership conditions, and we check yours in the consultation.",
          },
          {
            q: "Do I need to be in the UAE to set up my company?",
            a: "Much of the process can start remotely. You will usually need to be in the UAE for the visa medical test and Emirates ID biometrics.",
          },
          {
            q: "Mainland or free zone: which is better for my business?",
            a: "If most of your customers are in the UAE, mainland is usually the better fit. If you sell internationally or online, a free zone is often simpler. We compare both for your plan.",
          },
        ],
        consultEyebrow: "Free consultation",
        consultTitle: "Get your free setup plan",
        consultIntro: "Tell us what you plan to do. An adviser will reply within one working day.",
        visitTitle: "Visit us in Bur Dubai",
        mapTitle: "Manifest Business Services office location — Fahidi Heights, Dubai",
        insightsEyebrow: "Latest insights",
        insightsTitle: "Guides for founders setting up in Dubai",
      },
      about: {
        metaTitle: "About Manifest | Business Setup Consultants in Dubai",
        metaDescription:
          "Meet Manifest, trusted business setup consultants in Dubai. Discover our founder's story, transparent pricing and complete UAE company formation support.",
        heroEyebrow: "About Manifest",
        heroTitle: "We make business setup in Dubai feel straightforward",
        heroIntro:
          "Our business setup consultants give you honest advice, clear costs and one team that stays with you long after your trade licence is issued.",
        heroImage: "/images/dubai-skyline-dusk.jpg",
        heroImageAlt: "Dubai skyline at dusk",
        storyEyebrow: "Our story",
        storyTitle: "Company formation in Dubai for founders from everywhere",
        storyP1:
          "Today our team helps entrepreneurs, freelancers and international companies with mainland, free zone and offshore company formation. We help you choose the right structure, get licensed and stay compliant, from our office in Fahidi Heights, Dubai.",
        storyP2: "We work with the authorities every day, so we know what each process really needs, and we tell you upfront.",
        storyImage: "/images/about.jpg",
        storyImageAlt:
          "Businessman at his desk overlooking city towers, with a quote from Manifest founder Bhavik Shah: “Every business starts as a dream in someone's mind. Our purpose is to give that dream a real address in Dubai.”",
        storyVisionTitle: "The Vision Behind Manifest Business Services",
        storyVisionLead: "Every great business begins with a dream. Ours began with a belief.",
        storyFounderLead:
          "Behind Manifest Business Services is Bhavik, an entrepreneur driven by a simple yet powerful belief: every vision deserves the opportunity to become reality.",
        storyFounderText:
          "With over 6 years of experience in the business setup and company formation industry, Bhavik has developed a deep understanding of the challenges, aspirations and opportunities that come with starting a business. His approach has always been guided by three core values: professionalism, transparency and putting clients first.",
        storyOriginTitle: "But Manifest was born from something more personal.",
        storyOriginP1:
          "It began with his own dream of building something meaningful: a business of his own. What started as a vision gradually transformed into a purpose, and in 2025, that purpose became Manifest Business Services.",
        storyOriginP2:
          "The name Manifest represents more than just a brand. It reflects the belief that dreams can become reality when vision is supported by dedication, perseverance and purposeful action.",
        storyOriginP3:
          "Today, Bhavik leads Manifest with a clear mission: to simplify the journey of entrepreneurship, empower aspiring business owners and turn the often complex process of business setup in Dubai into a seamless experience.",
        storyOriginImage: "/images/dubai-skyline-day.jpg",
        storyOriginImageAlt: "Sunrise over the Dubai skyline and Sheikh Zayed Road",
        storyClosingLead: "Because at Manifest, we believe that we're not just helping people start businesses.",
        storyClosingTitle: "We're helping them bring their dreams to life.",
        storyCtaLabel: "Manifest your business dreams with us",
        stats: [
          { v: "4.9", k: "Google rating" },
          { v: "98%", k: "Client satisfaction" },
          { v: "92%", k: "Customer retention rate" },
          { v: "100%", k: "Client happiness" },
        ],
        valuesTitle: "What to expect from our business setup consultants",
        values: [
          {
            n: "01",
            t: "Advice first, paperwork second",
            d: "We recommend the structure that suits your plan, not the one that is easiest to sell.",
          },
          {
            n: "02",
            t: "Clear, itemised quotes",
            d: "Government fees and our service fees are listed separately before you start.",
          },
          {
            n: "03",
            t: "One point of contact",
            d: "One adviser follows your file from first call to licence, visas and bank.",
          },
          {
            n: "04",
            t: "Updates without chasing",
            d: "You hear from us at every stage, by WhatsApp or email.",
          },
          {
            n: "05",
            t: "Here after setup",
            d: "Renewals, compliance reminders and support as you hire and grow.",
          },
          {
            n: "06",
            t: "Confidential by default",
            d: "Your documents and business details are handled with care and shared only where required.",
          },
        ],
        teamTitle: "Meet your Dubai business setup team",
        teamIntro: "Experienced advisers for formation, visas, PRO and accounts.",
        team: [
          { role: "Founder & Managing Director" },
          { role: "Senior Business Setup Adviser" },
          { role: "PRO & Visa Specialist" },
          { role: "Accounts & Tax Manager" },
        ],
        ctaTitle: "Visit us in Bur Dubai or book a call",
        ctaImage: "/images/dubai-skyline-dusk.jpg",
      },
      contact: {
        metaTitle: "Dubai Business Setup Consultation – Start Company with Experts",
        metaDescription:
          "Book your Dubai business setup consultation today. Our experts guide you through company formation, licensing, and setup in the UAE.",
        heroEyebrow: "Contact us",
        heroTitle: "Talk to a business setup adviser",
        heroIntro:
          "Tell us what you plan to do. We'll reply within one working day with the setup options and costs that fit. No obligation.",
        heroImage: "/images/dubai-skyline-night.jpg",
        heroImageAlt: "Dubai skyline at night",
        formTitle: "Get your free setup plan",
        interests: [
          "Company formation",
          "Dubai Mainland setup",
          "Dubai Free Zone setup",
          "Offshore company",
          "PRO services",
          "Visa services",
          "Banking assistance",
          "Accounting & bookkeeping",
          "Attestation & translation",
          "Other",
        ],
        reachTitle: "Reach us directly",
        stepsTitle: "What happens next",
        steps: [
          { n: "01", t: "We call you", d: "An adviser contacts you within one working day to understand your plan." },
          {
            n: "02",
            t: "You get a setup plan",
            d: "A written recommendation with an itemised quote, so you can compare with confidence.",
          },
          { n: "03", t: "You decide", d: "No pressure. When you are ready, we start the process." },
        ],
        directionsUrl:
          "https://www.google.com/maps/search/?api=1&query=Fahidi+Heights+Sharaf+DG+Metro+Station+Dubai",
      },
      servicesIndex: {
        metaTitle: "Services",
        metaDescription:
          "Company formation, PRO services, visa services, banking assistance, accounting & bookkeeping and attestation—end-to-end business setup services in Dubai.",
        heroEyebrow: "Our services",
        heroTitle: "Business setup services in Dubai",
        heroIntro:
          "Everything you need to start, run and grow a company in the UAE, handled by one team, with one point of contact.",
        heroImage: "/images/dubai-downtown-night.jpg",
        heroImageAlt: "Downtown Dubai financial district at night",
        ctaTitle: "Not sure where to start? Talk to an adviser.",
        ctaImage: "/images/dubai-skyline-night.jpg",
        sections: {
          setupTitle: "Set up your company",
          setupIntro: "Choose the right jurisdiction and get licensed.",
          setup: [
            {
              t: "Company formation",
              href: "/services/company-formation-in-dubai-experts/",
              d: "Advice on licence and jurisdiction, then every step from trade name to trade licence.",
            },
            {
              t: "Dubai Mainland",
              href: "/dubai-mainland/",
              d: "Trade anywhere in the UAE with up to 100% ownership for most activities.",
            },
            {
              t: "Dubai Free Zone",
              href: "/dubai-free-zone-business-setup/",
              d: "100% ownership, flexible offices and 0% corporate tax on qualifying income.",
            },
            {
              t: "Offshore",
              href: "/dubai-offshore-company-formation/",
              d: "A structure for holding assets and international business.",
            },
          ],
          runTitle: "Run and grow",
          runIntro: "Ongoing support once your company is licensed.",
          run: [
            {
              t: "PRO services",
              href: "/services/pro-services-dubai/",
              d: "Licence renewals, labour files, approvals and document clearing, handled for you.",
            },
            {
              t: "Visa services",
              href: "/services/visa-services-dubai/",
              d: "Investor, employee, family and Golden Visas, from entry permit to Emirates ID.",
            },
            {
              t: "Banking assistance",
              href: "/banking/",
              d: "A complete, well-presented file for the banks that suit your profile.",
            },
            {
              t: "Accounting & bookkeeping",
              href: "/services/accounting-bookkeeping/",
              d: "Monthly books, VAT and corporate tax registration and filing.",
            },
            {
              t: "Attestation & translation",
              href: "/services/attestation-translation-dubai/",
              d: "Document attestation and certified legal translation for UAE use.",
            },
          ],
          stepsEyebrow: "How it works",
          stepsTitle: "From first call to trade licence in four steps",
          steps: [
            { n: "01", t: "Free consultation", d: "Tell us about your business, budget and visa needs. No obligation." },
            {
              n: "02",
              t: "Your setup plan",
              d: "We recommend the jurisdiction, licence and office, with a full written quote.",
            },
            {
              n: "03",
              t: "We handle the approvals",
              d: "Trade name, approvals, documents and submissions, with updates at every stage.",
            },
            {
              n: "04",
              t: "Visas, bank & launch",
              d: "Residence visas, Emirates ID and bank account, so you are ready to trade.",
            },
          ],
        },
      },
      faqsPage: {
        metaTitle: "Dubai Business Setup FAQs Expert Answers UAE Company Setup",
        metaDescription:
          "Find answers to Dubai business setup FAQs including how to start a company in Dubai, costs, visa process, PRO services, and accounting.",
        heroEyebrow: "Expert answers",
        heroTitle: "Dubai business setup FAQs",
        heroIntro: "Straight answers to the questions founders ask us most. Don't see yours? Ask an adviser; it's free.",
        heroImage: "/images/dubai-burj-night.jpg",
        heroImageAlt: "The Burj Khalifa illuminated at night",
        ctaTitle: "Get answers for your exact business",
        ctaImage: "/images/dubai-skyline-night.jpg",
      },
      blogIndex: {
        metaTitle: "Dubai Business Setup Blog | Insights, Guides & Updates",
        metaDescription:
          "Stay updated with our Dubai business setup blog covering free zone setup, visa services, accounting, and business growth strategies.",
        heroEyebrow: "Insights & guides",
        heroTitle: "Dubai business setup guides",
        heroIntro: "Practical, up-to-date guides on licences, visas, banking and tax in the UAE, written by our advisers.",
        heroImage: "/images/dubai-aerial-night.jpg",
        heroImageAlt: "Aerial view of Dubai at night",
        ctaTitle: "Prefer to talk it through?",
        ctaImage: "/images/dubai-aerial-night.jpg",
      },
      clientStories: structuredClone(clientStoriesPage),
      privacyPolicy: structuredClone(privacyPolicyPage),
      terms: structuredClone(termsPage),
      disclaimer: structuredClone(disclaimerPage),
      copyright: structuredClone(copyrightPage),
      sitemap: structuredClone(sitemapPage),
    },
    servicePages: servicePagesJson as CmsDocument["servicePages"],
    freeZoneExtras: {
      structuresTitle: "Free zone entity types",
      structures: [
        { title: "Free Zone Establishment", short: "FZE", image: "/images/fz-fze.jpg" },
        { title: "Free Zone Company", short: "FZCO", image: "/images/fz-fzco.jpg" },
        { title: "Free Zone Limited Liability Company", short: "FZ LLC", image: "/images/fz-fzllc.jpg" },
      ],
      freeZonesTitle: "Free zones we work with",
      freeZones: [
        { short: "IFZA", name: "International Free Zone Authority" },
        { short: "DMCC", name: "Dubai Multi Commodities Centre" },
        { short: "ADGM", name: "Abu Dhabi Global Market" },
        { short: "DIFC", name: "Dubai International Financial Centre" },
        { short: "Meydan", name: "Meydan Free Zone" },
        { short: "SPC", name: "Sharjah Publishing City" },
        { short: "RAKEZ", name: "Ras Al Khaimah Economic Zone" },
        { short: "AFZ", name: "Ajman Free Zone" },
        { short: "SRTIP", name: "Sharjah Research, Technology & Innovation Park" },
        { short: "DAFZA", name: "Dubai Airport Free Zone" },
        { short: "JAFZA", name: "Jebel Ali Free Zone" },
      ],
    },
    mediaLibrary: [],
  };
}
