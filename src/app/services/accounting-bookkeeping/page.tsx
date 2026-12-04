import { cmsServiceMetadata, CmsServicePageView } from "@/lib/cms/service-page";

export async function generateMetadata() {
  return cmsServiceMetadata("accounting");
}

export default async function AccountingPage() {
  return <CmsServicePageView id="accounting" />;
}
