import type { Metadata } from "next";
import Image from "@/components/CmsImage";
import { ArrowRight, User } from "lucide-react";
import { LocaleLink } from "@/components/LocaleLink";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { Rich, T } from "@/components/T";
import { getCms } from "@/lib/cms/get";

const ABOUT_PATH = "/about-manifest-business-setup-experts/";

/** Links to the three setup routes named in the company formation copy. */
const SETUP_LINKS = [
  { label: "Dubai mainland company formation", href: "/dubai-mainland/" },
  { label: "Dubai free zone business setup", href: "/dubai-free-zone-business-setup/" },
  { label: "Offshore company formation", href: "/dubai-offshore-company-formation/" },
];

export async function generateMetadata(): Promise<Metadata> {
  const { about } = (await getCms()).pages;
  return {
    title: { absolute: about.metaTitle },
    description: about.metaDescription,
    alternates: { canonical: ABOUT_PATH },
  };
}

export default async function AboutPage() {
  const { pages, site } = await getCms();
  const { about } = pages;
  const pageUrl = `${site.url}${ABOUT_PATH}`;
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": pageUrl,
        url: pageUrl,
        name: about.metaTitle,
        description: about.metaDescription,
        inLanguage: "en",
        mainEntity: {
          "@type": "Organization",
          name: site.name,
          url: site.url,
          foundingDate: "2025",
          founder: { "@type": "Person", name: "Bhavik Shah", jobTitle: "Founder" },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "About", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />
      <PageHero
        eyebrow={about.heroEyebrow}
        title={about.heroTitle}
        intro={about.heroIntro}
        image={about.heroImage}
        imageAlt={about.heroImageAlt}
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <section className="bg-ivory py-20 sm:py-28">
        <div className="container-luxe">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">
              <T>{about.storyEyebrow}</T>
            </p>
            <h2 className="mt-5 text-3xl leading-[1.12] text-olive-deep sm:text-4xl lg:text-5xl">
              <T>{about.storyVisionTitle}</T>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-olive sm:text-xl">
              <T>{about.storyVisionLead}</T>
            </p>
          </Reveal>

          <div className="mt-12 grid items-center gap-8 sm:mt-14 lg:grid-cols-12 lg:gap-14">
            {/* The photo carries a quote and signature, so it keeps its own 3:2 shape and is never cropped. */}
            <Reveal className="lg:col-span-7">
              <div className="relative aspect-[1600/1068] overflow-hidden">
                <Image
                  src={about.storyImage}
                  alt={about.storyImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-5">
              <p className="border-s-2 border-champagne ps-5 text-xl leading-normal font-semibold text-olive-deep sm:ps-6 xl:text-2xl xl:leading-normal">
                <T>{about.storyFounderLead}</T>
              </p>
              <p className="mt-6 text-[1.05rem] leading-[1.7] text-ink-soft">
                <T>{about.storyFounderText}</T>
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-8 sm:mt-20 lg:mt-24 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:order-2 lg:col-span-5">
              <div className="relative aspect-[3/2] overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[28rem]">
                <Image
                  src={about.storyOriginImage}
                  alt={about.storyOriginImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={120} className="lg:order-1 lg:col-span-7 lg:py-6">
              <h3 className="max-w-xl text-2xl leading-tight text-olive-deep sm:text-3xl">
                <T>{about.storyOriginTitle}</T>
              </h3>
              <div className="mt-6 space-y-4 text-[1.05rem] leading-[1.7] text-ink-soft">
                <p>
                  <T>{about.storyOriginP1}</T>
                </p>
                <p>
                  <T>{about.storyOriginP2}</T>
                </p>
                <p>
                  <T>{about.storyOriginP3}</T>
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-16 sm:mt-20 lg:mt-24">
            <div className="grain relative flex flex-col gap-8 overflow-hidden bg-olive-deep px-6 py-10 text-ivory sm:px-10 sm:py-14 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:px-14">
              <div className="max-w-2xl">
                <p className="text-base leading-relaxed text-ivory/75 sm:text-lg">
                  <T>{about.storyClosingLead}</T>
                </p>
                <p className="mt-3 text-2xl leading-tight font-bold tracking-tight text-balance text-champagne-light sm:text-3xl lg:text-4xl">
                  <T>{about.storyClosingTitle}</T>
                </p>
              </div>
              <LocaleLink href="/contact-us/" className="btn btn-champagne relative z-10 shrink-0 self-start lg:self-auto">
                <T>{about.storyCtaLabel}</T> <ArrowRight className="size-4 shrink-0 rtl:-scale-x-100" />
              </LocaleLink>
            </div>
          </Reveal>

          <Reveal className="mt-16 grid gap-5 sm:mt-20 lg:grid-cols-12 lg:gap-14">
            <h3 className="text-2xl leading-tight text-olive-deep sm:text-3xl lg:col-span-5">
              <T>{about.storyTitle}</T>
            </h3>
            <div className="space-y-4 text-[1.05rem] leading-[1.7] text-ink-soft lg:col-span-7">
              <p>
                <T>{about.storyP1}</T>
              </p>
              <p>
                <T>{about.storyP2}</T>
              </p>
              <ul className="flex flex-col gap-3 pt-2 text-base font-semibold text-olive-deep sm:flex-row sm:flex-wrap sm:gap-x-8">
                {SETUP_LINKS.map((link) => (
                  <li key={link.href}>
                    <LocaleLink href={link.href} className="inline-flex items-center gap-2 hover:text-olive">
                      <T>{link.label}</T> <ArrowRight className="size-4 shrink-0 text-champagne-deep rtl:-scale-x-100" />
                    </LocaleLink>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-olive-mist py-20 text-olive-deep sm:py-24">
        <div className="container-luxe">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {about.stats.map((s, i) => (
              <Reveal key={s.k} delay={i * 90} className="flex flex-col-reverse border-s border-olive-deep/25 ps-6">
                <dt className="mt-2 text-[0.95rem] text-ink-soft">
                  <T>{s.k}</T>
                </dt>
                <dd className="text-4xl font-bold text-olive-deep sm:text-5xl">{s.v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="container-luxe">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">
              <T>How we work</T>
            </p>
            <h2 className="mt-5 text-3xl leading-[1.12] text-olive-deep sm:text-4xl lg:text-[2.5rem]">
              <T>{about.valuesTitle}</T>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {about.values.map((v, i) => (
              <Reveal key={v.n} delay={(i % 3) * 90}>
                <article className="h-full border border-olive-deep/10 bg-ivory p-7 card-lift">
                  <span className="text-sm font-bold text-champagne-deep">{v.n}</span>
                  <h3 className="mt-3 text-xl leading-snug text-olive-deep">
                    <T>{v.t}</T>
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft/85">
                    <T>{v.d}</T>
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-olive-wash py-20 sm:py-28">
        <div className="container-luxe">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">
              <T>Our team</T>
            </p>
            <h2 className="mt-5 text-3xl leading-[1.12] text-olive-deep sm:text-4xl lg:text-[2.5rem]">
              <T>{about.teamTitle}</T>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {about.team.map((member, i) => (
              <Reveal key={member.role} delay={(i % 4) * 90}>
                <article className="h-full overflow-hidden border border-transparent bg-white card-lift">
                  <div className="relative aspect-square bg-[#dcddd2]">
                    {member.photo ? (
                      <Image
                        src={member.photo}
                        alt={member.name ?? member.role}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover"
                      />
                    ) : (
                      <User
                        className="absolute top-1/2 left-1/2 size-16 -translate-x-1/2 -translate-y-1/2 text-olive-deep/25"
                        strokeWidth={1.1}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="p-5">
                    {member.name && <h3 className="text-lg leading-snug text-olive-deep">{member.name}</h3>}
                    <p
                      className={`text-[0.95rem] text-ink-soft ${member.name ? "mt-1.5" : "font-semibold text-olive-deep"}`}
                    >
                      <T>{member.role}</T>
                    </p>
                    {member.languages && (
                      <p className="mt-1.5 text-sm text-ink-soft/70">
                        <Rich slots={{ languages: member.languages }}>{"Speaks {languages}"}</Rich>
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={about.ctaTitle} image={about.ctaImage} />
    </>
  );
}
