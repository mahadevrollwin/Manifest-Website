import { resolveMx } from "node:dns/promises";
import nodemailer from "nodemailer";

/**
 * Emails every "Get my free setup plan" / consultation form submission to the Manifest inbox.
 *
 * Delivery, in order:
 *   1. Authenticated SMTP, used when SMTP_USER and SMTP_PASS (or SMTP_HOST) are set. Most reliable.
 *   2. Direct delivery to the recipient domain's own mail servers (its MX records) on port 25. Needs no
 *      credentials, but only works where the host allows outbound port 25 (many serverless hosts do not).
 *
 * Environment variables (set them in the hosting dashboard, never in code):
 *   SMTP_USER      mailbox login (info@manifestbizz.com)
 *   SMTP_PASS      mailbox password
 *   SMTP_HOST      default smtp.hostinger.com (where manifestbizz.com mail is hosted)
 *   SMTP_PORT      default 465
 *   SMTP_SECURE    "true" or "false", default true when the port is 465
 *   CONTACT_TO     recipient, default info@manifestbizz.com
 *   CONTACT_FROM   sender address, default SMTP_USER or info@manifestbizz.com
 */

const DEFAULT_RECIPIENT = "info@manifestbizz.com";
const FALLBACK_MX = ["mx1.hostinger.com", "mx2.hostinger.com"]; // where manifestbizz.com mail is hosted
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

const TIMEOUTS = { connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000 };

/** Authenticated SMTP (the mailbox's own outgoing server). Null when no mail login is configured. */
function smtpTransport() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const host = process.env.SMTP_HOST || (user && pass ? "smtp.hostinger.com" : "");
  if (!host) return null;
  const port = Number(process.env.SMTP_PORT ?? 465);
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;
  return nodemailer.createTransport({
    host,
    port,
    secure,
    ...(user && pass ? { auth: { user, pass } } : {}),
    ...TIMEOUTS,
  });
}

/** Direct delivery to the recipient domain's MX servers, best priority first. */
async function mxTransports(recipient: string) {
  const domain = recipient.split("@").pop() ?? "";
  let hosts: string[] = [];
  try {
    hosts = (await resolveMx(domain)).sort((a, b) => a.priority - b.priority).map((record) => record.exchange);
  } catch {
    // Some networks refuse Node's built-in DNS client; the known mail servers below still work.
  }
  if (!hosts.length && domain === DEFAULT_RECIPIENT.split("@")[1]) hosts = FALLBACK_MX;
  return hosts.slice(0, 3).map((host) =>
    nodemailer.createTransport({ host, port: 25, secure: false, tls: { servername: host }, ...TIMEOUTS }),
  );
}

type Mail = Parameters<ReturnType<typeof nodemailer.createTransport>["sendMail"]>[0];

/** Machine-readable failure reasons, returned to the browser so a failing setup can be diagnosed from devtools. */
type FailureReason = "not_configured" | "auth_failed" | "send_failed";

class DeliveryError extends Error {
  constructor(
    message: string,
    readonly reason: FailureReason,
  ) {
    super(message);
  }
}

/** Tries authenticated SMTP first, then direct MX delivery. Throws only when every route failed. */
async function deliver(mail: Mail, recipient: string) {
  const errors: string[] = [];
  let reason: FailureReason = "send_failed";
  const attempt = async (transport: ReturnType<typeof nodemailer.createTransport>, label: string) => {
    try {
      await transport.sendMail(mail);
      return true;
    } catch (error) {
      if ((error as { code?: string }).code === "EAUTH") reason = "auth_failed";
      errors.push(`${label}: ${error instanceof Error ? error.message : String(error)}`);
      return false;
    } finally {
      transport.close();
    }
  };

  const smtp = smtpTransport();
  if (smtp && (await attempt(smtp, "smtp"))) return;
  if (!smtp) {
    errors.push("smtp: SMTP_USER/SMTP_PASS are not configured");
    reason = "not_configured";
  }

  // Vercel blocks outbound port 25, so direct MX delivery can only hang there.
  if (process.env.VERCEL) {
    errors.push("mx: skipped, outbound port 25 is blocked on Vercel");
    throw new DeliveryError(errors.join(" | "), reason);
  }

  for (const transport of await mxTransports(recipient)) {
    if (await attempt(transport, "mx")) return;
  }
  throw new DeliveryError(errors.join(" | "), reason);
}

function buildMessage(e: Enquiry, meta: { ip: string; sentAt: string }) {
  const rows: [string, string][] = [
    ["Name", e.name],
    ["Email", e.email],
    ["Phone / WhatsApp", e.phone],
    ...(e.country ? ([["Country of residence", e.country]] as [string, string][]) : []),
    ["Interested in", e.interest],
    ["Message", e.message || "—"],
    ["Page", e.page || "—"],
    ["Site language", e.language],
    ["Received", meta.sentAt],
  ];
  const text = ["New website enquiry — Get my free setup plan", "", ...rows.map(([k, v]) => `${k}: ${v}`)].join("\n");
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;color:#1d2316;max-width:640px">
<h2 style="margin:0 0 4px;font-size:20px;color:#2a321f">New website enquiry</h2>
<p style="margin:0 0 18px;color:#6b7060">Submitted through “Get my free setup plan”.</p>
<table style="border-collapse:collapse;width:100%">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #e4ead8;background:#f8f7f2;font-weight:bold;white-space:nowrap;vertical-align:top">${escapeHtml(k)}</td><td style="padding:8px 12px;border:1px solid #e4ead8;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table>
<p style="margin:18px 0 0;color:#6b7060;font-size:12px">Reply to this email to answer ${escapeHtml(e.name)} directly.</p>
</div>`;
  return { text, html };
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anonymous";
  if (rateLimited(ip)) {
    return Response.json({ error: "Too many requests. Please wait a few minutes and try again." }, { status: 429 });
  }
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
    return Response.json({ error: "Invalid request." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field, so bots get a silent success.
  if (body && typeof body === "object" && typeof (body as Record<string, unknown>).website === "string" && (body as Record<string, string>).website.trim()) {
    return Response.json({ ok: true });
  }

  const enquiry = parseEnquiry(body);
  if (!enquiry) return Response.json({ error: "Please check your details and try again." }, { status: 400 });

  const to = process.env.CONTACT_TO || DEFAULT_RECIPIENT;
  const from = process.env.CONTACT_FROM || process.env.SMTP_USER || DEFAULT_RECIPIENT;
  const { text, html } = buildMessage(enquiry, { ip, sentAt: new Date().toUTCString() });

  try {
    await deliver(
      {
        from: { name: "Manifest Website", address: from },
        to,
        replyTo: { name: enquiry.name, address: enquiry.email },
        subject: `New enquiry: ${enquiry.name} — ${enquiry.interest}`.slice(0, 200),
        text,
        html,
      },
      to,
    );
  } catch (error) {
    // Keep the enquiry in the server log so it can be recovered even when no mail route works.
    console.error("[contact] Failed to send enquiry email:", error instanceof Error ? error.message : error);
    console.error("[contact] Undelivered enquiry:", JSON.stringify(enquiry));
    const reason: FailureReason = error instanceof DeliveryError ? error.reason : "send_failed";
    return Response.json({ error: "We couldn't send your request. Please try again.", reason }, { status: 502 });
  }

  return Response.json({ ok: true });
}
