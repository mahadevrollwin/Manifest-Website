import { FreeZoneMedia } from "@/components/FreeZoneMedia";
import { cmsServiceMetadata, CmsServicePageView, getFreeZoneMediaData } from "@/lib/cms/service-page";

export async function generateMetadata() {
  return cmsServiceMetadata("free-zone");
}

export default async function FreeZonePage() {
  const extras = await getFreeZoneMediaData();
  return <CmsServicePageView id="free-zone" media={<FreeZoneMedia extras={extras} />} />;
}
