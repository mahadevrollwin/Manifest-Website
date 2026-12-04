import { cmsServiceMetadata, CmsServicePageView } from "@/lib/cms/service-page";

export async function generateMetadata() {
  return cmsServiceMetadata("pro-services");
}

export default async function ProServicesPage() {
  return <CmsServicePageView id="pro-services" />;
}
