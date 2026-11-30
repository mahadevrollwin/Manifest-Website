import { resolveMx } from "node:dns/promises";
import { connection } from "next/server";
import nodemailer from "nodemailer";

/**
 * Emails every "Get my free setup plan" / consultation form submission to the Manifest inbox.
 *
 * Delivery, in order:
 *   1. Resend (HTTPS API), when RESEND_API_KEY is set. Recommended: works on Vercel with no mail ports.
 *   2. Authenticated SMTP with the mailbox login. Tries the configured port first, then the other
 *      submission port (465 <-> 587) if the connection fails.
 *   3. Direct delivery to the recipient domain's own mail servers (MX) on port 25, only off Vercel.
 *
 * Environment variables (set them in the hosting dashboard, then redeploy, since values are read at deploy time):
 *   RESEND_API_KEY Resend API key (re_...)
 *   RESEND_FROM    sender on a domain verified in Resend, e.g. "Manifest Website <noreply@manifestbizz.com>".
 *                  Defaults to Resend's sandbox sender onboarding@resend.dev, which can only email the
 *                  Resend account owner until a domain is verified.
 *   SMTP_USER      mailbox login, e.g. info@manifestbizz.com   (aliases: SMTP_USERNAME, EMAIL_USER, MAIL_USER)
 *   SMTP_PASS      mailbox password                           (aliases: SMTP_PASSWORD, EMAIL_PASS, MAIL_PASSWORD)
 *   SMTP_HOST      default smtp.hostinger.com
 *   SMTP_PORT      default 465 (TLS); 587 uses STARTTLS. The TLS mode always follows the port.
 *   CONTACT_TO     recipient, default info@manifestbizz.com
 *
 * The sender is always the SMTP login, because Hostinger rejects mail "from" any other address.
 * GET /api/contact/ reports which settings the running deployment can see (never their values).
 */

// SMTP login + send can outlast the 10 s legacy default on Vercel Hobby; allow up to a minute.
export const maxDuration = 60;

const DEFAULT_RECIPIENT = "info@manifestbizz.com";
const DEFAULT_SMTP_HOST = "smtp.hostinger.com";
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

/** Reads the first set variable among `names`, ignoring surrounding whitespace and quotes pasted from a .env file. */
function env(...names: string[]) {
  for (const name of names) {
    const value = process.env[name]?.trim().replace(/^(["'])(.*)\1$/, "$2").trim();
    if (value) return value;
  }
  return "";
}

function smtpConfig() {
  const user = env("SMTP_USER", "SMTP_USERNAME", "SMTP_LOGIN", "EMAIL_USER", "EMAIL_USERNAME", "MAIL_USER", "MAIL_USERNAME");
  const pass = env("SMTP_PASS", "SMTP_PASSWORD", "EMAIL_PASS", "EMAIL_PASSWORD", "MAIL_PASS", "MAIL_PASSWORD");
  const host = env("SMTP_HOST", "EMAIL_HOST", "MAIL_HOST") || DEFAULT_SMTP_HOST;
  const port = Number(env("SMTP_PORT", "EMAIL_PORT", "MAIL_PORT")) || 465;
  return { user, pass, host, port };
}

const TIMEOUTS = { connectionTimeout: 8_000, greetingTimeout: 8_000, socketTimeout: 15_000 };

type Transport = ReturnType<typeof nodemailer.createTransport>;
type Mail = Parameters<Transport["sendMail"]>[0];

function smtpTransport(host: string, port: number, user: string, pass: string) {
  // Port 465 speaks TLS from the first byte; every other port starts plain and upgrades with STARTTLS.
  return nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass }, ...TIMEOUTS });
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

/** Machine-readable failure reasons, returned to the browser so a failing setup can be diagnosed from devtools. */
type FailureReason = "not_configured" | "auth_failed" | "sender_rejected" | "connection_failed" | "send_failed";

class DeliveryError extends Error {
  constructor(
    message: string,
    readonly reason: FailureReason,
  ) {
    super(message);
  }
}

function classify(error: unknown): FailureReason {
  const e = error as { code?: string; responseCode?: number; command?: string };
  if (e.code === "EAUTH" || e.responseCode === 535 || e.responseCode === 534) return "auth_failed";
  if (e.code === "EENVELOPE" || (e.command === "MAIL FROM" && (e.responseCode ?? 0) >= 500)) return "sender_rejected";
  if (["ETIMEDOUT", "ECONNECTION", "ESOCKET", "EDNS", "ECONNREFUSED", "ECONNRESET", "ETLS"].includes(e.code ?? ""))
    return "connection_failed";
  return "send_failed";
}

const errorText = (error: unknown) => (error instanceof Error ? error.message : String(error)).slice(0, 300);

type ResendPayload = { to: string; replyTo: { name: string; address: string }; subject: string; text: string; html: string };

/**
 * Sends through Resend's HTTPS API, which works on any host (no mail ports involved).
 * Until a domain is verified in Resend, its sandbox sender `onboarding@resend.dev` can only deliver to the
 * Resend account owner's own address, so RESEND_FROM must be set to an address on a verified domain for
 * info@manifestbizz.com to receive mail.
 */
async function sendWithResend(apiKey: string, mail: ResendPayload) {
  const from = env("RESEND_FROM", "CONTACT_FROM") || "Manifest Website <onboarding@resend.dev>";
  const base = env("RESEND_API_URL") || "https://api.resend.com";
  let response: Response;
  try {
    response = await fetch(`${base}/emails`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [mail.to],
        reply_to: `${mail.replyTo.name.replace(/[<>",]/g, "")} <${mail.replyTo.address}>`,
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
      }),
      signal: AbortSignal.timeout(20_000),
    });
  } catch (error) {
    throw new DeliveryError(`resend: ${errorText(error)}`, "connection_failed");
  }
  if (response.ok) return;

  const detail = (await response.text().catch(() => "")).slice(0, 300);
  // 401/403: bad or restricted API key. 403/422 about domains or recipients: the From domain is not verified.
  const unverified = /domain|verify|verified|testing emails|your own email/i.test(detail);
  const reason: FailureReason =
    unverified ? "sender_rejected" : response.status === 401 || response.status === 403 ? "auth_failed" : "send_failed";
  throw new DeliveryError(`resend ${response.status}: ${detail}`, reason);
}

/** Resend first (when RESEND_API_KEY is set), then authenticated SMTP, then direct MX delivery off Vercel. */
async function deliver(mail: Omit<Mail, "from">, recipient: string) {
  const resendKey = env("RESEND_API_KEY");
  let resendError: DeliveryError | null = null;
  if (resendKey) {
    try {
      const { to, replyTo, subject, text, html } = mail as Record<string, unknown>;
      await sendWithResend(resendKey, { to: String(to), replyTo: replyTo as ResendPayload["replyTo"], subject: String(subject), text: String(text), html: String(html) });
      return;
    } catch (error) {
      resendError = error instanceof DeliveryError ? error : new DeliveryError(errorText(error), "send_failed");
      // Without an SMTP login there is nothing else to try, so report the Resend failure as it is.
      const { user, pass } = smtpConfig();
      if (!(user && pass)) throw resendError;
    }
  }

  const errors: string[] = resendError ? [resendError.message] : [];
  let reason = (resendError?.reason ?? "send_failed") as FailureReason;
  const attempt = async (transport: Transport, message: Mail, label: string) => {
    try {
      await transport.sendMail(message);
      return true;
    } catch (error) {
      reason = classify(error);
      errors.push(`${label}: ${errorText(error)}`);
      return false;
    } finally {
      transport.close();
    }
  };

  const { user, pass, host, port } = smtpConfig();
  if (user && pass) {
    const from = { name: "Manifest Website", address: user };
    for (const p of [port, port === 465 ? 587 : 465]) {
      if (await attempt(smtpTransport(host, p, user, pass), { ...mail, from }, `smtp ${host}:${p}`)) return;
      // A wrong password or refused sender fails the same way on every port, so stop there.
      if (reason === "auth_failed" || reason === "sender_rejected") break;
    }
  } else {
    errors.push(`smtp: missing ${[!user && "SMTP_USER", !pass && "SMTP_PASS"].filter(Boolean).join(" and ")}`);
    reason = "not_configured";
  }

  if (process.env.VERCEL) throw new DeliveryError(errors.join(" | "), reason);

  const from = { name: "Manifest Website", address: user || recipient };
  for (const transport of await mxTransports(recipient)) {
    if (await attempt(transport, { ...mail, from }, "mx")) return;
  }
  throw new DeliveryError(errors.join(" | "), reason);
}

function buildMessage(e: Enquiry, meta: { sentAt: string }) {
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

/** Configuration check for the running deployment. Shows which settings exist, never their values. */
export async function GET() {
  await connection(); // read the settings at request time, not frozen into the build
  const { user, pass, host, port } = smtpConfig();
  return Response.json(
    {
      resendKeySet: Boolean(env("RESEND_API_KEY")),
      resendFrom: env("RESEND_FROM", "CONTACT_FROM") || "Manifest Website <onboarding@resend.dev> (sandbox default)",
      smtpUser: user ? user.replace(/^(.).*(@.*)$/, "$1***$2") : null,
      smtpPassSet: Boolean(pass),
      smtpHost: host,
      smtpPort: port,
      recipient: env("CONTACT_TO") || DEFAULT_RECIPIENT,
      deployment: process.env.VERCEL_ENV ?? "local",
    },
    { headers: { "Cache-Control": "no-store" } },
  );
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
  const honeypot = body && typeof body === "object" ? (body as Record<string, unknown>).website : undefined;
  if (typeof honeypot === "string" && honeypot.trim()) return Response.json({ ok: true });

  const enquiry = parseEnquiry(body);
  if (!enquiry) return Response.json({ error: "Please check your details and try again." }, { status: 400 });

  const to = env("CONTACT_TO") || DEFAULT_RECIPIENT;
  const { text, html } = buildMessage(enquiry, { sentAt: new Date().toUTCString() });

  try {
    await deliver(
      {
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
    console.error("[contact] Failed to send enquiry email:", errorText(error));
    console.error("[contact] Undelivered enquiry:", JSON.stringify(enquiry));
    const reason: FailureReason = error instanceof DeliveryError ? error.reason : "send_failed";
    return Response.json(
      { error: "We couldn't send your request. Please try again.", reason, detail: errorText(error) },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }

  return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
