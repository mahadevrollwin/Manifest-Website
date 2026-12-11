import Image from "@/components/CmsImage";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { WhatsappIcon } from "./SocialIcons";
import { T } from "./T";
import { getCmsSite } from "@/lib/cms/get";
import { cmsWhatsappLink } from "@/lib/cms/links";

type CtaBandProps = {
  title: ReactNode;
  text?: ReactNode;
  primaryLabel?: string;
  primaryHref?: string;
  whatsappMessage?: string;
  image?: string;
};

export async function CtaBand({
  title,
  text = "Tell us what you plan to do. An adviser will reply within one working day with the options and costs that fit.",
  primaryLabel = "Get my free setup plan",
  primaryHref = "/contact-us/",
  whatsappMessage,
  image = "/images/dubai-skyline-night.jpg",
}: CtaBandProps) {
  const site = await getCmsSite();
  const wa = whatsappMessage ?? site.whatsappMessages.general;
  return (
    <section className="grain relative isolate overflow-hidden bg-olive-deep py-20 text-ivory sm:py-24">
      <Image src={image} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-olive-deep via-olive-deep/90 to-olive-deep/60 rtl:bg-gradient-to-l" />
      <div className="container-luxe flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl leading-[1.12] sm:text-4xl lg:text-[2.6rem]"><T>{title}</T></h2>
          <p className="mt-5 text-base leading-relaxed text-ivory/75 sm:text-lg"><T>{text}</T></p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Link href={primaryHref} className="btn btn-champagne">
            <T>{primaryLabel}</T> <ArrowRight className="size-4 rtl:-scale-x-100" />
          </Link>
          <a href={cmsWhatsappLink(site, wa)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
            <WhatsappIcon className="size-4" /> <T>Chat on WhatsApp</T>
          </a>
        </div>
      </div>
    </section>
  );
}
