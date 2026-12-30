"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Check } from "lucide-react";
import { SERVICE_PILLARS, INITIAL_PRICING } from "@/lib/site";

export default function WhatWeDo() {
  return (
    <section
      id="what-we-do"
      className="border-t border-white/[0.08] bg-surface/40 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright">
              What We Do
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-tighter2 text-paper sm:text-5xl">
              Three capabilities. One connected foundation.
            </h2>
          </div>
          <Link
            href="/services"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-mute transition hover:text-paper"
          >
            View all services & FAQs
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Three Service Pillars */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {SERVICE_PILLARS.map((pillar, i) => (
            <motion.article
              key={pillar.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col rounded-2xl border border-white/[0.08] bg-ink p-8 transition-colors duration-300 hover:border-white/[0.18]"
            >
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-5">
                <span className="font-mono text-xs text-mute2 tabular-nums">
                  {pillar.index}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-violet-bright">
                  {pillar.stage}
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-paper">
                {pillar.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-mute">
                {pillar.description}
              </p>

              <ul className="mt-7 flex-1 space-y-2.5 border-t border-white/[0.07] pt-6">
                {pillar.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-zinc-300"
                  >
                    <span
                      className="h-1 w-1 shrink-0 rounded-full bg-violet-bright"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-4">
                <Link
                  href={pillar.href}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-paper transition group-hover:text-violet-bright"
                >
                  {pillar.cta}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Transparent Initial Pricing Ledger */}
        <div
          id="pricing"
          className="mt-20 rounded-2xl border border-white/[0.08] bg-ink overflow-hidden"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] px-6 py-7 md:flex-row md:items-end md:px-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute2">
                Initial Engagement Ranges
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
                Transparent starting pricing.
              </h3>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-mute">
              Clear starting ranges for foundational builds. Complex
              applications, e-commerce, and multi-system integrations are scoped
              around your requirements.
            </p>
          </div>

          <div className="divide-y divide-white/[0.07]">
            {INITIAL_PRICING.map((item) => (
              <div
                key={item.id}
                className="grid gap-6 px-6 py-8 transition-colors hover:bg-white/[0.015] md:grid-cols-12 md:items-center md:px-10"
              >
                <div className="md:col-span-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute2">
                    {item.stage}
                  </span>
                  <h4 className="mt-1.5 font-display text-xl font-semibold text-paper">
                    {item.service}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-mute">
                    {item.summary}
                  </p>
                </div>

                <ul className="space-y-2 md:col-span-5">
                  {item.includes.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-violet-bright"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col items-start justify-between gap-3 md:col-span-3 md:items-end md:text-right">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-mute2">
                      Starting from
                    </span>
                    <span className="mt-1 block font-display text-xl font-semibold text-paper tabular-nums sm:text-2xl">
                      {item.range}
                    </span>
                  </div>
                  <Link
                    href={`/contact?service=${encodeURIComponent(item.service)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-bright transition hover:text-paper"
                  >
                    Enquire for this scope
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] bg-surface px-6 py-5 sm:flex-row sm:items-center md:px-10">
            <p className="text-xs leading-relaxed text-mute">
              Need a custom web application, e-commerce build, analytics setup,
              or combined digital + AI system?
            </p>
            <Link
              href="/contact?service=Custom%20Requirements"
              className="group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2 text-xs font-medium text-paper transition hover:border-white/30 hover:bg-white/[0.07]"
            >
              Request Custom Quote
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
