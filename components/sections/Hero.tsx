"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { SITE } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

const STAGES_STRIP = [
  { num: "01", label: "BIZENIX Digital", status: "Available" },
  { num: "02", label: "BIZENIX Intelligence", status: "Active Focus" },
  { num: "03", label: "Enterprise OS", status: "Long-Term Vision" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-ink pt-28 pb-10 sm:pt-36 md:pt-40"
    >
      {/* Subtle architectural grid & single soft top light */}
      <div
        className="pointer-events-none absolute inset-0 bg-architectural opacity-[0.45] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_30%,#000_20%,transparent_80%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-radial-accent"
        aria-hidden="true"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 text-center py-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-mute"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-violet-bright" aria-hidden="true" />
          <span>{SITE.descriptor}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl font-semibold leading-[1.04] tracking-tightest2 text-paper sm:text-6xl lg:text-[72px]"
        >
          Intelligence for the{" "}
          <span className="text-zinc-400">Next Era of Business.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 max-w-2xl text-balance text-base leading-relaxed text-mute sm:text-lg md:text-[19px]"
        >
          We build digital experiences, intelligent systems, and AI-powered
          solutions that help businesses work smarter, move faster, and grow
          further.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
        >
          <Link
            href="/contact"
            onClick={() =>
              trackEvent("cta_click", {
                cta_label: "Start a Project",
                cta_location: "hero",
                destination: "/contact",
              })
            }
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-paper px-7 py-3.5 text-sm font-medium text-ink transition hover:bg-zinc-200 sm:w-auto"
          >
            Start a Project
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <Link
            href="#what-we-do"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-7 py-3.5 text-sm font-medium text-paper transition hover:border-white/30 hover:bg-white/[0.06] sm:w-auto"
          >
            Explore What We Do
            <ArrowDown
              className="h-4 w-4 text-mute transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-paper"
              aria-hidden="true"
            />
          </Link>
        </motion.div>
      </div>

      {/* Bottom Three-Stage Architecture Strip (in flow — never overlaps mobile stats) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-12"
      >
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3">
          {STAGES_STRIP.map((stage, idx) => (
            <Link
              key={stage.num}
              href={idx === 2 ? "#vision" : "#what-we-do"}
              className="group flex items-center justify-between bg-ink px-5 py-4 transition-colors duration-200 hover:bg-surface"
            >
              <div className="flex items-center gap-3.5">
                <span className="font-mono text-xs text-mute2 tabular-nums">
                  {stage.num}
                </span>
                <span className="text-sm font-medium text-paper">
                  {stage.label}
                </span>
              </div>
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                  idx === 0
                    ? "text-emerald-400/90"
                    : idx === 1
                    ? "text-violet-bright"
                    : "text-mute2"
                }`}
              >
                {stage.status}
              </span>
            </Link>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
