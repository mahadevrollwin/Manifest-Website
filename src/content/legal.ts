import type { CmsClientStoriesPage, CmsFooterLegalLink, CmsLegalPage, CmsSitemapPage } from "@/lib/cms/types";

/**
 * Default copy for the client stories, legal and sitemap pages.
 * Everything here is seeded into the CMS (see `src/lib/cms/defaults.ts`) and can be edited from /admin.
 *
 * Legal section bodies are plain text: separate paragraphs with a blank line and start a line with "- "
 * to make a bullet point.
 */

const LAST_UPDATED = "10 December 2026";

/** The row of links at the very bottom of the footer. */
export const footerLegalLinks: CmsFooterLegalLink[] = [
  { label: "Client Stories", href: "/client-stories/", accent: false },
  { label: "Privacy Policy", href: "/privacy-policy/", accent: false },
  { label: "T&C", href: "/terms-and-conditions/", accent: false },
  { label: "Disclaimer", href: "/disclaimer/", accent: false },
  { label: "Copyright", href: "/copyright/", accent: false },
  { label: "Sitemap", href: "/sitemap/", accent: true },
];

export const clientStoriesPage: CmsClientStoriesPage = {
  metaTitle: "Client Stories | Manifest Business Services Dubai",
  metaDescription:
    "Read what founders and business owners say about setting up their company in Dubai with Manifest Business Services.",
  heroEyebrow: "Client stories",
  heroTitle: "Founders who set up with Manifest",
  heroIntro:
    "From first consultation to trade licence, visas and bank account: here is what our clients say about working with us.",
  heroImage: "/images/home-handshake.jpg",
  heroImageAlt: "Two business partners shaking hands in a Dubai office",
  introEyebrow: "In their words",
  introTitle: "Real feedback from real clients",
  introText:
    "Every business we help is different, but the goal is the same: a company that is set up properly, on time and without surprises. These are reviews our clients left for us.",
  stories: [
    {
      name: "Abdul Nafaay",
      detail: "Google review",
      service: "Business setup",
      quote:
        "Outstanding service from start to finish! The team is highly professional, knowledgeable, and always ready to provide the right guidance. They made the entire business setup process smooth, transparent, and hassle-free.",
      rating: 5,
      image: "",
      imageAlt: "",
    },
    {
      name: "Aishwarya Kapoor",
      detail: "Google review · Local Guide",
      service: "Business setup",
      quote:
        "We had a wonderful experience with Manifest Services from start to finish. The entire team was professional, helpful, responsive, and made the whole process incredibly smooth and stress-free for us.",
      rating: 5,
      image: "",
      imageAlt: "",
    },
    {
      name: "Seejan Dulal",
      detail: "Google review",
      service: "Business setup",
      quote:
        "Really grateful to Manifest Business Services for making my business setup journey so much easier. Thank you for your support, guidance, and patience throughout the process. Truly appreciated!",
      rating: 5,
      image: "",
      imageAlt: "",
    },
  ],
  reviewsLabel: "Read all reviews on Google",
  reviewsUrl: "https://www.google.com/search?q=Manifest+Business+Services+Dubai+reviews",
  ctaTitle: "Ready to write your own success story?",
  ctaImage: "/images/dubai-skyline-dusk.jpg",
};

export const privacyPolicyPage: CmsLegalPage = {
  metaTitle: "Privacy Policy | Manifest Business Services",
  metaDescription:
    "How Manifest Business Services collects, uses and protects your personal data when you use our website and services.",
  heroEyebrow: "Legal",
  heroTitle: "Privacy Policy",
  heroIntro: "How we collect, use and protect your personal information.",
  heroImage: "/images/dubai-downtown-night.jpg",
  heroImageAlt: "Downtown Dubai at night",
  lastUpdated: LAST_UPDATED,
  intro:
    "Manifest Business Services (\"Manifest\", \"we\", \"us\") respects your privacy. This policy explains what personal data we collect through manifestbizz.com and in the course of providing our business setup services, why we collect it, and the choices you have. We handle personal data in line with the UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data and other applicable laws.",
  sections: [
    {
      heading: "Information we collect",
      body: "We collect information you give us directly, for example when you fill in our consultation form, message us on WhatsApp, email or call us:\n\n- Your name, email address, phone number and nationality\n- Details about your planned business activity, jurisdiction and visa needs\n- Copies of documents you share so we can provide our services, such as passports, photographs and Emirates ID\n\nWe also collect limited technical information automatically when you browse the website, such as your browser type, device, pages visited and approximate location, through cookies and similar technologies.",
    },
    {
      heading: "How we use your information",
      body: "We use your personal data to:\n\n- Respond to your enquiries and prepare quotes\n- Provide company formation, PRO, visa, banking, accounting and related services you ask for\n- Submit applications to government authorities, free zones and banks on your behalf\n- Keep records required by law and meet our compliance obligations\n- Improve our website and services\n\nWe will only send you marketing messages if you have agreed to receive them, and you can opt out at any time.",
    },
    {
      heading: "Sharing your information",
      body: "We do not sell your personal data. We share it only where needed to provide our services or where the law requires, for example with:\n\n- UAE government departments, free zone authorities and licensing bodies\n- Banks and financial institutions you ask us to approach\n- Trusted service providers that host our website or support our operations, under confidentiality obligations\n- Regulators, courts or law enforcement where we are legally required to",
    },
    {
      heading: "Cookies",
      body: "Our website uses cookies that are necessary for it to work, such as remembering your language preference, and analytics cookies that help us understand how visitors use the site. You can block or delete cookies in your browser settings, although some parts of the site may not work as intended.",
    },
    {
      heading: "How long we keep your data",
      body: "We keep personal data only for as long as we need it for the purposes above, including to meet legal, accounting and reporting requirements. When it is no longer needed, we delete or anonymise it securely.",
    },
    {
      heading: "Keeping your data secure",
      body: "We use appropriate technical and organisational measures to protect your personal data against unauthorised access, loss or misuse. No method of transmission over the internet is completely secure, so we cannot guarantee absolute security.",
    },
    {
      heading: "Your rights",
      body: "Subject to applicable law, you may ask us to:\n\n- Give you access to the personal data we hold about you\n- Correct data that is inaccurate or incomplete\n- Delete your data or restrict how we use it\n- Stop using your data for marketing\n\nTo make a request, contact us using the details below. We may need to verify your identity before we respond.",
    },
    {
      heading: "Changes to this policy",
      body: "We may update this policy from time to time. The latest version will always be on this page, with the date it was last updated.",
    },
    {
      heading: "Contact us",
      body: "If you have questions about this policy or how we handle your data, email info@manifestbizz.com or write to Manifest Business Services, Fahidi Heights, 16th Floor, 1603, Sharaf D G Exit-4, Dubai, United Arab Emirates.",
    },
  ],
  ctaTitle: "Questions about your data?",
  ctaImage: "/images/dubai-skyline-night.jpg",
};

export const termsPage: CmsLegalPage = {
  metaTitle: "Terms & Conditions | Manifest Business Services",
  metaDescription:
    "The terms and conditions that apply to using the Manifest Business Services website and engaging our business setup services in Dubai.",
  heroEyebrow: "Legal",
  heroTitle: "Terms & Conditions",
  heroIntro: "The terms that apply when you use our website or engage our services.",
  heroImage: "/images/dubai-marina.jpg",
  heroImageAlt: "Dubai Marina skyline",
  lastUpdated: LAST_UPDATED,
  intro:
    "These terms and conditions govern your use of manifestbizz.com and any services provided by Manifest Business Services. By using the website or engaging our services, you agree to these terms. Please read them carefully.",
  sections: [
    {
      heading: "Our services",
      body: "Manifest provides consultancy and support services for business setup in the UAE, including company formation, PRO services, visa processing, banking assistance, accounting and document attestation. The exact scope, fees and timelines for each engagement are set out in the quotation or service agreement we issue to you.",
    },
    {
      heading: "Quotes and fees",
      body: "Quotes are based on the information you provide and on government and authority fees at the time of quoting. Government fees are set by the relevant authorities and may change without notice. Our service fees are payable as set out in your quotation. Unless stated otherwise, fees paid to government bodies and third parties are non-refundable once submitted.",
    },
    {
      heading: "Your responsibilities",
      body: "You agree to:\n\n- Provide accurate, complete and genuine information and documents\n- Respond promptly to requests for information or signatures\n- Comply with UAE laws and the rules of your licensing authority\n- Tell us about any change that may affect your application\n\nDelays or rejections caused by incomplete or inaccurate information are not our responsibility.",
    },
    {
      heading: "Approvals and timelines",
      body: "Licences, visas, bank accounts and other approvals are granted at the sole discretion of the relevant government authorities, free zones and banks. We will use our expertise to support your application, but we cannot guarantee any approval or a specific processing time.",
    },
    {
      heading: "Cancellations and refunds",
      body: "If you cancel an engagement, you will be charged for work already completed and for any non-refundable fees already paid to authorities or third parties on your behalf. Any refund due will be processed within a reasonable time to the original payment method.",
    },
    {
      heading: "Limitation of liability",
      body: "To the extent permitted by law, Manifest is not liable for indirect or consequential losses, or for losses arising from decisions of government authorities, banks or other third parties. Our total liability for any claim relating to a service is limited to the service fees you paid us for that service.",
    },
    {
      heading: "Use of this website",
      body: "You may use this website for lawful purposes only. You must not attempt to gain unauthorised access to the site, interfere with its operation or use it to send unsolicited communications. Links to third-party websites are provided for convenience and we are not responsible for their content.",
    },
    {
      heading: "Governing law",
      body: "These terms are governed by the laws of the Emirate of Dubai and the federal laws of the United Arab Emirates. Any dispute will be subject to the exclusive jurisdiction of the courts of Dubai.",
    },
    {
      heading: "Changes to these terms",
      body: "We may update these terms from time to time. The version on this page applies from the date shown above.",
    },
  ],
  ctaTitle: "Have a question before you start?",
  ctaImage: "/images/dubai-skyline-night.jpg",
};

export const disclaimerPage: CmsLegalPage = {
  metaTitle: "Disclaimer | Manifest Business Services",
  metaDescription:
    "Important information about the content on the Manifest Business Services website, including costs, timelines and regulatory changes.",
  heroEyebrow: "Legal",
  heroTitle: "Disclaimer",
  heroIntro: "Important information about the content on this website.",
  heroImage: "/images/dubai-skyline-day.jpg",
  heroImageAlt: "Dubai skyline during the day",
  lastUpdated: LAST_UPDATED,
  intro:
    "The information on manifestbizz.com is provided by Manifest Business Services for general guidance only. While we work hard to keep it accurate and up to date, please read this disclaimer before relying on it.",
  sections: [
    {
      heading: "General information only",
      body: "Content on this website, including articles, guides, FAQs and package descriptions, is general information. It is not legal, tax, financial or immigration advice and should not be relied on as a substitute for advice tailored to your situation. Speak to one of our advisers before making decisions about your business.",
    },
    {
      heading: "Costs, packages and timelines",
      body: "Prices, package inclusions and processing times shown on the website are indicative. Government and authority fees, regulations and procedures in the UAE change regularly. Your final cost and timeline will be confirmed in a written quotation.",
    },
    {
      heading: "No guarantee of approval",
      body: "Licences, visas, bank accounts and other approvals are decided by government authorities, free zones and banks. Manifest cannot guarantee that any application will be approved.",
    },
    {
      heading: "Third-party links and logos",
      body: "Links to external websites are provided for convenience. We do not control and are not responsible for their content. Logos of government authorities and free zones are shown to indicate the jurisdictions we work with and do not imply endorsement.",
    },
    {
      heading: "Limitation of liability",
      body: "To the extent permitted by law, Manifest accepts no liability for any loss or damage arising from the use of, or reliance on, information on this website.",
    },
  ],
  ctaTitle: "Get advice for your exact situation",
  ctaImage: "/images/dubai-skyline-night.jpg",
};

export const copyrightPage: CmsLegalPage = {
  metaTitle: "Copyright | Manifest Business Services",
  metaDescription: "Copyright and intellectual property notice for the Manifest Business Services website.",
  heroEyebrow: "Legal",
  heroTitle: "Copyright",
  heroIntro: "Ownership and permitted use of the content on this website.",
  heroImage: "/images/dubai-aerial-night.jpg",
  heroImageAlt: "Aerial view of Dubai at night",
  lastUpdated: LAST_UPDATED,
  intro:
    "© 2026 Manifest Business Services. All rights reserved. This website and its content are protected by the copyright and intellectual property laws of the United Arab Emirates, including Federal Decree-Law No. 38 of 2021 on Copyrights and Neighbouring Rights, and by international treaties.",
  sections: [
    {
      heading: "Ownership",
      body: "Unless stated otherwise, all text, graphics, logos, images, videos, page layouts and other content on this website are owned by or licensed to Manifest Business Services. The Manifest name and logo are our trade marks.",
    },
    {
      heading: "Permitted use",
      body: "You may view, download and print pages from this website for your own personal, non-commercial use, provided you keep all copyright and other notices intact.",
    },
    {
      heading: "Restrictions",
      body: "Without our prior written permission, you must not:\n\n- Copy, republish or redistribute content from this website, in whole or in part\n- Use our name, logo or content in a way that suggests an association with or endorsement by Manifest\n- Modify, reverse engineer or create derivative works from the website or its content",
    },
    {
      heading: "Third-party content",
      body: "Some images, logos and materials belong to third parties, such as government authorities and free zones, and are used with permission or for identification only. Their owners retain all rights.",
    },
    {
      heading: "Permission requests and notices",
      body: "To request permission to use our content, or to report content you believe infringes your rights, email info@manifestbizz.com with details of the material concerned.",
    },
  ],
  ctaTitle: "Want to work with us?",
  ctaImage: "/images/dubai-skyline-night.jpg",
};

export const sitemapPage: CmsSitemapPage = {
  metaTitle: "Sitemap | Manifest Business Services",
  metaDescription: "Find every page on the Manifest Business Services website in one place.",
  heroEyebrow: "Sitemap",
  heroTitle: "Find your way around",
  heroIntro: "Every page on our website, in one place.",
  heroImage: "/images/dubai-skyline-dusk.jpg",
  heroImageAlt: "Dubai skyline at dusk",
  groups: [
    {
      title: "Company",
      links: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about-manifest-business-setup-experts/" },
        { label: "Client Stories", href: "/client-stories/" },
        { label: "FAQs", href: "/faqs/" },
        { label: "Contact", href: "/contact-us/" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "All services", href: "/services/" },
        { label: "Company formation", href: "/services/company-formation-in-dubai-experts/" },
        { label: "PRO services", href: "/services/pro-services-dubai/" },
        { label: "Visa services", href: "/services/visa-services-dubai/" },
        { label: "Banking assistance", href: "/banking/" },
        { label: "Accounting & bookkeeping", href: "/services/accounting-bookkeeping/" },
        { label: "Attestation & translation", href: "/services/attestation-translation-dubai/" },
      ],
    },
    {
      title: "Business setup",
      links: [
        { label: "Dubai Mainland", href: "/dubai-mainland/" },
        { label: "Dubai Free Zone", href: "/dubai-free-zone-business-setup/" },
        { label: "Offshore company formation", href: "/dubai-offshore-company-formation/" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy-policy/" },
        { label: "Terms & Conditions", href: "/terms-and-conditions/" },
        { label: "Disclaimer", href: "/disclaimer/" },
        { label: "Copyright", href: "/copyright/" },
      ],
    },
  ],
  showBlogPosts: true,
  blogTitle: "Insights & guides",
};
