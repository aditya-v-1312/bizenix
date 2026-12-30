"use client";

import { motion } from "framer-motion";
import { BIZENIX_STAGES } from "@/lib/site";

export default function EnterpriseVision() {
  return (
    <section
      id="vision"
      className="relative overflow-hidden border-t border-white/[0.08] bg-surface/50 py-24 md:py-32"
    >
      {/* Restrained radial accent */}
      <div
        className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-violet/[0.06] blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-bright" aria-hidden="true" />
              Long-Term Vision · Roadmap
            </div>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.08] tracking-tighter2 text-paper sm:text-5xl lg:text-6xl">
              Beyond Digital.{" "}
              <span className="text-zinc-400">Into Intelligence.</span>
            </h2>
          </div>

          <p className="text-base leading-relaxed text-mute lg:col-span-5">
            Every project we deliver today builds toward a larger ambition:
            interconnected intelligent systems that help businesses manage,
            automate, and understand their operations from one cohesive
            ecosystem.
          </p>
        </div>

        {/* Three Stages Roadmap */}
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {BIZENIX_STAGES.map((stage, i) => {
            const isVision = stage.statusTone === "vision";
            return (
              <motion.div
                key={stage.stage}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex flex-col rounded-2xl border p-8 ${
                  isVision
                    ? "border-violet/30 bg-ink"
                    : "border-white/[0.08] bg-ink"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-5">
                  <span className="font-mono text-xs text-mute2 uppercase tracking-[0.14em]">
                    {stage.stage}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${
                      stage.statusTone === "active"
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                        : stage.statusTone === "growing"
                        ? "border-violet/35 bg-violet/10 text-violet-bright"
                        : "border-white/15 bg-white/[0.04] text-zinc-300"
                    }`}
                  >
                    {stage.status}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-paper">
                  {stage.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-mute">
                  {stage.summary}
                </p>

                <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.16em] text-mute2">
                  {isVision ? "Potential Future Capabilities" : "Capabilities"}
                </p>

                <ul className="mt-3.5 space-y-2.5">
                  {stage.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <span
                        className={`mt-2 h-1 w-1 shrink-0 rounded-full ${
                          isVision ? "bg-zinc-500" : "bg-violet-bright"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                {isVision && (
                  <p className="mt-7 border-t border-white/[0.07] pt-4 text-xs leading-relaxed text-mute2">
                    Transparency note: BIZENIX Enterprise OS is our long-term
                    product direction and is not currently available for
                    purchase. Today, clients engage us for Stage 1 and Stage 2
                    services.
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
