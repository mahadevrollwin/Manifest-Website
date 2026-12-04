import { cmsServiceMetadata, CmsServicePageView } from "@/lib/cms/service-page";

export async function generateMetadata() {
  return cmsServiceMetadata("attestation");
}

export default async function AttestationPage() {
  return <CmsServicePageView id="attestation" />;
}
