import type { Metadata } from "next";
import { LegalPage, legalPageMetadata } from "@/components/LegalPage";
import { getCms } from "@/lib/cms/get";

export async function generateMetadata(): Promise<Metadata> {
  return legalPageMetadata((await getCms()).pages.terms, "/terms-and-conditions/");
}

export default async function TermsPage() {
  const page = (await getCms()).pages.terms;
  return <LegalPage page={page} crumb="Terms & Conditions" />;
}
