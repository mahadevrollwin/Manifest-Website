import { clearCmsSession } from "@/lib/cms/auth";

export async function POST() {
  await clearCmsSession();
  return Response.json({ ok: true });
}
