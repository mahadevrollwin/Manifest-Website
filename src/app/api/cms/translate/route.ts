import { connection } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { translateToArabic } from "@/lib/ai-translate";
import { isCmsAuthenticated } from "@/lib/cms/auth";
import { arabicStatuses, translateNextPost } from "@/lib/cms/translate-posts";

export const maxDuration = 300;

const noStore = { headers: { "Cache-Control": "no-store" } };

let lastCheck: { at: number; result: { working: boolean; sample?: string; error?: string } } | null = null;

/**
 * Called every minute by Vercel Cron (vercel.json). Translates one blog post that has no up-to-date
 * Arabic version yet and refreshes the public pages. Posts are claimed and retries are spaced out, so
 * extra calls do no harm; set CRON_SECRET in Vercel to restrict it to the cron job.
 *
 * `?check=1` reports whether the translation service answers. `?status=1` (admin only) lists the
 * Arabic state of every post.
 */
export async function GET(request: Request) {
  await connection();
  const params = new URL(request.url).searchParams;
  const vercelToken = request.headers.get("x-vercel-oidc-token") || process.env.VERCEL_OIDC_TOKEN || null;

  if (params.has("status")) {
    if (!(await isCmsAuthenticated())) return Response.json({ error: "Unauthorized" }, { status: 401 });
    return Response.json({ posts: await arabicStatuses() }, noStore);
  }

  if (params.has("check")) {
    if (!lastCheck || Date.now() - lastCheck.at > 5 * 60_000) {
      lastCheck = {
        at: Date.now(),
        result: await translateToArabic(["Welcome to our Dubai business blog"], vercelToken).then(
          ([sample]) => ({ working: true, sample }),
          (error: unknown) => ({ working: false, error: error instanceof Error ? error.message : "failed" }),
        ),
      };
    }
    return Response.json(lastCheck.result, noStore);
  }

  const secret = process.env.CRON_SECRET?.trim();
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const run = await translateNextPost(vercelToken);
  if (run.translated) {
    revalidateTag("cms", { expire: 0 });
    revalidatePath("/", "layout");
  }
  return Response.json({ ok: !run.failed, translated: run.translated ?? null, failed: run.failed ?? null }, noStore);
}
