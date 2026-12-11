import type { Metadata } from "next";
import Image from "@/components/CmsImage";
import { User } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { Rich, T } from "@/components/T";
import { getCms } from "@/lib/cms/get";

export async function generateMetadata(): Promise<Metadata> {
  const { about } = (await getCms()).pages;
  return {
    title: { absolute: about.metaTitle },
    description: about.metaDescription,
    alternates: { canonical: "/about-manifest-business-setup-experts/" },
  };
}

export default async function AboutPage() {
  const { about } = (await getCms()).pages;

  return (
    <>
      <PageHero
        eyebrow={about.heroEyebrow}
        title={about.heroTitle}
        intro={about.heroIntro}
        image={about.heroImage}
        imageAlt={about.heroImageAlt}
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <section className="bg-ivory py-20 sm:py-28">
        <div className="container-luxe grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow">
              <T>{about.storyEyebrow}</T>
            </p>
            <h2 className="mt-5 text-3xl leading-[1.12] text-olive-deep sm:text-4xl lg:text-[2.5rem]">
              <T>{about.storyTitle}</T>
            </h2>
            <p className="mt-6 text-[1.05rem] leading-[1.7] text-ink-soft">
              <T>{about.storyP1}</T>
            </p>
            <p className="mt-4 text-[1.05rem] leading-[1.7] text-ink-soft">
              <T>{about.storyP2}</T>
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={about.storyImage}
                alt={about.storyImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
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
