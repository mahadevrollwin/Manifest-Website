import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { T } from "@/components/T";
import { getCms } from "@/lib/cms/get";

export async function generateMetadata(): Promise<Metadata> {
  const page = (await getCms()).pages.servicesIndex;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: "/services/" },
  };
}

function ServiceCards({ items, cols }: { items: { t: string; href: string; d: string }[]; cols: string }) {
  return (
    <div className={`mt-8 grid gap-5 sm:grid-cols-2 ${cols}`}>
      {items.map((s, i) => (
        <Reveal key={s.href} delay={(i % 3) * 90} className="flex">
          <Link href={s.href} className="card-luxe card-lift group flex w-full flex-col gap-3 p-7">
            <h3 className="text-xl leading-snug text-olive-deep">
              <T>{s.t}</T>
            </h3>
            <p className="flex-1 text-[0.95rem] leading-relaxed text-ink-soft/85">
              <T>{s.d}</T>
            </p>
            <span className="text-[0.95rem] font-semibold text-champagne-deep transition-colors group-hover:text-olive-deep">
              <T>Learn more</T>{" "}
              <span aria-hidden className="inline-block rtl:-scale-x-100">
                →
              </span>
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export default async function ServicesPage() {
  const page = (await getCms()).pages.servicesIndex;
  const sections = page.sections ?? {};

  return (
    <>
      <PageHero
        eyebrow={page.heroEyebrow}
        title={page.heroTitle}
        intro={page.heroIntro}
        image={page.heroImage}
        imageAlt={page.heroImageAlt}
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="bg-ivory py-20 sm:py-24">
        <div className="container-luxe">
          <Reveal>
            <h2 className="text-3xl text-olive-deep sm:text-[2rem]">
              <T>{sections.setupTitle ?? "Set up your company"}</T>
            </h2>
            <p className="mt-2 text-[1.05rem] text-ink-soft/85">
              <T>{sections.setupIntro ?? ""}</T>
            </p>
          </Reveal>
          <ServiceCards items={sections.setup ?? []} cols="lg:grid-cols-4" />

          <Reveal className="mt-20">
            <h2 className="text-3xl text-olive-deep sm:text-[2rem]">
              <T>{sections.runTitle ?? "Run and grow"}</T>
            </h2>
            <p className="mt-2 text-[1.05rem] text-ink-soft/85">
              <T>{sections.runIntro ?? ""}</T>
            </p>
          </Reveal>
          <ServiceCards items={sections.run ?? []} cols="lg:grid-cols-3" />
        </div>
      </section>

      <section className="bg-olive-wash py-20 sm:py-24">
        <div className="container-luxe">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">
              <T>{sections.stepsEyebrow ?? "How it works"}</T>
            </p>
            <h2 className="mt-5 text-3xl leading-[1.15] text-olive-deep sm:text-4xl">
              <T>{sections.stepsTitle ?? ""}</T>
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {(sections.steps ?? []).map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 90}>
                <div className="-mx-3 h-full border-t-2 border-olive-deep px-3 pt-6 pb-7 card-lift hover:bg-white">
                  <span className="text-4xl font-bold text-champagne">{s.n}</span>
                  <h3 className="mt-3 text-xl leading-snug text-olive-deep">
                    <T>{s.t}</T>
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft/85">
                    <T>{s.d}</T>
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand title={page.ctaTitle} image={page.ctaImage} />
    </>
  );
}
