import type { Metadata } from "next";
import { PageHero } from "./PageHero";
import { CtaBand } from "./CtaBand";
import { Reveal } from "./Reveal";
import { T } from "./T";
import type { CmsLegalPage } from "@/lib/cms/types";

export function legalPageMetadata(page: CmsLegalPage, canonical: string): Metadata {
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical },
  };
}

/** Splits CMS body text into paragraphs and bullet lists ("- " lines). */
function RichBody({ text }: { text: string }) {
  const blocks = text
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);
  return (
    <>
      {blocks.map((block, i) => {
        const lines = block.split("\n").map((l) => l.trim());
        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={i} className="mt-4 space-y-2.5 ps-1">
              {lines.map((line, j) => (
                <li key={j} className="flex gap-3">
                  <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-champagne-deep" />
                  <span>
                    <T>{line.slice(2)}</T>
                  </span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i} className="mt-4 first:mt-0">
            <T>{lines.join(" ")}</T>
          </p>
        );
      })}
    </>
  );
}

/** Shared layout for the privacy policy, terms, disclaimer and copyright pages. */
export function LegalPage({ page, crumb }: { page: CmsLegalPage; crumb: string }) {
  return (
    <>
      <PageHero
        eyebrow={page.heroEyebrow}
        title={page.heroTitle}
        intro={page.heroIntro}
        image={page.heroImage}
        imageAlt={page.heroImageAlt}
        crumbs={[{ label: "Home", href: "/" }, { label: crumb }]}
      />

      <section className="bg-ivory py-20 sm:py-24">
        <div className="container-luxe">
          <article className="mx-auto max-w-3xl text-[1.02rem] leading-[1.75] text-ink-soft">
            <Reveal>
              {page.lastUpdated && (
                <p className="text-sm font-semibold tracking-wide text-champagne-deep uppercase">
                  <T>Last updated</T>: <bdi>{page.lastUpdated}</bdi>
                </p>
              )}
              {page.intro && (
                <div className="mt-5 text-lg leading-relaxed text-olive-night">
                  <RichBody text={page.intro} />
                </div>
              )}
            </Reveal>

            {page.sections.map((section, i) => (
              <Reveal key={i} className="mt-12 border-t border-olive-deep/10 pt-10">
                <h2 className="text-2xl leading-snug text-olive-deep sm:text-[1.75rem]">
                  <T>{section.heading}</T>
                </h2>
                <div className="mt-5">
                  <RichBody text={section.body} />
                </div>
              </Reveal>
            ))}
          </article>
        </div>
      </section>

      <CtaBand title={page.ctaTitle} image={page.ctaImage} />
    </>
  );
}
