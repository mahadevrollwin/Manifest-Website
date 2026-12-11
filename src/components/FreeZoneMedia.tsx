import Image from "@/components/CmsImage";
import { AuthoritiesStrip } from "./AuthoritiesStrip";
import { Reveal } from "./Reveal";
import { T } from "./T";
import type { CmsDocument } from "@/lib/cms/types";

export function FreeZoneMedia({ extras }: { extras: CmsDocument["freeZoneExtras"] }) {
  return (
    <>
      <section className="bg-white py-20 sm:py-24">
        <div className="container-luxe">
          <Reveal className="max-w-3xl">
            <h2 className="text-3xl text-olive-deep sm:text-4xl">
              <T>{extras.structuresTitle}</T>
            </h2>
          </Reveal>
          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {extras.structures.map((item, i) => (
              <Reveal as="li" key={item.short} delay={i * 80} className="overflow-hidden border border-olive-deep/10">
                <div className="relative aspect-[4/3]">
                  <Image src={item.image} alt={item.title} fill sizes="(max-width:640px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="bg-ivory p-5">
                  <p className="text-xs font-semibold tracking-[0.18em] text-champagne-deep uppercase">{item.short}</p>
                  <h3 className="mt-2 text-lg text-olive-deep">
                    <T>{item.title}</T>
                  </h3>
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-16 max-w-3xl">
            <h2 className="text-2xl text-olive-deep sm:text-3xl">
              <T>{extras.freeZonesTitle}</T>
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {extras.freeZones.map((z) => (
                <li key={z.short} className="flex items-baseline gap-3 border-b border-olive-deep/10 py-2 text-sm">
                  <span className="w-16 shrink-0 font-semibold text-champagne-deep">{z.short}</span>
                  <span className="text-ink-soft">
                    <T>{z.name}</T>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
      <AuthoritiesStrip />
    </>
  );
}
