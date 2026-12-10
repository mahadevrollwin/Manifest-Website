"use client";

import { Logo } from "./Logo";
import { LocaleLink } from "./LocaleLink";
import { buildSocialLinks } from "./socialLinks";
import { LangScope, T } from "./T";
import { useCmsSite } from "./cms/SiteProvider";

export function Footer() {
  const site = useCmsSite();
  const socialLinks = buildSocialLinks(site.social);
  const legalLinks = site.footerLegalLinks ?? [];

  return (
    <footer className="relative overflow-hidden bg-olive-night text-ivory">
      <LangScope className="container-luxe relative">
        <div className="grid gap-12 pt-20 pb-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:pt-24">
          <div className="lg:col-span-4">
            <Logo className="h-12" />
            <p className="mt-6 max-w-xs text-[0.95rem] leading-relaxed text-ivory/75">
              <T>{site.footerBlurb}</T>
            </p>
          </div>

          <FooterColumn title="Quick links" links={site.footerQuickLinks} className="lg:col-span-2" />
          <FooterColumn title="Our services" links={site.footerServiceLinks} className="lg:col-span-3" />

          <div className="lg:col-span-3">
            <h3 className="font-sans text-sm font-semibold text-ivory">
              <T>Contact</T>
            </h3>
            <ul className="mt-5 space-y-3 text-[0.95rem] text-ivory/75">
              <li>
                <a href={site.phoneHref} className="hover:text-champagne">
                  <bdi dir="ltr">{site.phoneDisplay}</bdi>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-champagne">
                  <bdi dir="ltr">{site.email}</bdi>
                </a>
              </li>
              <li>
                <address className="leading-relaxed not-italic">
                  {site.addressLines.map((line, i) => (
                    <span key={line}>
                      {i > 0 && <br />}
                      <T>{line}</T>
                    </span>
                  ))}
                </address>
              </li>
            </ul>
          </div>
        </div>

        {legalLinks.length > 0 && (
          <nav aria-label="Legal and information" className="border-t border-ivory/15 py-6">
            {/* Phones: tidy 2- or 3-column grid with dividers between columns. md+: one centered row with dividers. */}
            <ul className="mx-auto grid max-w-md grid-cols-2 gap-y-3 text-[0.9rem] min-[480px]:max-w-xl min-[480px]:grid-cols-3 md:flex md:max-w-none md:flex-wrap md:items-center md:justify-center md:gap-y-2">
              {legalLinks.map((link, i) => (
                <li
                  key={`${link.href}-${i}`}
                  className="flex items-center justify-center border-ivory/20 px-2 text-center max-[480px]:even:border-s min-[480px]:max-md:[&:not(:nth-child(3n+1))]:border-s md:border-0 md:px-0"
                >
                  {i > 0 && <span aria-hidden className="mx-5 hidden h-4 w-px bg-ivory/30 md:block" />}
                  <LocaleLink href={link.href} className="text-ivory/75 transition-colors hover:text-champagne">
                    <T>{link.label}</T>
                  </LocaleLink>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="flex flex-col gap-3 border-t border-ivory/15 py-8 text-[0.8rem] text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 <bdi>{site.name}</bdi>. <T>All rights reserved.</T>
          </p>
          <ul className="flex items-center gap-3" aria-label="Social media">
            {socialLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Manifest on ${label}`}
                  title={label}
                  className="flex size-9 items-center justify-center rounded-full border border-ivory/20 text-ivory/70 transition-[translate,color,border-color,background-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-champagne hover:bg-champagne/10 hover:text-champagne focus-visible:border-champagne focus-visible:text-champagne motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <Icon className="size-[1.05rem]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </LangScope>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  className = "",
}: {
  title: string;
  links: { label: string; href: string }[];
  className?: string;
}) {
  return (
    <div className={className}>
      <h3 className="font-sans text-sm font-semibold text-ivory">
        <T>{title}</T>
      </h3>
      <ul className="mt-5 space-y-3 text-[0.95rem] text-ivory/75">
        {links.map((link) => (
          <li key={link.label}>
            <LocaleLink href={link.href} className="hover:text-champagne">
              <T>{link.label}</T>
            </LocaleLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
