"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle,
} from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

const SERVICE_OPTIONS = [
  "Website Development",
  "AI Chatbots",
  "Workflow Automation",
  "Custom Web Application",
  "Data & Business Analytics",
  "Brand Identity / Marketing / Strategy",
  "Custom Requirements",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

export default function ContactForm() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "Website Development",
    message: "",
    website: "",
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const submittedOnceRef = useRef(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const requested = searchParams.get("service");
    if (requested && SERVICE_OPTIONS.includes(requested)) {
      setForm((prev) => ({ ...prev, service: requested }));
    }
  }, [searchParams]);

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName) {
      next.name = "Please enter your name.";
    } else if (trimmedName.length > 120) {
      next.name = "Name must be 120 characters or fewer.";
    }

    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      next.email = "Please enter a valid email address.";
    } else if (trimmedEmail.length > 180) {
      next.email = "Email must be 180 characters or fewer.";
    }

    if (!trimmedMessage || trimmedMessage.length < 10) {
      next.message =
        "Please share a short summary of your project (at least 10 characters).";
    } else if (trimmedMessage.length > 4000) {
      next.message = "Message must be 4,000 characters or fewer.";
    }

    return next;
  }

  function clearFieldError(field: keyof FieldErrors) {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    setStatus("idle");
    setErrorMessage("");

    const fieldErrors = validate();
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      if (fieldErrors.name) nameRef.current?.focus();
      else if (fieldErrors.email) emailRef.current?.focus();
      else if (fieldErrors.message) messageRef.current?.focus();
      return;
    }

    setErrors({});
    setLoading(true);
    submittedOnceRef.current = false;

    const submittedService = form.service;
    const hadCompany = Boolean(form.company.trim());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.error ||
            `Unable to send your message right now. Please email ${SITE.email} directly.`
        );
      }

      if (!submittedOnceRef.current) {
        submittedOnceRef.current = true;
        trackEvent("generate_lead", {
          service_interest: submittedService,
          has_company: hadCompany,
          source_page: pathname || "/contact",
        });
      }

      setStatus("success");
      setForm({
        name: "",
        email: "",
        company: "",
        service: submittedService,
        message: "",
        website: "",
      });
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : `Unable to send your message right now. Please email ${SITE.email} directly.`
      );
    } finally {
      setLoading(false);
    }
  }

  const whatsAppUrl = getWhatsAppUrl(
    `Hi BIZENIX, I'm interested in ${form.service}.`
  );
  const messageLength = form.message.trim().length;

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/[0.08] bg-surface p-6 sm:p-10"
      noValidate
    >
      {/* Honeypot field for basic automated spam filtering */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block text-xs font-medium text-zinc-300"
            >
              Your Name <span className="text-violet-bright">*</span>
            </label>
            <input
              ref={nameRef}
              id="contact-name"
              name="name"
              type="text"
              required
              maxLength={120}
              autoComplete="name"
              placeholder="Aarav Shah"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              value={form.name}
              onChange={(e) => {
                setForm({ ...form, name: e.target.value });
                clearFieldError("name");
              }}
              className={`w-full rounded-xl border bg-ink px-4 py-3 text-sm text-paper placeholder:text-mute2 outline-none transition focus:border-violet-bright ${
                errors.name ? "border-red-500/60" : "border-white/10"
              }`}
            />
            {errors.name && (
              <p
                id="contact-name-error"
                role="alert"
                className="mt-1.5 text-xs text-red-300"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-2 block text-xs font-medium text-zinc-300"
            >
              Email Address <span className="text-violet-bright">*</span>
            </label>
            <input
              ref={emailRef}
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={180}
              autoComplete="email"
              inputMode="email"
              placeholder="you@company.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              value={form.email}
              onChange={(e) => {
                setForm({ ...form, email: e.target.value });
                clearFieldError("email");
              }}
              className={`w-full rounded-xl border bg-ink px-4 py-3 text-sm text-paper placeholder:text-mute2 outline-none transition focus:border-violet-bright ${
                errors.email ? "border-red-500/60" : "border-white/10"
              }`}
            />
            {errors.email && (
              <p
                id="contact-email-error"
                role="alert"
                className="mt-1.5 text-xs text-red-300"
              >
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-company"
              className="mb-2 block text-xs font-medium text-zinc-300"
            >
              Company / Business <span className="text-mute2">(Optional)</span>
            </label>
            <input
              id="contact-company"
              name="company"
              type="text"
              maxLength={120}
              autoComplete="organization"
              placeholder="Company name"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-ink px-4 py-3 text-sm text-paper placeholder:text-mute2 outline-none transition focus:border-violet-bright"
            />
          </div>

          <div>
            <label
              htmlFor="contact-service"
              className="mb-2 block text-xs font-medium text-zinc-300"
            >
              What are you looking for?
            </label>
            <select
              id="contact-service"
              name="service"
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-ink px-4 py-3 text-sm text-paper outline-none transition focus:border-violet-bright"
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-ink text-paper">
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <label
              htmlFor="contact-message"
              className="block text-xs font-medium text-zinc-300"
            >
              Project Details <span className="text-violet-bright">*</span>
            </label>
            <span className="font-mono text-[10px] text-mute2 tabular-nums">
              {messageLength < 10
                ? `${Math.max(0, 10 - messageLength)} more chars min`
                : `${messageLength}/4000`}
            </span>
          </div>
          <textarea
            ref={messageRef}
            id="contact-message"
            name="message"
            rows={5}
            required
            maxLength={4000}
            placeholder="Briefly describe your business, what you'd like to build or automate, and any target timeline..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-message-error" : "contact-message-hint"
            }
            value={form.message}
            onChange={(e) => {
              setForm({ ...form, message: e.target.value });
              clearFieldError("message");
            }}
            className={`w-full resize-none rounded-xl border bg-ink px-4 py-3 text-sm leading-relaxed text-paper placeholder:text-mute2 outline-none transition focus:border-violet-bright ${
              errors.message ? "border-red-500/60" : "border-white/10"
            }`}
          />
          {errors.message ? (
            <p
              id="contact-message-error"
              role="alert"
              className="mt-1.5 text-xs text-red-300"
            >
              {errors.message}
            </p>
          ) : (
            <p id="contact-message-hint" className="mt-1.5 text-xs text-mute2">
              No technical brief needed — a short description in plain language
              is enough.
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="group mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-paper px-7 py-3.5 text-sm font-medium text-ink transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending Enquiry...
            </>
          ) : (
            <>
              Send Enquiry
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </>
          )}
        </button>

        {whatsAppUrl && (
          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", {
                link_location: "contact_form",
                service_interest: form.service,
              })
            }
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-6 py-3 text-sm font-medium text-emerald-300 transition hover:bg-emerald-500/15"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Enquire on WhatsApp
          </a>
        )}

        <div aria-live="polite">
          {status === "success" && (
            <div className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                aria-hidden="true"
              />
              <div>
                <p className="font-medium text-emerald-300">
                  Enquiry received successfully.
                </p>
                <p className="mt-1 text-zinc-300">
                  Thank you for reaching out. We&rsquo;ve sent an acknowledgement
                  to your email and will respond within 24 hours.
                </p>
              </div>
            </div>
          )}

          {status === "error" && (
            <div className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-red-400"
                aria-hidden="true"
              />
              <div>
                <p className="font-medium text-red-300">
                  Could not send your message
                </p>
                <p className="mt-1 text-zinc-300">{errorMessage}</p>
                <a
                  href={`mailto:${SITE.email}`}
                  onClick={() =>
                    trackEvent("email_click", {
                      link_location: "contact_form_error_fallback",
                    })
                  }
                  className="mt-2 inline-block text-xs font-medium text-paper underline underline-offset-4 transition hover:text-violet-bright"
                >
                  Email {SITE.email} directly
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
