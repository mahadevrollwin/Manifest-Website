import { cmsServiceMetadata, CmsServicePageView } from "@/lib/cms/service-page";

export async function generateMetadata() {
  return cmsServiceMetadata("visa-services");
}

export default async function VisaServicesPage() {
  return <CmsServicePageView id="visa-services" />;
}
