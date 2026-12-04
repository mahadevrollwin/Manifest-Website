import { connection } from "next/server";
import { revalidateTag } from "next/cache";
import { isCmsAuthenticated } from "@/lib/cms/auth";
import { getAtPath, setAtPath } from "@/lib/cms/get";
import { cmsStorageMode, loadCmsDocument, saveCmsDocument } from "@/lib/cms/store";
import type { CmsDocument } from "@/lib/cms/types";

export const maxDuration = 30;

export async function GET(request: Request) {
  await connection();
  if (!(await isCmsAuthenticated())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const url = new URL(request.url);
  const path = url.searchParams.get("path");
  // Always read the persisted store directly in the admin (not the public cache).
  const doc = await loadCmsDocument();
  if (path) {
    return Response.json(
      { path, value: getAtPath(doc, path), updatedAt: doc.updatedAt, storage: cmsStorageMode() },
      { headers: { "Cache-Control": "no-store" } },
    );
  }
  return Response.json(
    { document: doc, storage: cmsStorageMode() },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function PUT(request: Request) {
  await connection();
  if (!(await isCmsAuthenticated())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  let body: { document?: CmsDocument; path?: string; value?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  let next: CmsDocument;
  if (body.document) {
    next = body.document;
  } else if (body.path) {
    const current = await loadCmsDocument();
    next = setAtPath(current, body.path, body.value);
  } else {
    return Response.json({ error: "Provide document or path+value" }, { status: 400 });
  }

  const saved = await saveCmsDocument(next);
  // Invalidate the public getCms() cache so the live site reflects this publish.
  revalidateTag("cms", { expire: 0 });
  return Response.json({ ok: true, updatedAt: saved.updatedAt, storage: cmsStorageMode() });
}
