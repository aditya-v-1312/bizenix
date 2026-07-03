"use client";

import { motion } from "framer-motion";
import { ArrowRight, Compass, ChevronDown } from "lucide-react";
import HeroBackground from "./HeroBackground";
import MagneticButton from "@/components/ui/MagneticButton";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const HEADLINE_WORDS = ["Building", "Digital", "Businesses."];

const STATS = [
  { value: 5, suffix: "+", label: "Projects Completed" },
  { value: 2, suffix: "+", label: "Years of Experience" },
  { value: 5, suffix: "+", label: "Clients Served" },
  { value: 2, suffix: "+", label: "Years Learning" },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const wordReveal = {
  hidden: { y: "110%", opacity: 0 },
  show: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center px-6"
    >
      <HeroBackground />

      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-mute"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-violet-bright" />
          Digital Growth Studio
        </motion.div>

        {/* Headline — assembles in word by word */}
        <motion.h1
          variants={container}
          initial="hidden"
          animate="show"
          className="font-display text-[13vw] font-semibold leading-[0.95] tracking-tightest2 sm:text-[9vw] lg:text-[6.2vw]"
        >
          {HEADLINE_WORDS.map((word) => (
            <span
              key={word}
              className="inline-block overflow-hidden pb-2 pr-[0.22em] align-top"
            >
              <motion.span
                variants={wordReveal}
                className={
                  word === "Businesses."
                    ? "inline-block bg-gradient-to-r from-violet-bright to-violet bg-clip-text text-transparent"
                    : "inline-block"
                }
              >
                {word}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-xl text-balance text-lg text-mute sm:text-xl"
        >
          We design, build and grow digital experiences through websites,
          branding, marketing and AI.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <MagneticButton href="#contact" variant="primary">
            Start a Project
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </MagneticButton>
          <MagneticButton href="#portfolio" variant="ghost">
            <Compass className="h-4 w-4" />
            View Portfolio
          </MagneticButton>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 grid w-full max-w-3xl grid-cols-2 gap-x-6 gap-y-10 border-t border-white/[0.08] pt-10 sm:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <AnimatedCounter
                end={stat.value}
                suffix={stat.suffix}
                className="font-display text-3xl font-semibold text-paper sm:text-4xl"
              />
              <span className="mt-2 text-center font-mono text-[11px] uppercase tracking-widest text-mute2">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { duration: 1, delay: 2 },
          y: { duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 2 },
        }}
        className="absolute bottom-8 z-10 flex flex-col items-center gap-1 text-mute2"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">
          Scroll
        </span>
        <ChevronDown className="h-4 w-4" />
      </motion.div>
    </section>
  );
}
