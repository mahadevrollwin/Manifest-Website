import { cmsServiceMetadata, CmsServicePageView } from "@/lib/cms/service-page";

export async function generateMetadata() {
  return cmsServiceMetadata("company-formation");
}

export default async function CompanyFormationPage() {
  return <CmsServicePageView id="company-formation" />;
}
