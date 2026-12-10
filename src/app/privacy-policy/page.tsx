import type { Metadata } from "next";
import { LegalPage, legalPageMetadata } from "@/components/LegalPage";
import { getCms } from "@/lib/cms/get";

export async function generateMetadata(): Promise<Metadata> {
  return legalPageMetadata((await getCms()).pages.privacyPolicy, "/privacy-policy/");
}

export default async function PrivacyPolicyPage() {
  const page = (await getCms()).pages.privacyPolicy;
  return <LegalPage page={page} crumb="Privacy Policy" />;
}
