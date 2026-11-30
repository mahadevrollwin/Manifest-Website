import { connection } from "next/server";

/**
 * Receives the consultation / "Get my free setup plan" forms (homepage, contact page, blog articles) and emails
 * the lead to Manifest through Resend's HTTPS API. Runs on the server only, so the API key never reaches the browser.
 *
 * Environment variables (server-side, set in the hosting dashboard; redeploy after changing them):
 *   RESEND_API_KEY   Resend API key (re_...)
 *   RESEND_FROM      sender on a domain verified in Resend, e.g. "Manifest Website <noreply@manifestbizz.com>"
 *   RESEND_TO        recipient of every lead, e.g. info@manifestbizz.com
 *
 * A request only succeeds when Resend itself accepts the email; there is no other delivery path.
 * GET /api/contact/ reports which settings the running deployment can see (never their values).
 */

export const maxDuration = 30;

const SUBJECT = "New Website Inquiry - Manifest Bizz";
const RATE_LIMIT = 5; // submissions per window, per client
const WINDOW_MS = 10 * 60_000;
const MAX_BODY_BYTES = 20_000;

// Best-effort, per-instance rate limiting. Put a shared limiter in front for strict limits.
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return recent.length > RATE_LIMIT;
}

/** Collapses whitespace and strips control characters so a value is safe to use in a header or subject line. */
function oneLine(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f\u007f\s]+/g, " ").trim().slice(0, max);
}

function multiLine(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .trim()
    .slice(0, max);
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const EMAIL_PATTERN = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

type Enquiry = {
  name: string;
  email: string;
  phone: string;
  country: string;
  interest: string;
  message: string;
  language: string;
  page: string;
};

function parseEnquiry(body: unknown): Enquiry | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const enquiry: Enquiry = {
    name: oneLine(b.name, 120),
    email: oneLine(b.email, 254),
    phone: oneLine(b.phone, 40),
    country: oneLine(b.country, 80),
    interest: oneLine(b.interest, 160),
    message: multiLine(b.message, 3000),
    language: b.language === "ar" ? "Arabic" : "English",
    page: oneLine(b.page, 200),
  };
  if (!enquiry.name || !EMAIL_PATTERN.test(enquiry.email)) return null;
  if (enquiry.phone.replace(/\D/g, "").length < 6 || !/^[+\d\s().-]+$/.test(enquiry.phone)) return null;
  if (!enquiry.interest) return null;
  return enquiry;
}

/** Reads a server-side setting, ignoring surrounding whitespace and quotes pasted from a .env file. */
function env(name: string) {
  return process.env[name]?.trim().replace(/^(["'])(.*)\1$/, "$2").trim() ?? "";
}

function resendSettings() {
  return {
    apiKey: env("RESEND_API_KEY"),
    from: env("RESEND_FROM"),
    to: env("RESEND_TO"),
    // Overridable so the integration can be exercised against a local stand-in for Resend in tests.
    base: env("RESEND_API_URL") || "https://api.resend.com",
  };
}

/** Machine-readable failure reasons, logged and returned for diagnosis; the visitor only sees a generic message. */
type FailureReason = "not_configured" | "auth_failed" | "sender_rejected" | "connection_failed" | "send_failed";

class ResendError extends Error {
  constructor(
    message: string,
    readonly reason: FailureReason,
  ) {
    super(message);
  }
}

/** Resend's shared test sender: works without a verified domain, but only delivers to the Resend account owner. */
const TEST_SENDER = "Manifest Website <onboarding@resend.dev>";

/** One attempt to hand the email to Resend. Resolves with Resend's email id only when Resend accepted it. */
async function postToResend(
  { apiKey, base }: { apiKey: string; base: string },
  message: { from: string; to: string; replyTo: string; text: string; html: string },
): Promise<string> {
  let response: Response;
  try {
    response = await fetch(`${base}/emails`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: message.from,
        to: [message.to],
        reply_to: message.replyTo,
        subject: SUBJECT,
        text: message.text,
        html: message.html,
      }),
      signal: AbortSignal.timeout(20_000),
      cache: "no-store",
    });
  } catch (error) {
    throw new ResendError(`request failed: ${error instanceof Error ? error.message : String(error)}`, "connection_failed");
  }

  const raw = (await response.text().catch(() => "")).slice(0, 400);
  if (response.ok) {
    try {
      const id = (JSON.parse(raw) as { id?: string }).id;
      if (id) return id;
    } catch {
      // fall through: a 2xx without an id is not a confirmed send
    }
    throw new ResendError(`unexpected response: ${raw}`, "send_failed");
  }

  // 401/403 = bad key; a message about domains/testing recipients = the From domain is not verified yet.
  const unverified = /domain|verify|verified|testing emails|your own email/i.test(raw);
  const reason: FailureReason = unverified
    ? "sender_rejected"
    : response.status === 401 || response.status === 403
      ? "auth_failed"
      : "send_failed";
  throw new ResendError(`Resend ${response.status}: ${raw}`, reason);
}

/**
 * Sends the enquiry using RESEND_FROM / RESEND_TO. While the sending domain is not yet verified in Resend that is
 * rejected, so it falls back once to Resend's test sender (onboarding@resend.dev). That sender can only deliver to
 * the Resend account owner, so the optional RESEND_TEST_TO names that address (it defaults to RESEND_TO).
 */
async function sendWithResend(enquiry: Enquiry, sentAt: string): Promise<string> {
  const { apiKey, from, to, base } = resendSettings();
  const missing = [!apiKey && "RESEND_API_KEY", !from && "RESEND_FROM", !to && "RESEND_TO"].filter(Boolean);
  if (missing.length) throw new ResendError(`missing ${missing.join(", ")}`, "not_configured");

  const { text, html } = buildMessage(enquiry, sentAt);
  const replyTo = `${enquiry.name.replace(/[<>",]/g, "")} <${enquiry.email}>`;
  try {
    return await postToResend({ apiKey, base }, { from, to, replyTo, text, html });
  } catch (error) {
    if (!(error instanceof ResendError) || error.reason !== "sender_rejected") throw error;
    console.warn("[contact] Configured sender rejected by Resend; retrying with the Resend test sender:", error.message);
    return postToResend({ apiKey, base }, { from: TEST_SENDER, to: env("RESEND_TEST_TO") || to, replyTo, text, html });
  }
}

function buildMessage(e: Enquiry, sentAt: string) {
  const rows: [string, string][] = [
    ["Visitor name", e.name],
    ["Email address", e.email],
    ["Phone number", e.phone],
    ...(e.country ? ([["Country of residence", e.country]] as [string, string][]) : []),
    ["Interested in", e.interest],
    ["Project details", e.message || "—"],
    ["Submitted from", e.page || "—"],
    ["Site language", e.language],
    ["Received", sentAt],
  ];
  const text = [SUBJECT, "", ...rows.map(([k, v]) => `${k}: ${v}`), "", `Reply to this email to answer ${e.name} directly.`].join(
    "\n",
  );
  const html = `<!doctype html><html><body style="margin:0;padding:24px;background:#f8f7f2">
<div style="font-family:Arial,Helvetica,sans-serif;color:#1d2316;max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e4ead8">
<div style="background:#2a321f;padding:20px 28px"><div style="color:#c4b48a;font-size:12px;letter-spacing:2px;text-transform:uppercase">Manifest Business Services</div>
<div style="color:#f8f7f2;font-size:22px;margin-top:6px">New Website Inquiry</div></div>
<div style="padding:24px 28px"><table style="border-collapse:collapse;width:100%">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 12px;border:1px solid #e4ead8;background:#f8f7f2;font-weight:bold;white-space:nowrap;vertical-align:top;width:170px">${escapeHtml(k)}</td><td style="padding:10px 12px;border:1px solid #e4ead8;white-space:pre-wrap;vertical-align:top">${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table>
<p style="margin:20px 0 0;color:#6b7060;font-size:13px">Reply to this email to answer ${escapeHtml(e.name)} directly.</p></div>
</div></body></html>`;
  return { text, html };
}

/** Configuration check for the running deployment. Shows which settings exist, never their values. */
export async function GET() {
  await connection(); // read the settings at request time, not frozen into the build
  const { apiKey, from, to } = resendSettings();
  return Response.json(
    {
      resendApiKeySet: Boolean(apiKey),
      resendFromSet: Boolean(from),
      resendFrom: from || null,
      resendToSet: Boolean(to),
      resendTo: to || null,
      resendTestToSet: Boolean(env("RESEND_TEST_TO")),
      deployment: process.env.VERCEL_ENV ?? "local",
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

const GENERIC_ERROR = "Something went wrong. Please try again.";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anonymous";
  if (rateLimited(ip)) {
    return Response.json({ error: GENERIC_ERROR, reason: "rate_limited" }, { status: 429 });
  }
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
    return Response.json({ error: GENERIC_ERROR, reason: "too_large" }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: GENERIC_ERROR, reason: "invalid_json" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field, so bots get a silent success.
  const honeypot = body && typeof body === "object" ? (body as Record<string, unknown>).website : undefined;
  if (typeof honeypot === "string" && honeypot.trim()) return Response.json({ ok: true });

  const enquiry = parseEnquiry(body);
  if (!enquiry) return Response.json({ error: GENERIC_ERROR, reason: "invalid_fields" }, { status: 400 });

  try {
    const id = await sendWithResend(enquiry, new Date().toUTCString());
    return Response.json({ ok: true, id }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    // Keep the enquiry in the server log so it can be recovered when the email could not be sent.
    console.error("[contact] Resend did not accept the email:", error instanceof Error ? error.message : error);
    console.error("[contact] Undelivered enquiry:", JSON.stringify(enquiry));
    const reason: FailureReason = error instanceof ResendError ? error.reason : "send_failed";
    return Response.json(
      { error: GENERIC_ERROR, reason },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
