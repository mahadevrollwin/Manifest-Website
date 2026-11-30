"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Rich } from "./T";
import { useLang } from "./useLang";
import { consultationInterests, site, whatsappLink } from "@/content/site";

type ConsultationFormProps = {
  tone?: "light" | "dark";
  defaultInterest?: string;
  /** "plan" uses the homepage "Get my free setup plan" wording and extra fields. */
  variant?: "default" | "plan";
  /** Override the list of services shown in the "interested in" select. */
  interests?: readonly string[];
};

export function ConsultationForm({
  tone = "light",
  defaultInterest = "",
  variant = "default",
  interests = consultationInterests,
}: ConsultationFormProps) {
  const { tr, lang } = useLang();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<"failed" | "limited" | null>(null);
  const [errorCode, setErrorCode] = useState("");
  const [summary, setSummary] = useState("");
  const dark = tone === "dark";
  const plan = variant === "plan";
  const field = `field ${dark ? "field-dark" : ""}`;
  const label = `block text-sm font-semibold ${dark ? "text-champagne" : "text-olive-deep"}`;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    setSummary(
      [
        "Hi Manifest, I would like a free setup plan.",
        `Name: ${value("name")}`,
        `Email: ${value("email")}`,
        `Phone: ${value("phone")}`,
        value("country") && `Country of residence: ${value("country")}`,
        `Interested in: ${value("interest")}`,
        value("message") && `Message: ${value("message")}`,
      ]
        .filter(Boolean)
        .join("\n"),
    );
    setSending(true);
    setError(null);
    try {
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: value("name"),
          email: value("email"),
          phone: value("phone"),
          country: value("country"),
          interest: value("interest"),
          message: value("message"),
          website: value("website"), // honeypot, left empty by real visitors
          language: lang,
          page: window.location.pathname,
        }),
      });
      if (!response.ok) {
        const info = (await response.json().catch(() => null)) as { reason?: string } | null;
        console.warn("[contact] Submission failed", response.status, info);
        setErrorCode(info?.reason ?? `http_${response.status}`);
        setError(response.status === 429 ? "limited" : "failed");
        return;
      }
      form.reset();
      setSent(true);
    } catch (err) {
      console.warn("[contact] Submission failed", err);
      setErrorCode("network");
      setError("failed");
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`flex flex-col items-start gap-5 border-s-[3px] border-champagne py-7 ps-6 pe-4 sm:ps-8 ${
          dark ? "bg-olive-night/40 text-ivory" : "bg-olive-mist/50 text-olive-deep"
        }`}
      >
        <span className="grid size-14 place-items-center rounded-full border border-champagne/60 bg-champagne/15">
          <CheckCircle2 className="size-8 text-champagne" strokeWidth={1.5} />
        </span>
        <h3 className="text-2xl leading-snug sm:text-[1.75rem]">{tr("Thank you! Your inquiry has been sent successfully.")}</h3>
        <p className={`max-w-md text-[0.95rem] leading-relaxed ${dark ? "text-ivory/75" : "text-ink-soft/85"}`}>
          {tr("We will get back to you shortly.")}{" "}
          <Rich slots={{ phone: <bdi dir="ltr">{site.phoneDisplay}</bdi> }}>{"Need an answer sooner? Call us on {phone}."}</Rich>
        </p>
        <a
          href={whatsappLink("Hi Manifest, I have just sent a consultation request through your website.")}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn ${dark ? "btn-champagne" : "btn-olive"}`}
        >
          {tr("Message us on WhatsApp")}
        </a>
        <button type="button" onClick={() => setSent(false)} className={`btn ${dark ? "btn-ghost-light" : "btn-ghost-dark"}`}>
          {tr("Send another request")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-7 sm:grid-cols-2">
      {/* Honeypot: hidden from people, tempting to bots. */}
      <div aria-hidden="true" className="absolute -start-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <label htmlFor="cf-name" className={label}>
          {tr("Full name")}
        </label>
        <input id="cf-name" name="name" required autoComplete="name" placeholder={tr("Your name")} className={field} />
      </div>
      <div>
        <label htmlFor="cf-email" className={label}>
          {tr("Email")}
        </label>
        <input
          id="cf-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com" dir="ltr"
          className={field}
        />
      </div>
      <div>
        <label htmlFor="cf-phone" className={label}>
          {tr("Phone / WhatsApp")}
        </label>
        <input
          id="cf-phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          placeholder="+971" dir="ltr"
          className={field}
        />
      </div>
      {plan && (
        <div>
          <label htmlFor="cf-country" className={label}>
            {tr("Country of residence (optional)")}
          </label>
          <input
            id="cf-country"
            name="country"
            autoComplete="country-name"
            placeholder={tr("e.g. India")}
            className={field}
          />
        </div>
      )}
      <div className={plan ? "sm:col-span-2" : ""}>
        <label htmlFor="cf-interest" className={label}>
          {tr("I'm interested in *")}
        </label>
        <select id="cf-interest" name="interest" required defaultValue={defaultInterest} className={`${field} cursor-pointer`}>
          <option value="" disabled>
            {tr("Select a service")}
          </option>
          {interests.map((interest) => (
            <option key={interest} value={interest}>
              {tr(interest)}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className={label}>
          {plan ? tr("Tell us about your business (optional)") : tr("How can we help?")}
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={3}
          placeholder={tr("Tell us about your business goals in the UAE…")}
          className={`${field} resize-none`}
        />
      </div>
      {plan && (
        <label className="flex items-start gap-3 text-sm leading-snug text-ink-soft/85 sm:col-span-2">
          <input type="checkbox" name="consent" required className="mt-0.5 size-[1.125rem] accent-olive-deep" />
          {tr("I agree to Manifest contacting me about my enquiry.")}
        </label>
      )}
      {error && (
        <p
          role="alert"
          className={`border-s-2 border-champagne ps-4 text-sm leading-relaxed sm:col-span-2 ${dark ? "text-ivory" : "text-olive-deep"}`}
        >
          {error === "limited" ? (
            tr("Too many requests. Please wait a few minutes and try again.")
          ) : (
            <Rich
              slots={{
                email: (
                  <a href={`mailto:${site.email}`} className="underline decoration-champagne underline-offset-4">
                    <bdi dir="ltr">{site.email}</bdi>
                  </a>
                ),
                phone: <bdi dir="ltr">{site.phoneDisplay}</bdi>,
              }}
            >
              {"We couldn't send your request. Please try again, or email us at {email} or call {phone}."}
            </Rich>
          )}
          {errorCode && error === "failed" && (
            <span className="mt-1 block text-xs opacity-60">
              {tr("Reference")}: <bdi dir="ltr">{errorCode}</bdi>
            </span>
          )}
        </p>
      )}
      {error === "failed" && (
        <div className="flex flex-wrap gap-3 sm:col-span-2">
          <a
            href={whatsappLink(summary)}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn ${dark ? "btn-champagne" : "btn-olive"}`}
          >
            {tr("Send via WhatsApp instead")}
          </a>
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent("Free setup plan request")}&body=${encodeURIComponent(summary)}`}
            className={`btn ${dark ? "btn-ghost-light" : "btn-ghost-dark"}`}
          >
            {tr("Send by email instead")}
          </a>
        </div>
      )}
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className={`text-xs ${dark ? "text-ivory/60" : "text-ink-soft/70"}`}>
          {plan
            ? tr("Confidential · No obligation · Reply within one working day")
            : tr("Confidential · No obligation · Dubai-based experts")}
        </p>
        <button
          type="submit"
          disabled={sending}
          aria-busy={sending}
          className={`btn ${dark ? "btn-champagne" : "btn-olive"} disabled:cursor-wait disabled:opacity-70`}
        >
          {sending ? tr("Sending…") : plan ? tr("Get my free setup plan") : tr("Request consultation")}{" "}
          <ArrowUpRight className="size-4 rtl:-scale-x-100" />
        </button>
      </div>
    </form>
  );
}
