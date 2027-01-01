import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Mail } from "lucide-react";
import { PROCESS_STEPS, SELECTED_WORK, SITE } from "@/lib/site";
import { TrackedAnchor, TrackedLink } from "@/components/ui/TrackedLink";
import CTA from "@/components/sections/CTA";

interface ServiceDetailProps {
  eyebrow: string;
  stageLabel: string;
  title: string;
  subtitle: string;
  pricingNote?: { label: string; range: string; detail: string };
  whyTitle: string;
  whyBody: string[];
  whoFor?: string[];
  benefits: string[];
  deliverablesTitle: string;
  deliverables: { title: string; description: string }[];
  relatedProjectIds?: string[];
  relatedLinks?: { label: string; href: string }[];
  secondaryEnquiry?: { label: string; service: string };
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
  whoFor,
  benefits,
  deliverablesTitle,
  deliverables,
  relatedProjectIds,
  relatedLinks,
  secondaryEnquiry,
  faqs,
  enquiryService,
}: ServiceDetailProps) {
  const enquiryHref = `/contact?service=${encodeURIComponent(enquiryService)}`;
  const matchedProjects = relatedProjectIds
    ? SELECTED_WORK.filter((item) => relatedProjectIds.includes(item.id))
    : [];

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

          <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
            <TrackedLink
              href={enquiryHref}
              eventName="cta_click"
              eventParams={{
                cta_label: `Enquire about ${enquiryService}`,
                cta_location: "service_hero",
                service_interest: enquiryService,
                destination: enquiryHref,
              }}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-medium text-ink transition hover:bg-zinc-200 sm:w-auto"
            >
              Enquire About {enquiryService}
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </TrackedLink>

            {secondaryEnquiry ? (
              <TrackedLink
                href={`/contact?service=${encodeURIComponent(secondaryEnquiry.service)}`}
                eventName="cta_click"
                eventParams={{
                  cta_label: secondaryEnquiry.label,
                  cta_location: "service_hero_secondary",
                  service_interest: secondaryEnquiry.service,
                  destination: `/contact?service=${encodeURIComponent(secondaryEnquiry.service)}`,
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-paper transition hover:border-white/30 hover:bg-white/[0.04] sm:w-auto"
              >
                {secondaryEnquiry.label}
              </TrackedLink>
            ) : (
              <TrackedAnchor
                href={`mailto:${SITE.email}?subject=${encodeURIComponent(
                  `${enquiryService} Enquiry`
                )}`}
                eventName="email_click"
                eventParams={{
                  link_location: "service_hero",
                  service_interest: enquiryService,
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-paper transition hover:border-white/30 hover:bg-white/[0.04] sm:w-auto"
              >
                <Mail className="h-4 w-4 text-mute" aria-hidden="true" />
                Email Directly
              </TrackedAnchor>
            )}
          </div>

          <p className="mt-4 text-xs text-mute2">
            Typical response within 24 hours · No obligation discovery reply.
          </p>

          {pricingNote && (
            <div className="mt-8 inline-flex flex-col gap-1 rounded-xl border border-white/[0.08] bg-surface px-5 py-4 sm:flex-row sm:items-center sm:gap-6">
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

      {/* Problem + Outcomes + Who It's For */}
      <section className="border-t border-white/[0.08] bg-surface/40 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright">
              The Problem We Solve
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tighter2 sm:text-4xl">
              {whyTitle}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-mute">
              {whyBody.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {whoFor && whoFor.length > 0 && (
              <div className="mt-9 border-t border-white/[0.08] pt-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute2">
                  Who This Service Is For
                </p>
                <ul className="mt-4 space-y-2.5">
                  {whoFor.map((audience) => (
                    <li
                      key={audience}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-bright"
                        aria-hidden="true"
                      />
                      <span>{audience}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-ink p-7 sm:p-8 lg:col-span-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute2">
              Practical Outcomes
            </p>
            <ul className="mt-5 space-y-3.5">
              {benefits.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-3 text-sm text-zinc-200"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-violet-bright"
                    aria-hidden="true"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <p className="text-xs leading-relaxed text-mute">
                Not sure which scope fits best? Share a brief overview and
                we&rsquo;ll suggest the simplest practical starting point.
              </p>
              <TrackedLink
                href={enquiryHref}
                eventName="cta_click"
                eventParams={{
                  cta_label: "Discuss your requirements",
                  cta_location: "service_outcomes",
                  service_interest: enquiryService,
                  destination: enquiryHref,
                }}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-violet-bright transition hover:text-paper"
              >
                Discuss your requirements
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </TrackedLink>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="border-t border-white/[0.08] bg-ink py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright">
            What We Deliver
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

      {/* Relevant Projects */}
      {matchedProjects.length > 0 && (
        <section className="border-t border-white/[0.08] bg-surface/40 py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright">
                  Relevant Work
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tighter2 sm:text-4xl">
                  See real builds in action.
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-mute transition hover:text-paper"
              >
                View full portfolio
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {matchedProjects.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-ink transition-colors hover:border-white/[0.18]"
                >
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block aspect-[16/10] overflow-hidden border-b border-white/[0.08]"
                    aria-label={`Open ${project.title} live website`}
                  >
                    <Image
                      src={project.screenshot}
                      alt={project.screenshotAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </a>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-mute2">
                        {project.relationship}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-semibold text-paper">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-mute">
                        {project.summary}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-paper transition hover:text-violet-bright"
                      >
                        Live Site
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <Link
                        href={`/portfolio#${project.id}`}
                        className="text-mute transition hover:text-paper"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Process */}
      <section className="border-t border-white/[0.08] bg-ink py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute2">
            How We Work
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-tighter2 sm:text-4xl">
            Understand → Architect → Build → Automate → Evolve
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.index}
                className="rounded-xl border border-white/[0.08] bg-surface p-5"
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
      <section className="border-t border-white/[0.08] bg-surface/40 py-20 md:py-24">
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

      <CTA
        enquiryService={enquiryService}
        source={`service_cta_${enquiryService.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`}
      />
    </main>
  );
}
