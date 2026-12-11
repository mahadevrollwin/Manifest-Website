import { isCmsAuthenticated } from "@/lib/cms/auth";
import { loadCmsDocument, saveCmsDocument, uploadCmsAsset } from "@/lib/cms/store";

export const maxDuration = 60;

export async function POST(request: Request) {
  if (!(await isCmsAuthenticated())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return Response.json({ error: "Missing file" }, { status: 400 });
  }
  // Vercel rejects request bodies over 4.5 MB before they reach this handler.
  if (file.size > 4_000_000) {
    return Response.json({ error: "File too large (max 4 MB). Resize or compress it first." }, { status: 413 });
  }
  const uploaded = await uploadCmsAsset(file);
  const doc = await loadCmsDocument();
  doc.mediaLibrary = [
    { url: uploaded.url, name: uploaded.name, uploadedAt: new Date().toISOString() },
    ...doc.mediaLibrary,
  ].slice(0, 200);
  await saveCmsDocument(doc);
  return Response.json({ ok: true, ...uploaded });
}
