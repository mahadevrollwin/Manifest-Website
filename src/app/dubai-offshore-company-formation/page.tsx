import { cmsServiceMetadata, CmsServicePageView } from "@/lib/cms/service-page";

export async function generateMetadata() {
  return cmsServiceMetadata("offshore");
}

export default async function OffshorePage() {
  return <CmsServicePageView id="offshore" />;
}
