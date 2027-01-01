import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { BIZENIX_STAGES, INITIAL_PRICING, PROCESS_STEPS } from "@/lib/site";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = createPageMetadata({
  title: "Services & Pricing — Web, AI & Workflow Automation",
  description:
    "Explore BIZENIX services across business website development, custom web applications, AI chatbots, workflow automation, and business intelligence—serving Vadodara, Ahmedabad, Surat, India, and worldwide with transparent starting ranges.",
  path: "/services",
  keywords: [
    "business website development",
    "AI automation for businesses",
    "workflow automation",
    "custom web applications",
    "website development in Vadodara",
  ],
});

const ALL_SERVICES = [
  {
    index: "01",
    title: "Web Development",
    stage: "BIZENIX Digital",
    description:
      "Business websites, e-commerce builds, landing pages, and custom web applications designed for clarity, speed, and reliability.",
    href: "/web-development",
  },
  {
    index: "02",
    title: "AI & Workflow Automation",
    stage: "BIZENIX Intelligence",
    description:
      "AI-powered chatbots, intelligent assistants, AI agents, and automated workflows that reduce manual work across daily operations.",
    href: "/ai-automation",
  },
  {
    index: "03",
    title: "Data & Business Analytics",
    stage: "BIZENIX Intelligence",
    description:
      "Interactive dashboards, structured reporting, and business intelligence tailored to the metrics owners actually need to track.",
    href: "/business-analytics",
  },
  {
    index: "04",
    title: "Brand Identity",
    stage: "BIZENIX Digital",
    description:
      "Visual systems, typography, UI direction, and clear brand guidelines that build credibility from the first interaction.",
    href: "/branding",
  },
  {
    index: "05",
    title: "Digital Marketing",
    stage: "Supporting Capability",
    description:
      "Search visibility, focused campaigns, and practical online positioning to help your digital foundation attract the right enquiries.",
    href: "/digital-marketing",
  },
  {
    index: "06",
    title: "Growth Strategy",
    stage: "Supporting Capability",
    description:
      "Clear roadmaps connecting digital presence, automation priorities, and operational goals into practical next steps.",
    href: "/growth-strategy",
  },
];

const FAQS = [
  {
    q: "Are the listed prices fixed for every project?",
    a: "No. Website Development (₹5,000–₹10,000), AI Chatbots (₹3,000–₹7,000), and Workflow Automation (₹5,000–₹12,000) are initial starting ranges for foundational scopes. Larger builds, custom web apps, e-commerce, and multi-system integrations are quoted transparently after understanding your requirements.",
  },
  {
    q: "Do I need technical knowledge to work with BIZENIX?",
    a: "Not at all. We explain every decision in plain business language—focusing on what saves time, clarifies operations, or improves how customers experience your company.",
  },
  {
    q: "Is BIZENIX Enterprise OS available to buy right now?",
    a: "No. BIZENIX Enterprise OS (Stage 3) is our long-term product direction and is not currently available for purchase. Today, businesses work with us across Stage 1 (Digital) and Stage 2 (Intelligence) services.",
  },
  {
    q: "Can you integrate automation or AI into my existing website and tools?",
    a: "Yes. You don't always need to rebuild everything from scratch. We can connect AI assistants, forms, CRMs, spreadsheets, and email workflows directly into your current setup.",
  },
  {
    q: "How do we start a project?",
    a: "Send us a brief note through the Contact page describing your business and goals. We typically respond within 24 hours with clarifying questions or a recommended scope.",
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-ink text-paper">
      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright">
            Services &amp; Capabilities
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.06] tracking-tightest2 sm:text-6xl">
            Digital infrastructure today.{" "}
            <span className="text-zinc-400">Intelligent systems ahead.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mute sm:text-lg">
            We help startups, SMBs, and growing companies build reliable online
            foundations, automate repetitive work, and adopt practical AI—all
            scoped clearly around your business stage.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-medium text-ink transition hover:bg-zinc-200"
            >
              Start a Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-paper transition hover:border-white/30 hover:bg-white/[0.04]"
            >
              View Starting Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* All 6 Services */}
      <section className="border-t border-white/[0.08] bg-surface/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute2">
              All Services
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tighter2 sm:text-4xl">
              Explore every capability.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ALL_SERVICES.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-ink p-7 transition-colors duration-200 hover:border-white/[0.2]"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                    <span className="font-mono text-xs text-mute2 tabular-nums">
                      {service.index}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-violet-bright">
                      {service.stage}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-paper">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-mute">
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-paper transition group-hover:text-violet-bright">
                  Learn more
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Initial Pricing */}
      <section id="pricing" className="border-t border-white/[0.08] bg-ink py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright">
              Initial Pricing
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tighter2 sm:text-4xl">
              Clear starting ranges. Custom when needed.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-mute sm:text-base">
              Designed to make working with BIZENIX straightforward for early
              and growing businesses—without sacrificing build quality.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {INITIAL_PRICING.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-surface p-8"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute2">
                    {item.stage}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-paper">
                    {item.service}
                  </h3>
                  <p className="mt-4 font-display text-3xl font-semibold text-paper tabular-nums">
                    {item.range}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-mute2">
                    Initial starting range
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-mute">
                    {item.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/[0.07] pt-5">
                    {item.includes.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-bright" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/contact?service=${encodeURIComponent(item.service)}`}
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-paper px-5 py-3 text-sm font-medium text-ink transition hover:bg-zinc-200"
                >
                  Enquire Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.08] bg-surface/60 px-7 py-6 sm:flex-row sm:items-center">
            <p className="text-sm text-mute">
              Need e-commerce, a custom web application, multi-step AI agents, or
              a tailored combination of services?
            </p>
            <Link
              href="/contact?service=Custom%20Requirements"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-paper transition hover:border-white/30 hover:bg-white/[0.05]"
            >
              Discuss Custom Scope
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Three Stages */}
      <section className="border-t border-white/[0.08] bg-surface/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute2">
              Three Stages of BIZENIX
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tighter2 sm:text-4xl">
              Where we deliver today—and where we are heading.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {BIZENIX_STAGES.map((stage) => (
              <div
                key={stage.stage}
                className="rounded-2xl border border-white/[0.08] bg-ink p-7"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-mute2">{stage.stage}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-violet-bright">
                    {stage.status}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-paper">
                  {stage.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mute">
                  {stage.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-white/[0.08] bg-ink py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright">
            How We Work
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tighter2 sm:text-4xl">
            Understand → Architect → Build → Automate → Evolve
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.index}
                className="rounded-xl border border-white/[0.08] bg-surface p-6"
              >
                <span className="font-mono text-xs text-violet-bright tabular-nums">
                  {step.index}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-paper">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-white/[0.08] bg-surface/40 py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute2">
            Frequently Asked Questions
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tighter2 sm:text-4xl">
            Clear answers before we begin.
          </h2>
          <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {FAQS.map((faq) => (
              <div key={faq.q} className="py-7">
                <h3 className="font-display text-lg font-semibold text-paper">
                  {faq.q}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mute sm:text-base">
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
