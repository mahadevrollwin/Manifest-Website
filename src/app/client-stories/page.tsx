import type { Metadata } from "next";
import Image from "@/components/CmsImage";
import { ArrowRight, Star } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { T } from "@/components/T";
import { getCms } from "@/lib/cms/get";

export async function generateMetadata(): Promise<Metadata> {
  const { clientStories } = (await getCms()).pages;
  return {
    title: { absolute: clientStories.metaTitle },
    description: clientStories.metaDescription,
    alternates: { canonical: "/client-stories/" },
  };
}

export default async function ClientStoriesPage() {
  const page = (await getCms()).pages.clientStories;

  return (
    <>
      <PageHero
        eyebrow={page.heroEyebrow}
        title={page.heroTitle}
        intro={page.heroIntro}
        image={page.heroImage}
        imageAlt={page.heroImageAlt}
        crumbs={[{ label: "Home", href: "/" }, { label: "Client Stories" }]}
      />

      <section className="bg-olive-wash py-20 sm:py-28">
        <div className="container-luxe">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow={page.introEyebrow} title={page.introTitle} intro={page.introText} />
            {page.reviewsUrl && (
              <Reveal delay={100}>
                <a
                  href={page.reviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-olive-deep underline decoration-champagne decoration-2 underline-offset-4 transition-colors hover:text-olive"
                >
                  <T>{page.reviewsLabel}</T> <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
                </a>
              </Reveal>
            )}
          </div>

          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {page.stories.map((story, i) => {
              const rating = Math.max(0, Math.min(5, Math.round(Number(story.rating) || 0)));
              return (
                <Reveal as="li" key={i} delay={(i % 3) * 100}>
                  <div className="group flex h-full flex-col border border-transparent bg-white p-7 shadow-[0_1px_2px_rgba(42,50,31,0.06),0_12px_32px_-16px_rgba(42,50,31,0.18)] card-lift sm:p-8">
                    <div className="flex items-center justify-between gap-4">
                      {rating > 0 && (
                        <div
                          className="flex gap-0.5 text-champagne-deep transition-colors duration-500 group-hover:text-champagne"
                          role="img"
                          aria-label={`${rating} out of 5 stars`}
                        >
                          {Array.from({ length: rating }).map((_, s) => (
                            <Star key={s} className="size-4 fill-current" aria-hidden />
                          ))}
                        </div>
                      )}
                      {story.service && (
                        <span className="text-xs font-semibold tracking-wide text-ink-soft/70 uppercase">
                          <T>{story.service}</T>
                        </span>
                      )}
                    </div>
                    <blockquote className="mt-5 flex-1 text-[1.05rem] leading-relaxed font-medium text-olive-night">
                      <span className="rounded-sm bg-champagne-light/50 px-1.5 py-0.5 transition-colors duration-500 [box-decoration-break:clone] group-hover:bg-champagne-light/80">
                        <T>{story.quote}</T>
                      </span>
                    </blockquote>
                    <div className="mt-6 flex items-center gap-3 border-t border-olive-deep/10 pt-4">
                      {story.image ? (
                        <Image
                          src={story.image}
                          alt={story.imageAlt || story.name}
                          width={44}
                          height={44}
                          className="size-11 shrink-0 rounded-full object-cover"
                        />
                      ) : (
                        <span
                          aria-hidden
                          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-olive-mist text-sm font-bold text-olive-deep"
                        >
                          {story.name.trim().charAt(0).toUpperCase()}
                        </span>
                      )}
                      <div>
                        <p className="text-sm font-bold text-olive-night">{story.name}</p>
                        {story.detail && (
                          <p className="mt-0.5 text-sm text-ink-soft/80">
                            <T>{story.detail}</T>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <CtaBand title={page.ctaTitle} image={page.ctaImage} />
    </>
  );
}
