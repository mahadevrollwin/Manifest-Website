import { connection } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { loadPostSchedule } from "@/lib/cms/store";

export const maxDuration = 60;

/** Keep refreshing for a few runs after a post is due, in case one run is late or fails. */
const WINDOW_MS = 4 * 60_000;

/**
 * Called every minute by Vercel Cron (vercel.json). When a scheduled blog post has just become due,
 * expires the public cache so the post appears on the blog, the homepage and the sitemap.
 * It only refreshes pages and never changes content, so it is safe to call without a secret;
 * set CRON_SECRET in Vercel to restrict it to the cron job.
 */
export async function GET(request: Request) {
  await connection();
  const secret = process.env.CRON_SECRET?.trim();
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const now = Date.now();
  const due = (await loadPostSchedule()).filter((t) => t <= now && t > now - WINDOW_MS).length;
  if (due > 0) {
    revalidateTag("cms", { expire: 0 });
    revalidatePath("/", "layout");
  }
  return Response.json({ ok: true, due }, { headers: { "Cache-Control": "no-store" } });
}
