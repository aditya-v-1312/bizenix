import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { PROCESS_STEPS } from "@/lib/site";
import CTA from "@/components/sections/CTA";

interface ServiceDetailProps {
  eyebrow: string;
  stageLabel: string;
  title: string;
  subtitle: string;
  pricingNote?: { label: string; range: string; detail: string };
  whyTitle: string;
  whyBody: string[];
  benefits: string[];
  deliverablesTitle: string;
  deliverables: { title: string; description: string }[];
  relatedLinks?: { label: string; href: string }[];
  faqs: { q: string; a: string }[];
  enquiryService: string;
}

export default function ServiceDetailPage({
  eyebrow,
  stageLabel,
  title,
  subtitle,
  pricingNote,
  whyTitle,
  whyBody,
  benefits,
  deliverablesTitle,
  deliverables,
  relatedLinks,
  faqs,
  enquiryService,
}: ServiceDetailProps) {
  return (
    <main className="bg-ink text-paper">
      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-mute transition hover:text-paper"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Services
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright">
              {eyebrow}
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">
              {stageLabel}
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tightest2 sm:text-6xl">
            {title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mute sm:text-lg">
            {subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href={`/contact?service=${encodeURIComponent(enquiryService)}`}
              className="group inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-medium text-ink transition hover:bg-zinc-200"
            >
              Start a Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-paper transition hover:border-white/30 hover:bg-white/[0.04]"
            >
              View Selected Work
            </Link>
          </div>

          {pricingNote && (
            <div className="mt-10 inline-flex flex-col gap-1 rounded-xl border border-white/[0.08] bg-surface px-5 py-4 sm:flex-row sm:items-center sm:gap-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute2">
                {pricingNote.label}
              </span>
              <span className="font-display text-xl font-semibold text-paper tabular-nums">
                {pricingNote.range}
              </span>
              <span className="text-xs text-mute">{pricingNote.detail}</span>
            </div>
          )}
        </div>
      </section>

      {/* Why + Benefits */}
      <section className="border-t border-white/[0.08] bg-surface/40 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-tighter2 sm:text-4xl">
              {whyTitle}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-mute">
              {whyBody.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-white/[0.08] bg-ink p-7 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute2">
              Practical Outcomes
            </p>
            <ul className="mt-5 space-y-3.5">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-zinc-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-bright" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="border-t border-white/[0.08] bg-ink py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright">
            Capabilities
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tighter2 sm:text-4xl">
            {deliverablesTitle}
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {deliverables.map((item, i) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/[0.08] bg-surface p-7"
              >
                <span className="font-mono text-xs text-mute2 tabular-nums">
                  {`0${i + 1}`}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-paper">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mute">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {relatedLinks && relatedLinks.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.07] pt-6 text-xs">
              <span className="font-mono uppercase tracking-[0.14em] text-mute2">
                Related Capabilities:
              </span>
              {relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-mute underline underline-offset-4 transition hover:text-paper"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-white/[0.08] bg-surface/40 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute2">
            Process
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-tighter2 sm:text-4xl">
            Understand → Architect → Build → Automate → Evolve
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.index}
                className="rounded-xl border border-white/[0.08] bg-ink p-5"
              >
                <span className="font-mono text-xs text-violet-bright tabular-nums">
                  {step.index}
                </span>
                <h3 className="mt-2.5 font-display text-lg font-semibold text-paper">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-mute">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-white/[0.08] bg-ink py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute2">
            FAQ
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tighter2">
            Common questions.
          </h2>
          <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {faqs.map((faq) => (
              <div key={faq.q} className="py-6">
                <h3 className="font-display text-lg font-semibold text-paper">
                  {faq.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
