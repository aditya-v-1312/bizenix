"use client";

import { motion } from "framer-motion";
import {
  Search,
  Lightbulb,
  PenTool,
  Code2,
  Rocket,
  TrendingUp,
} from "lucide-react";

const process = [
  {
    number: "01",
    title: "Discovery",
    icon: Search,
    description:
      "Understanding your business, goals and audience before writing a single line of code.",
  },
  {
    number: "02",
    title: "Strategy",
    icon: Lightbulb,
    description:
      "Planning the structure, user experience and technology that best fits your business.",
  },
  {
    number: "03",
    title: "Design",
    icon: PenTool,
    description:
      "Crafting premium interfaces that are modern, clean and conversion-focused.",
  },
  {
    number: "04",
    title: "Development",
    icon: Code2,
    description:
      "Building fast, scalable websites using modern technologies like Next.js and React.",
  },
  {
    number: "05",
    title: "Launch",
    icon: Rocket,
    description:
      "Deploying your website with performance, SEO and security fully optimized.",
  },
  {
    number: "06",
    title: "Growth",
    icon: TrendingUp,
    description:
      "Helping you grow through maintenance, analytics, marketing and continuous improvements.",
  },
];

export default function Process() {
  return (
    <section className="relative py-36 bg-black overflow-hidden">
      {/* Background Glow */}

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-purple-600/5 blur-[180px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-24"
        >
          <p className="uppercase tracking-[0.35em] text-purple-400 mb-4">
            Our Process
          </p>

          <h2 className="text-5xl md:text-6xl font-black text-white">
            From Idea
            <span className="block text-purple-400">To Reality.</span>
          </h2>

          <p className="max-w-3xl mx-auto mt-8 text-zinc-400 text-lg leading-relaxed">
            Every successful project follows a clear process. We combine
            strategy, design and technology to create digital experiences that
            help businesses grow.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}

          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500 via-purple-400/40 to-transparent hidden md:block" />

          <div className="space-y-12">
            {process.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{
                    opacity: 0,
                    x: -40,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.12,
                    duration: 0.6,
                  }}
                  className="relative flex flex-col md:flex-row gap-8 items-start"
                >
                  {/* Icon */}

                  <div className="relative z-20">
                    <div className="w-16 h-16 rounded-full bg-purple-600 flex items-center justify-center shadow-[0_0_35px_rgba(124,58,237,.5)]">
                      <Icon className="text-white" size={28} />
                    </div>
                  </div>

                  {/* Card */}

                  <div
                    className="
                    flex-1
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/[0.03]
                    backdrop-blur-xl
                    p-8
                    hover:border-purple-500/40
                    hover:shadow-[0_0_40px_rgba(124,58,237,.18)]
                    transition
                    duration-500
                  "
                  >
                    <p className="text-purple-400 font-semibold tracking-widest">
                      STEP {step.number}
                    </p>

                    <h3 className="text-3xl font-bold text-white mt-3">
                      {step.title}
                    </h3>

                    <p className="text-zinc-400 mt-5 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
