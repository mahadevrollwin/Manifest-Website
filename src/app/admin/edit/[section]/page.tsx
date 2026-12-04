import { notFound, redirect } from "next/navigation";
import { isCmsAuthenticated } from "@/lib/cms/auth";
import { cmsAdminSections } from "@/lib/cms/sections";
import { JsonSectionEditor } from "@/components/cms/JsonSectionEditor";

export default async function AdminEditSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  if (!(await isCmsAuthenticated())) redirect("/admin/login/");
  const { section } = await params;
  const meta = cmsAdminSections.find((s) => s.id === section);
  if (!meta) notFound();

  return <JsonSectionEditor sectionPath={meta.path} sectionLabel={meta.label} />;
}
