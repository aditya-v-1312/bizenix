"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { SITE } from "@/lib/site";

const SERVICE_OPTIONS = [
  "Website Development",
  "AI Chatbots",
  "Workflow Automation",
  "Custom Web Application",
  "Data & Business Analytics",
  "Brand Identity / Marketing / Strategy",
  "Custom Requirements",
];

export default function ContactForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "Website Development",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const requested = searchParams.get("service");
    if (requested && SERVICE_OPTIONS.includes(requested)) {
      setForm((prev) => ({ ...prev, service: requested }));
    }
  }, [searchParams]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");
    setErrorMessage("");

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

      setStatus("success");
      setForm({
        name: "",
        email: "",
        company: "",
        service: "Website Development",
        message: "",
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

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/[0.08] bg-surface p-7 sm:p-10"
      noValidate
    >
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
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Aarav Shah"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-ink px-4 py-3 text-sm text-paper placeholder:text-mute2 outline-none transition focus:border-violet-bright"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-2 block text-xs font-medium text-zinc-300"
            >
              Email Address <span className="text-violet-bright">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-ink px-4 py-3 text-sm text-paper placeholder:text-mute2 outline-none transition focus:border-violet-bright"
            />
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
          <label
            htmlFor="contact-message"
            className="mb-2 block text-xs font-medium text-zinc-300"
          >
            Project Details <span className="text-violet-bright">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            placeholder="Briefly describe your business, what you'd like to build or automate, and any target timeline..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full resize-none rounded-xl border border-white/10 bg-ink px-4 py-3 text-sm leading-relaxed text-paper placeholder:text-mute2 outline-none transition focus:border-violet-bright"
          />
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
              </div>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
