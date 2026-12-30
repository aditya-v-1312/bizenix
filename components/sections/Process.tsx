"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/site";

export default function Process() {
  return (
    <section
      id="process"
      className="border-t border-white/[0.08] bg-ink py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright">
            How We Work
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-tighter2 text-paper sm:text-5xl">
            Structured execution from day one.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-mute">
            A straightforward five-stage rhythm built for clarity—whether we are
            launching your first website or automating an internal workflow.
          </p>
        </div>

        {/* Desktop horizontal connected sequence / Mobile vertical */}
        <div className="relative mt-16">
          <div
            className="pointer-events-none absolute top-[18px] left-0 right-0 hidden h-px bg-white/[0.1] lg:block"
            aria-hidden="true"
          />

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex flex-col"
              >
                <div className="relative z-10 flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-ink font-mono text-xs text-violet-bright tabular-nums">
                    {step.index}
                  </span>
                  {i < PROCESS_STEPS.length - 1 && (
                    <span
                      className="hidden h-px flex-1 bg-white/[0.06] md:block lg:hidden"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-paper">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-mute">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
