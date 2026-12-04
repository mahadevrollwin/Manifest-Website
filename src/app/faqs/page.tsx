import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { FaqTabs } from "@/components/FaqTabs";
import { getCms } from "@/lib/cms/get";

export async function generateMetadata(): Promise<Metadata> {
  const { faqsPage } = (await getCms()).pages;
  return {
    title: { absolute: faqsPage.metaTitle },
    description: faqsPage.metaDescription,
    alternates: { canonical: "/faqs/" },
  };
}

export default async function FaqsPage() {
  const cms = await getCms();
  const page = cms.pages.faqsPage;
  const faqGroups = cms.faqs;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqGroups.flatMap((g) =>
      g.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    ),
  };

  return (
    <>
      <PageHero
        eyebrow={page.heroEyebrow}
        title={page.heroTitle}
        intro={page.heroIntro}
        image={page.heroImage}
        imageAlt={page.heroImageAlt}
        crumbs={[{ label: "Home", href: "/" }, { label: "FAQs" }]}
      />

      <section className="bg-ivory py-20 sm:py-24">
        <FaqTabs groups={faqGroups} />
      </section>

      <CtaBand title={page.ctaTitle} image={page.ctaImage} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
