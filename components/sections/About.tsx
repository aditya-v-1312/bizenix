"use client";

import { motion } from "framer-motion";
import { Globe2, Palette, TrendingUp, Cpu } from "lucide-react";

const PILLARS = [
  {
    icon: Globe2,
    title: "Websites",
    copy: "Fast, modern builds engineered for conversion — not just good looks.",
  },
  {
    icon: Palette,
    title: "Branding",
    copy: "Identity systems that make a business instantly recognizable.",
  },
  {
    icon: TrendingUp,
    title: "Marketing",
    copy: "SEO and growth strategy that compounds instead of plateauing.",
  },
  {
    icon: Cpu,
    title: "AI & Automation",
    copy: "Dashboards and workflows that remove hours of manual work.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function About() {
  return (
    <section id="about" className="relative px-6 py-32 sm:py-40">
      <div className="mx-auto max-w-5xl">
        {/* Eyebrow + heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-violet-bright"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-violet-bright" />
          About BIZENIX
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tightest2 sm:text-5xl lg:text-6xl"
        >
          Not a web agency.{" "}
          <span className="bg-gradient-to-r from-violet-bright to-violet bg-clip-text text-transparent">
            A digital growth studio.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-2xl text-balance text-lg leading-relaxed text-mute"
        >
          Most agencies stop at delivery. BIZENIX treats a website as the
          starting point — every project is built to be designed, launched,
          marketed and improved as one continuous system, so the businesses
          we work with keep compounding long after handoff.
        </motion.p>

        {/* Pillars */}
        <div className="mt-20 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {PILLARS.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-10%" }}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative overflow-hidden rounded-xl2 border border-white/[0.08] bg-white/[0.02] p-8 transition-colors duration-300 hover:border-violet/40"
              >
                {/* Hover glow */}
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet/0 blur-3xl transition-all duration-500 group-hover:bg-violet/25" />

                <div className="relative flex h-11 w-11 items-center justify-center rounded-lg bg-violet/10 text-violet-bright transition-colors duration-300 group-hover:bg-violet/20">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="relative mt-5 font-display text-xl font-semibold">
                  {pillar.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-mute">
                  {pillar.copy}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
