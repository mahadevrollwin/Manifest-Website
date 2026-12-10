import type { Metadata } from "next";
import { LegalPage, legalPageMetadata } from "@/components/LegalPage";
import { getCms } from "@/lib/cms/get";

export async function generateMetadata(): Promise<Metadata> {
  return legalPageMetadata((await getCms()).pages.copyright, "/copyright/");
}

export default async function CopyrightPage() {
  const page = (await getCms()).pages.copyright;
  return <LegalPage page={page} crumb="Copyright" />;
}
