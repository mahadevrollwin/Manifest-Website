import type { Metadata } from "next";
import { LegalPage, legalPageMetadata } from "@/components/LegalPage";
import { getCms } from "@/lib/cms/get";

export async function generateMetadata(): Promise<Metadata> {
  return legalPageMetadata((await getCms()).pages.disclaimer, "/disclaimer/");
}

export default async function DisclaimerPage() {
  const page = (await getCms()).pages.disclaimer;
  return <LegalPage page={page} crumb="Disclaimer" />;
}
