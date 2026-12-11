import type { Metadata } from "next";
import Image from "@/components/CmsImage";
import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  Building2,
  Calculator,
  Check,
  Landmark,
  Languages,
  Phone,
  Plane,
  Star,
  type LucideIcon,
} from "lucide-react";
import { HeroVideo } from "@/components/HeroVideo";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { LangScope, Rich, T } from "@/components/T";
import { Counter } from "@/components/Counter";
import { Accordion } from "@/components/Accordion";
import { ConsultationForm } from "@/components/ConsultationForm";
import { FormationPackages } from "@/components/FormationPackages";
import { LatestInsights } from "@/components/LatestInsights";
import { WhatsappIcon } from "@/components/SocialIcons";
import { getCms } from "@/lib/cms/get";
import { cmsWhatsappLink } from "@/lib/cms/links";

export async function generateMetadata(): Promise<Metadata> {
  const { home } = (await getCms()).pages;
  return {
    title: { absolute: home.metaTitle },
    alternates: { canonical: "/" },
  };
}

const serviceIcons: Record<string, LucideIcon> = {
  formation: Building2,
  pro: Landmark,
  visa: Plane,
  banking: Banknote,
  accounting: Calculator,
  attestation: Languages,
};

const authorities = [
  { src: "/images/authorities/trimmed/auth-1.png", name: "Dubai Courts", width: 237, height: 64 },
  { src: "/images/authorities/trimmed/auth-2.png", name: "Salem", width: 183, height: 67 },
  { src: "/images/authorities/trimmed/auth-3.png", name: "Tasheel", width: 185, height: 81 },
  { src: "/images/authorities/trimmed/auth-4.png", name: "Amer", width: 158, height: 98 },
];

export default async function HomePage() {
  const cms = await getCms();
  const home = cms.pages.home;
  const site = cms.site;

  const faqs = home.faqs.map((f) => ({
    question: f.q,
    answer: (
      <p>
        <T>{f.a}</T>
      </p>
    ),
  }));

  return (
    <>
      {/* Hero */}
      <LangScope
        as="section"
        className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-olive-night text-ivory"
      >
        <HeroVideo />
        <div className="absolute inset-0 bg-[url('/images/hero-poster.jpg')] bg-cover bg-center opacity-0 motion-reduce:opacity-100" />
        <div className="absolute inset-0 bg-olive-deep/15 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-olive-night/90 via-olive-night/55 to-olive-night/5 rtl:bg-gradient-to-l" />
        <div className="absolute inset-0 bg-gradient-to-t from-olive-night via-olive-night/10 to-olive-night/30" />

        <div className="container-luxe relative flex flex-1 flex-col justify-center pt-36 pb-20">
          <p className="eyebrow eyebrow-light animate-fade-up">
            <T>{home.heroEyebrow}</T>
          </p>
          <h1 className="mt-6 max-w-3xl animate-fade-up text-[clamp(2.4rem,6vw,4rem)] leading-[1.05] [animation-delay:150ms]">
            <T>{home.heroTitleLine1}</T> <br />
            <T>{home.heroTitleLine2}</T>
          </h1>
          <p className="mt-7 max-w-xl animate-fade-up text-lg leading-relaxed text-ivory/85 [animation-delay:300ms] sm:text-xl">
            <T>{home.heroIntro}</T>
          </p>
          <div className="mt-9 flex animate-fade-up flex-wrap gap-3 [animation-delay:450ms]">
            <Link href="#form" className="btn btn-champagne">
              <T>Book free consultation</T> <ArrowRight className="size-4 rtl:-scale-x-100" />
            </Link>
            <a
              href={cmsWhatsappLink(site, site.whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost-light"
            >
              <WhatsappIcon className="size-4" /> <T>{home.ctaWhatsapp}</T>
            </a>
          </div>
          <ul className="mt-14 grid max-w-4xl animate-fade-up gap-x-8 gap-y-4 [animation-delay:600ms] sm:grid-cols-2 lg:grid-cols-4">
            {home.heroPoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-[0.95rem] leading-snug text-ivory/85">
                <Check className="mt-0.5 size-4 shrink-0 text-champagne" strokeWidth={2.2} />
                <T>{point}</T>
              </li>
            ))}
          </ul>
        </div>
      </LangScope>

      {/* Proof strip */}
      <section className="border-b border-olive-deep/10 bg-white">
        <div className="container-luxe flex items-center justify-center gap-3 py-5 text-[0.95rem] font-semibold text-olive-night">
          <span className="flex gap-0.5 text-champagne-deep" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} className="size-4 fill-current" />
            ))}
          </span>
          <p>
            <T>Rated 4.9 on Google</T>
          </p>
        </div>
      </section>

      {/* About */}
      <section className="overflow-hidden bg-ivory py-24 sm:py-28">
        <div className="container-luxe grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
          <Reveal className="relative mb-10 sm:mb-14 lg:col-span-6 lg:mb-0">
            <div className="relative ms-auto aspect-[4/5] w-[78%] overflow-hidden">
              <Image
                src="/images/home-meeting.jpg"
                alt="Two businessmen discussing a Manifest business consultation for Dubai Company Formation"
                fill
                sizes="(max-width: 1024px) 80vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-[-8%] start-0 aspect-square w-[48%] overflow-hidden border-[10px] border-ivory shadow-[0_40px_80px_-40px_rgba(20,22,16,0.6)]">
              <Image
                src="/images/home-team.jpg"
                alt="Three business people working together and looking at a laptop"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="absolute top-10 start-[6%] bg-olive-deep px-6 py-5 text-ivory shadow-2xl">
              <div className="flex items-center gap-1 text-champagne">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
              </div>
              <p className="mt-2 text-4xl leading-none font-bold">4.9</p>
              <p className="mt-1.5 text-xs text-ivory/70">
                <T>Google rating</T>
              </p>
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-6">
            <p className="eyebrow">
              <T>About Manifest</T>
            </p>
            <h2 className="mt-5 text-[2rem] leading-[1.12] text-olive-night sm:text-4xl lg:text-[2.75rem]">
              <T>A business partner in Dubai, not just a paperwork agent</T>
            </h2>
            <p className="mt-7 text-[1.05rem] leading-[1.7] text-ink-soft/90">
              <T>
                Manifest Business Services helps founders, freelancers and growing companies set up in Dubai without the
                guesswork. We start with your plan: what you&apos;ll sell, who you&apos;ll sell to, and how many visas
                you need. Then we recommend the jurisdiction and licence that fit.
              </T>
            </p>
            <p className="mt-4 text-[1.05rem] leading-[1.7] text-ink-soft/90">
              <T>
                After that, we handle the rest: trade name, approvals, documents, government submissions, visas, Emirates
                ID and bank account. One team and one point of contact, from your first call to your first invoice.
              </T>
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link href="/about-manifest-business-setup-experts/" className="btn btn-ghost-dark">
                <T>About Manifest</T>
              </Link>
              <a href={site.phoneHref} className="flex items-center gap-2.5 text-[0.95rem] font-semibold text-olive-deep hover:text-olive">
                <Phone className="size-4 text-champagne-deep" />
                <span>
                  <Rich slots={{ phone: <bdi dir="ltr">{site.phoneDisplay}</bdi> }}>{"Talk to an expert: {phone}"}</Rich>
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="bg-olive-wash py-24 sm:py-28">
        <div className="container-luxe">
          <SectionHeading
            eyebrow={home.servicesEyebrow}
            title={home.servicesTitle}
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {site.coreServices.map((service, i) => {
              const Icon = serviceIcons[service.key] ?? Building2;
              return (
                <Reveal key={service.key} delay={(i % 3) * 100} className="h-full">
                  <Link
                    href={service.href}
                    className="group relative flex h-full flex-col border border-olive-deep/10 bg-white p-8 card-lift"
                  >
                    <div className="flex items-start justify-between">
                      <span className="flex size-12 items-center justify-center border border-olive-deep/10 text-olive transition-colors duration-500 group-hover:border-champagne group-hover:text-champagne-deep">
                        <Icon className="size-5" strokeWidth={1.5} />
                      </span>
                      <span className="text-sm font-semibold text-champagne-deep">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="mt-8 text-2xl leading-tight text-olive-night">
                      <T>{service.title}</T>
                    </h3>
                    <p className="mt-3 flex-1 text-base leading-relaxed text-ink-soft/85">
                      <T>{service.text}</T>
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[0.95rem] font-semibold text-champagne-deep transition-colors group-hover:text-olive-deep">
                      <T>{service.key === "attestation" ? "Enquire now" : "Learn more"}</T>
                      <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="mt-14 flex justify-center">
            <Link href="/services/" className="btn btn-olive">
              <T>View all services</T>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-ivory py-24 sm:py-28">
        <div className="container-luxe">
          <SectionHeading eyebrow={home.stepsEyebrow} title={home.stepsTitle} />
          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {home.steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 100}>
                {/* The lift lives on an inner wrapper so it never fights Reveal's own transform. */}
                <div className="group -mx-3 h-full border-t-2 border-olive-deep px-3 pt-6 pb-7 card-lift hover:bg-white">
                  <span className="block text-[2.5rem] leading-none font-bold text-champagne transition-colors duration-500 group-hover:text-champagne-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-xl text-olive-night">
                    <T>{step.title}</T>
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-soft/85">
                    <T>{step.text}</T>
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-14 flex justify-center">
            <Link href="#form" className="btn btn-olive">
              <T>Book free consultation</T> <ArrowRight className="size-4 rtl:-scale-x-100" />
            </Link>
          </Reveal>
        </div>
      </section>

      <FormationPackages />

      {/* Setup options */}
      <section className="bg-olive-night py-24 text-ivory/85 sm:py-28">
        <div className="container-luxe">
          <SectionHeading
            tone="dark"
            eyebrow={home.zonesEyebrow}
            title={home.zonesTitle}
            intro="The right choice depends on where your customers are, what you'll sell and how many visas you need. We'll compare them for your exact business in the free consultation."
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {home.zones.map((zone, i) => (
              <Reveal key={zone.title} delay={i * 100} className="h-full">
                <article className="group flex h-full flex-col gap-4 border border-ivory/5 bg-olive-deep p-8 card-lift card-lift-dark hover:bg-[#313a24]">
                  <h3 className="text-2xl text-ivory transition-colors duration-500 group-hover:text-champagne-light">
                    <T>{zone.title}</T>
                  </h3>
                  <p className="flex-1 text-base leading-relaxed">
                    <T>{zone.text}</T>
                  </p>
                  <p className="text-sm text-champagne">
                    <strong className="font-semibold">
                      <T>Best for:</T>
                    </strong>{" "}
                    <T>{zone.bestFor}</T>
                  </p>
                  <Link
                    href={zone.href}
                    className="inline-flex items-center gap-2 text-[0.95rem] font-semibold text-champagne hover:text-champagne-light"
                  >
                    <T>Learn more</T>{" "}
                    <ArrowRight className="size-4 transition-transform duration-500 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 rtl:-scale-x-100 rtl:group-hover:-translate-x-1 rtl:motion-reduce:group-hover:translate-x-0" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-24 sm:py-24">
        <div className="container-luxe">
          <SectionHeading eyebrow="In numbers" title="Trusted by founders from around the world" />
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-8">
            {home.stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 100} className="flex flex-col-reverse border-s border-olive-deep/15 ps-6">
                <dt className="mt-2 text-[0.95rem] font-medium text-ink-soft/85">
                  <T>{stat.label}</T>
                </dt>
                <dd className="text-4xl leading-none font-bold tracking-tight text-olive-night sm:text-5xl">
                  <Counter value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Why Manifest */}
      <section className="bg-ivory py-24 sm:py-28">
        <div className="container-luxe grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={home.whyEyebrow} title={home.whyTitle} />
            <Reveal delay={150} className="relative mt-10 aspect-[4/3] overflow-hidden">
              <Image
                src="/images/home-handshake.jpg"
                alt="Business partners greeting one another with a handshake in Dubai"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </Reveal>
          </div>
          <ol className="self-center lg:col-span-7">
            {home.whyItems.map((item, i) => (
              <Reveal
                as="li"
                key={item.title}
                delay={i * 80}
                className="border-b border-olive-deep/15 py-6 first:pt-0"
              >
                {/* The nudge lives on an inner wrapper so it never fights Reveal's own transform. */}
                <div className="group relative flex gap-6 transition-transform duration-500 ease-out hover:translate-x-2 motion-reduce:transition-none motion-reduce:hover:translate-x-0 rtl:hover:-translate-x-2 rtl:motion-reduce:hover:translate-x-0">
                  <span
                    aria-hidden
                    className="absolute -start-4 inset-y-0 w-0.5 origin-top scale-y-0 bg-champagne transition-transform duration-500 ease-out group-hover:scale-y-100 motion-reduce:transition-none"
                  />
                  <span className="min-w-8 text-[0.95rem] font-bold text-champagne-deep transition-colors duration-500 group-hover:text-olive">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-xl text-olive-night transition-colors duration-500 group-hover:text-olive-rich">
                      <T>{item.title}</T>
                    </h3>
                    <p className="mt-1.5 text-base leading-relaxed text-ink-soft/85">
                      <T>{item.text}</T>
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-olive-wash py-24 sm:py-28">
        <div className="container-luxe">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow={home.testimonialsEyebrow} title={home.testimonialsTitle} />
            <Reveal delay={100}>
              <a
                href={home.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-olive-deep underline decoration-champagne decoration-2 underline-offset-4 transition-colors hover:text-olive"
              >
                <T>Read all reviews on Google</T> <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
              </a>
            </Reveal>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {home.testimonials.map((t, i) => (
              <Reveal as="li" key={i} delay={i * 100}>
                {/* The lift lives on an inner wrapper so it never fights Reveal's own transform. */}
                <div className="group flex h-full flex-col border border-transparent bg-white p-7 shadow-[0_1px_2px_rgba(42,50,31,0.06),0_12px_32px_-16px_rgba(42,50,31,0.18)] card-lift sm:p-8">
                  <div
                    className="flex gap-0.5 text-champagne-deep transition-colors duration-500 group-hover:text-champagne"
                    role="img"
                    aria-label={`${t.rating} out of 5 stars`}
                  >
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star key={s} className="size-4 fill-current" aria-hidden />
                    ))}
                  </div>
                  <blockquote className="mt-5 flex-1 text-[1.05rem] leading-relaxed font-medium text-olive-night">
                    <span className="rounded-sm bg-champagne-light/50 px-1.5 py-0.5 transition-colors duration-500 [box-decoration-break:clone] group-hover:bg-champagne-light/80">
                      <T>{t.quote}</T>
                    </span>
                  </blockquote>
                  <div className="mt-6 border-t border-olive-deep/10 pt-4">
                    <p className="text-sm font-bold text-olive-night">{t.name}</p>
                    <p className="mt-0.5 text-sm text-ink-soft/80">
                      <T>{t.detail}</T>
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Authorities */}
      <section className="border-y border-olive-deep/10 bg-white py-20">
        <div className="container-luxe text-center">
          <Reveal>
            <p className="eyebrow justify-center">
              <T>We work with</T>
            </p>
            <h2 className="mt-4 text-3xl text-olive-night">
              <T>UAE government authorities</T>
            </h2>
            <p className="mt-3 text-base text-ink-soft/85">
              <T>We prepare and submit your applications through the official channels.</T>
            </p>
          </Reveal>
          <ul className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-6">
            {authorities.map((a, i) => (
              <Reveal as="li" key={a.name} delay={i * 90} className="group flex flex-col items-center gap-4">
                <span className="flex h-24 w-full items-center justify-center border border-olive-deep/10 bg-white px-5 py-4 shadow-[0_1px_2px_rgba(42,50,31,0.04)] card-lift card-lift-g sm:h-28">
                  <Image
                    src={a.src}
                    alt=""
                    width={a.width}
                    height={a.height}
                    className="h-auto max-h-11 w-auto max-w-[7.5rem] object-contain opacity-70 grayscale transition-[scale,opacity,filter] duration-500 ease-out group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0 motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:max-h-12"
                  />
                </span>
                <span className="text-sm font-semibold text-olive-night transition-colors duration-300 group-hover:text-olive">
                  <T>{a.name}</T>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Latest insights */}
      <LatestInsights />

      {/* FAQ */}
      <section className="bg-ivory py-24 sm:py-28">
        <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">
              <T>{home.faqEyebrow}</T>
            </p>
            <h2 className="mt-5 text-[2rem] leading-[1.12] text-olive-night sm:text-4xl lg:text-[2.75rem]">
              <T>{home.faqTitle}</T>
            </h2>
            <Link href="/faqs/" className="btn btn-ghost-dark mt-8">
              <T>See all FAQs</T>
            </Link>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-7">
            <Accordion name="home-faq" items={faqs} />
          </Reveal>
        </div>
      </section>

      {/* Office + form */}
      <section id="form" className="scroll-mt-20 bg-olive-night py-24 text-ivory/85 sm:py-28">
        <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow eyebrow-light">
              <T>{home.consultEyebrow}</T>
            </p>
            <h2 className="mt-5 text-[2rem] leading-[1.12] text-ivory sm:text-4xl lg:text-[2.75rem]">
              <T>{home.consultTitle}</T>
            </h2>
            <p className="mt-5 text-lg leading-relaxed">
              <T>{home.consultIntro}</T>
            </p>
            <div className="mt-12 flex flex-col gap-4 text-base">
              <h3 className="text-xl text-ivory">
                <T>{home.visitTitle}</T>
              </h3>
              <address className="leading-relaxed not-italic">
                {site.addressLines.map((line, i) => (
                  <span key={line}>
                    {i > 0 && <br />}
                    <T>{line}</T>
                  </span>
                ))}
              </address>
              <p>
                <a href={site.phoneHref} className="hover:text-champagne">
                  <bdi dir="ltr">{site.phoneDisplay}</bdi>
                </a>{" "}
                ·{" "}
                <a href={`mailto:${site.email}`} className="hover:text-champagne">
                  <bdi dir="ltr">{site.email}</bdi>
                </a>
              </p>
              <div className="relative mt-2 h-56 overflow-hidden bg-olive-deep">
                <iframe
                  title={home.mapTitle}
                  src={site.mapEmbed}
                  className="absolute inset-0 size-full border-0 grayscale-[60%] sepia-[15%]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={150} className="self-start lg:col-span-7">
            <div className="bg-ivory p-8 text-ink-soft sm:p-10">
              <ConsultationForm variant="plan" interests={site.consultationInterests} />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
