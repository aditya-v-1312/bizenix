"use client";

import { motion } from "framer-motion";

const PILLARS = [
  {
    index: "01",
    title: "Digital Foundation",
    description:
      "Fast, credible websites and web applications that represent your business clearly and convert interest into action.",
  },
  {
    index: "02",
    title: "Operational Automation",
    description:
      "Connected workflows that eliminate repetitive handoffs, reduce manual errors, and free your team for higher-value work.",
  },
  {
    index: "03",
    title: "Practical Intelligence",
    description:
      "AI-powered assistants, agents, and business insights applied where they create measurable operational clarity.",
  },
];

export default function Philosophy() {
  return (
    <section
      id="philosophy"
      className="border-t border-white/[0.08] bg-ink py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column anchor */}
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright">
              Our Philosophy
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mute2">
              Technology should do more than put your business online. It should
              help your business think faster, respond better, and scale with
              less friction.
            </p>
          </div>

          {/* Right column thesis */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <h2 className="font-display text-3xl font-semibold leading-[1.12] tracking-tighter2 text-paper sm:text-4xl lg:text-5xl">
              Businesses Shouldn&rsquo;t Just Operate Digitally.{" "}
              <span className="text-zinc-400">
                They Should Operate Intelligently.
              </span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-relaxed text-mute sm:text-lg">
              Most businesses stop at a static website and disconnected tools.
              BIZENIX brings together modern digital infrastructure, practical
              automation, and applied AI—so your website, workflows, and
              customer communication evolve into a smarter system over time.
            </p>
          </motion.div>
        </div>

        {/* Three compounding pillars */}
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="bg-ink p-8 md:p-9"
            >
              <span className="font-mono text-xs text-mute2 tabular-nums">
                {pillar.index}
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-paper">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
