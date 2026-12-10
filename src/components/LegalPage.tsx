import { Fragment } from "react";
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

const LINK_PATTERN = /(https?:\/\/[^\s)]+[^\s).,;:]|[\w.+-]+@[\w-]+\.[\w.-]*\w)/g;

/** Plain text with URLs and email addresses turned into links. */
function Linkified({ text }: { text: string }) {
  const parts = text.split(LINK_PATTERN);
  if (parts.length === 1) return <T>{text}</T>;
  return (
    <>
      {parts.map((part, i) => {
        if (i % 2 === 0) return part ? <Fragment key={i}>{part}</Fragment> : null;
        const isEmail = !part.startsWith("http");
        return (
          <a
            key={i}
            href={isEmail ? `mailto:${part}` : part}
            className="break-words text-olive-deep underline decoration-champagne decoration-2 underline-offset-4 transition-colors hover:text-olive"
          >
            <bdi dir="ltr">{part}</bdi>
          </a>
        );
      })}
    </>
  );
}

/** One line of CMS text: **bold** runs, links, plain text. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-olive-night">
            <Linkified text={part} />
          </strong>
        ) : part ? (
          <Linkified key={i} text={part} />
        ) : null,
      )}
    </>
  );
}

/**
 * Renders CMS body text. Blocks are separated by a blank line: "- " lines make a bullet list,
 * "### " makes a subheading, anything else is a paragraph whose single line breaks are kept.
 */
function RichBody({ text }: { text: string }) {
  const blocks = text
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);
  return (
    <>
      {blocks.map((block, i) => {
        const lines = block.split("\n").map((l) => l.trim());
        if (lines.length === 1 && lines[0]!.startsWith("### ")) {
          return (
            <h3 key={i} className="mt-8 text-lg leading-snug font-semibold text-olive-deep first:mt-0 sm:text-xl">
              <Inline text={lines[0]!.slice(4)} />
            </h3>
          );
        }
        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={i} className="mt-4 space-y-2.5 ps-1">
              {lines.map((line, j) => (
                <li key={j} className="flex gap-3">
                  <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-champagne-deep" />
                  <span>
                    <Inline text={line.slice(2)} />
                  </span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i} className="mt-4 first:mt-0">
            {lines.map((line, j) => (
              <Fragment key={j}>
                {j > 0 && <br />}
                <Inline text={line} />
              </Fragment>
            ))}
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
