import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ConsultationForm } from "@/components/ConsultationForm";
import { WhatsappIcon } from "@/components/SocialIcons";
import { T } from "@/components/T";
import { getCms } from "@/lib/cms/get";
import { cmsWhatsappLink } from "@/lib/cms/links";

export async function generateMetadata(): Promise<Metadata> {
  const { contact } = (await getCms()).pages;
  return {
    title: { absolute: contact.metaTitle },
    description: contact.metaDescription,
    alternates: { canonical: "/contact-us/" },
  };
}

export default async function ContactPage() {
  const cms = await getCms();
  const contact = cms.pages.contact;
  const site = cms.site;

  return (
    <>
      <PageHero
        eyebrow={contact.heroEyebrow}
        title={contact.heroTitle}
        intro={contact.heroIntro}
        image={contact.heroImage}
        imageAlt={contact.heroImageAlt}
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="bg-ivory py-20 sm:py-24">
        <div className="container-luxe grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="border border-olive-deep/10 bg-white p-7 sm:p-10 lg:col-span-7">
            <h2 className="text-2xl text-olive-deep sm:text-[1.75rem]"><T>{contact.formTitle}</T></h2>
            <div className="mt-8">
              <ConsultationForm variant="plan" interests={contact.interests} />
            </div>
          </Reveal>

          <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">
            <Reveal delay={100} className="flex flex-col gap-5 border border-transparent bg-olive-night p-7 text-ivory card-lift card-lift-dark sm:p-8">
              <h2 className="text-xl sm:text-[1.4rem]"><T>{contact.reachTitle}</T></h2>
              <a
                href={cmsWhatsappLink(site, site.whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-champagne"
              >
                <WhatsappIcon className="size-4" /> <T>Chat on WhatsApp</T>
              </a>
              <p>
                <span className="block text-sm text-ivory/60"><T>Phone</T></span>
                <a href={site.phoneHref} className="font-semibold hover:text-champagne">
                  <bdi dir="ltr">{site.phoneDisplay}</bdi>
                </a>
              </p>
              <p>
                <span className="block text-sm text-ivory/60"><T>Email</T></span>
                <a href={`mailto:${site.email}`} className="font-semibold break-all hover:text-champagne">
                  <bdi dir="ltr">{site.email}</bdi>
                </a>
              </p>
            </Reveal>

            <Reveal delay={180} className="border border-olive-deep/10 bg-white p-7 card-lift sm:p-8">
              <h2 className="text-xl text-olive-deep sm:text-[1.4rem]"><T>Visit our office</T></h2>
              <address className="mt-4 text-[0.98rem] leading-relaxed text-ink-soft not-italic">
                {site.addressLines.map((line, i) => (
                  <span key={line}>
                    {i > 0 && <br />}
                    <T>{line}</T>
                  </span>
                ))}
              </address>
              <div className="relative mt-5 h-52 overflow-hidden bg-olive-mist">
                <iframe
                  title="Manifest Business Services office location — Fahidi Heights, Dubai"
                  src={site.mapEmbed}
                  className="absolute inset-0 size-full border-0 grayscale-[60%] sepia-[15%]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block font-semibold text-olive underline decoration-champagne underline-offset-4 hover:text-olive-deep"
              >
                <T>Get directions →</T>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-olive-wash py-20 sm:py-24">
        <div className="container-luxe">
          <Reveal>
            <h2 className="text-3xl text-olive-deep sm:text-4xl"><T>{contact.stepsTitle}</T></h2>
          </Reveal>
          <ol className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-3">
            {contact.steps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 90}>
                <div className="-mx-3 h-full border-t-2 border-olive-deep px-3 pt-5 pb-6 card-lift hover:bg-white">
                  <span className="text-3xl font-bold text-champagne">{s.n}</span>
                  <h3 className="mt-3 text-xl text-olive-deep"><T>{s.t}</T></h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft/85"><T>{s.d}</T></p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
