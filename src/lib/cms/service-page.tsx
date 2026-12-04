import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ServicePage, type ServicePageData } from "@/components/ServicePage";
import { getCms, getCmsServicePage } from "./get";

export async function cmsServiceMetadata(id: string): Promise<Metadata> {
  const page = await getCmsServicePage(id);
  if (!page) return {};
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription || undefined,
    alternates: { canonical: page.path },
  };
}

export async function CmsServicePageView({
  id,
  media,
}: {
  id: string;
  media?: ReactNode;
}) {
  const page = await getCmsServicePage(id);
  if (!page) notFound();
  const { metaTitle: _t, metaDescription: _d, id: _id, path: _p, ...data } = page;
  const view: ServicePageData = { ...data, media };
  return <ServicePage page={view} />;
}

export async function getFreeZoneMediaData() {
  const cms = await getCms();
  return cms.freeZoneExtras;
}
