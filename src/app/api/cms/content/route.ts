import { connection } from "next/server";
import { revalidatePath, revalidateTag, updateTag } from "next/cache";
import { isCmsAuthenticated } from "@/lib/cms/auth";
import { getAtPath, setAtPath } from "@/lib/cms/get";
import { cmsStorageCanWrite, cmsStorageMode, loadCmsDocument, saveCmsDocument } from "@/lib/cms/store";
import type { CmsDocument } from "@/lib/cms/types";

export const maxDuration = 30;

/**
 * Vercel refuses non-streamed function responses over 4.5 MB; a long blog section can be bigger.
 * Streaming the JSON in chunks avoids that limit.
 */
function streamJson(payload: unknown) {
  const text = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(text);
  const CHUNK = 256 * 1024;
  let offset = 0;
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (offset >= bytes.length) {
        controller.close();
        return;
      }
      controller.enqueue(bytes.subarray(offset, offset + CHUNK));
      offset += CHUNK;
    },
  });
  return new Response(body, {
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export async function GET(request: Request) {
  await connection();
  if (!(await isCmsAuthenticated())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const url = new URL(request.url);
  const path = url.searchParams.get("path");
  // Always read the persisted store directly in the admin (not the public cache).
  const doc = await loadCmsDocument();
  if (path) {
    return streamJson({ path, value: getAtPath(doc, path), updatedAt: doc.updatedAt, storage: cmsStorageMode() });
  }
  return streamJson({ document: doc, storage: cmsStorageMode() });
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

  if (process.env.VERCEL && !cmsStorageCanWrite()) {
    return Response.json(
      {
        error:
          "Publishing needs CMS_SECRET (sealed GitHub writes) or BLOB_READ_WRITE_TOKEN / CMS_GITHUB_TOKEN. Redeploy after setting env, then publish again.",
        storage: cmsStorageMode(),
      },
      { status: 503 },
    );
  }

  try {
    const saved = await saveCmsDocument(next);
    // Expire the cached CMS document and the prerendered pages built from it.
    try {
      updateTag("cms");
    } catch {
      revalidateTag("cms", { expire: 0 });
    }
    revalidatePath("/", "layout");
    revalidatePath("/");
    return Response.json({ ok: true, updatedAt: saved.updatedAt, storage: cmsStorageMode() });
  } catch (error) {
    return Response.json(
      {
        error: error instanceof Error ? error.message : "Save failed",
        storage: cmsStorageMode(),
      },
      { status: 500 },
    );
  }
}
