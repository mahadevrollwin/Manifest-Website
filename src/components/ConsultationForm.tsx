"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useLang } from "./useLang";
import { useCmsSite } from "./cms/SiteProvider";
import { cmsWhatsappLink } from "@/lib/cms/links";

type ConsultationFormProps = {
  tone?: "light" | "dark";
  defaultInterest?: string;
  /** "plan" uses the homepage "Get my free setup plan" wording and extra fields. */
  variant?: "default" | "plan";
  /** Override the list of services shown in the "interested in" select. */
  interests?: readonly string[];
  /**
   * Lay the fields out by the form's own width (CSS container queries) instead of the viewport.
   * Use where the form sits in a narrow column; Home and Contact keep the viewport layout.
   */
  fluid?: boolean;
};

export function ConsultationForm({
  tone = "light",
  defaultInterest = "",
  variant = "default",
  interests,
  fluid = false,
}: ConsultationFormProps) {
  const site = useCmsSite();
  const interestOptions = interests ?? site.consultationInterests;
  const { tr, lang } = useLang();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const dark = tone === "dark";
  const plan = variant === "plan";
  const field = `field ${dark ? "field-dark" : ""}`;
  const label = `block text-sm font-semibold ${dark ? "text-champagne" : "text-olive-deep"}`;
  // Two columns once there is room: by viewport (default) or by the form's own width (fluid).
  const grid = fluid ? "grid gap-7 @min-[34rem]:grid-cols-2" : "grid gap-7 sm:grid-cols-2";
  const span2 = fluid ? "@min-[34rem]:col-span-2" : "sm:col-span-2";
  const footerRow = fluid
    ? "flex flex-col gap-4 @min-[34rem]:col-span-2 @min-[37rem]:flex-row @min-[37rem]:items-center @min-[37rem]:justify-between"
    : "flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    setSending(true);
    setError(false);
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
        // The visitor sees a generic message; the reason is only logged for debugging.
        console.warn("[contact] Submission failed", response.status, await response.json().catch(() => null));
        setError(true);
        return;
      }
      form.reset();
      setSent(true);
    } catch (err) {
      console.warn("[contact] Submission failed", err);
      setError(true);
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
          {tr("We will get back to you shortly.")}
        </p>
        <a
          href={cmsWhatsappLink(site, "Hi Manifest, I have just sent a consultation request through your website.")}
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

  const formElement = (
    <form onSubmit={handleSubmit} className={grid}>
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
      <div className={plan ? span2 : ""}>
        <label htmlFor="cf-interest" className={label}>
          {tr("I'm interested in *")}
        </label>
        <select id="cf-interest" name="interest" required defaultValue={defaultInterest} className={`${field} cursor-pointer`}>
          <option value="" disabled>
            {tr("Select a service")}
          </option>
          {interestOptions.map((interest) => (
            <option key={interest} value={interest}>
              {tr(interest)}
            </option>
          ))}
        </select>
      </div>
      <div className={span2}>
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
        <label className={`flex items-start gap-3 text-sm leading-snug text-ink-soft/85 ${span2}`}>
          <input type="checkbox" name="consent" required className="mt-0.5 size-[1.125rem] accent-olive-deep" />
          {tr("I agree to Manifest contacting me about my enquiry.")}
        </label>
      )}
      {error && (
        <p
          role="alert"
          className={`border-s-2 border-champagne ps-4 text-sm leading-relaxed ${span2} ${dark ? "text-ivory" : "text-olive-deep"}`}
        >
          {tr("Something went wrong. Please try again.")}
        </p>
      )}
      <div className={footerRow}>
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

  return fluid ? <div className="@container">{formElement}</div> : formElement;
}
