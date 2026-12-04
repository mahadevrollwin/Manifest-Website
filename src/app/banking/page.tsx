import { cmsServiceMetadata, CmsServicePageView } from "@/lib/cms/service-page";

export async function generateMetadata() {
  return cmsServiceMetadata("banking");
}

export default async function BankingPage() {
  return <CmsServicePageView id="banking" />;
}
