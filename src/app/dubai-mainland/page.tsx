import { cmsServiceMetadata, CmsServicePageView } from "@/lib/cms/service-page";

export async function generateMetadata() {
  return cmsServiceMetadata("mainland");
}

export default async function MainlandPage() {
  return <CmsServicePageView id="mainland" />;
}
