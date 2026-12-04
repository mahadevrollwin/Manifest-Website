import { createCmsSession, cmsPasswordConfigured, verifyCmsPassword } from "@/lib/cms/auth";

export const maxDuration = 30;

export async function POST(request: Request) {
  if (!cmsPasswordConfigured()) {
    return Response.json(
      { error: "Set CMS_PASSWORD (and ideally CMS_SECRET) in the environment before using the admin." },
      { status: 503 },
    );
  }
  let body: { password?: string };
  try {
    body = (await request.json()) as { password?: string };
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
  if (!verifyCmsPassword(String(body.password ?? ""))) {
    return Response.json({ error: "Incorrect password" }, { status: 401 });
  }
  await createCmsSession();
  return Response.json({ ok: true });
}
