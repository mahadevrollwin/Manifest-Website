import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ConsultationForm } from "@/components/ConsultationForm";
import { T } from "@/components/T";
import { getCms } from "@/lib/cms/get";

export async function generateMetadata(): Promise<Metadata> {
  const { sitemap } = (await getCms()).pages;
  return {
    title: { absolute: sitemap.metaTitle },
    description: sitemap.metaDescription,
    alternates: { canonical: "/sitemap/" },
  };
}

export default async function SitemapPage() {
  const cms = await getCms();
  const page = cms.pages.sitemap;
  const groups = [
    ...page.groups,
    { title: page.blogTitle || "Insights & guides", links: [{ label: "Blog", href: "/dubai-business-setup-blog/" }] },
  ];

  return (
    <>
      <PageHero
        eyebrow={page.heroEyebrow}
        title={page.heroTitle}
        intro={page.heroIntro}
        image={page.heroImage}
        imageAlt={page.heroImageAlt}
        crumbs={[{ label: "Home", href: "/" }, { label: "Sitemap" }]}
      />

      <section className="bg-ivory py-20 sm:py-24">
        <div className="container-luxe grid items-start gap-14 xl:grid-cols-12">
          <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:col-span-5 xl:grid-cols-2">
            {groups.map((group, i) => (
              <Reveal key={i} delay={(i % 3) * 100}>
                <nav aria-label={group.title}>
                  <h2 className="border-b border-olive-deep/15 pb-4 text-2xl text-olive-deep">
                    <T>{group.title}</T>
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {group.links.map((link) => (
                      <li key={`${link.href}-${link.label}`}>
                        <Link
                          href={link.href}
                          className="group inline-flex items-start gap-2 text-[1rem] leading-snug text-ink-soft transition-colors hover:text-olive-deep"
                        >
                          <ArrowRight
                            className="mt-[0.2em] size-4 shrink-0 text-champagne-deep transition-transform duration-300 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                            aria-hidden
                          />
                          <span className="underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-champagne">
                            <T>{link.label}</T>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </Reveal>
            ))}
          </div>

          {/* Same form, handler and /api/contact/ submission as the Home and Contact pages. */}
          <Reveal
            delay={150}
            className="w-full max-w-3xl border border-olive-deep/10 bg-white p-7 sm:p-10 xl:sticky xl:top-28 xl:col-span-7 xl:max-w-none"
          >
            <h2 className="text-2xl text-olive-deep sm:text-[1.75rem]">
              <T>{page.formTitle || "Get your free setup plan"}</T>
            </h2>
            <div className="mt-8">
              <ConsultationForm variant="plan" interests={cms.site.consultationInterests} fluid />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
