import { connection } from "next/server";
import { cmsStorageCanWrite, cmsStorageIsDurable, cmsStorageMode, loadCmsDocument } from "@/lib/cms/store";

/** Public, non-sensitive health check for CMS storage (no secrets). */
export async function GET() {
  await connection();
  const doc = await loadCmsDocument();
  return Response.json(
    {
      storage: cmsStorageMode(),
      durable: cmsStorageIsDurable(),
      canPublish: cmsStorageCanWrite(),
      hasPublishedContent: doc.updatedAt !== new Date(0).toISOString() && Boolean(doc.site && doc.pages),
      updatedAt: doc.updatedAt,
      deployment: process.env.VERCEL_ENV ?? "local",
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
