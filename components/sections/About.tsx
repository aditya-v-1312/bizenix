"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const stats = [
  {
    number: 2,
    suffix: "",
    label: "Degrees",
  },
  {
    number: 5,
    suffix: "+",
    label: "Professional Experiences",
  },
  {
    number: 5,
    suffix: "+",
    label: "Projects Built",
  },
  {
    number: 1,
    suffix: "",
    label: "Startup Founded",
  },
];

export default function About() {
  return (
    <section className="relative py-40 bg-[#050505] overflow-hidden">
      {/* Background Glow */}

      <div className="absolute left-0 top-0 w-[500px] h-[500px] bg-purple-600/10 blur-[180px] rounded-full" />

      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-violet-600/10 blur-[180px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-5xl"
        >
          <p className="uppercase tracking-[0.35em] text-purple-400 mb-6">
            Our Philosophy
          </p>

          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight text-white">
            We don't just build
            <span className="block text-purple-400">websites.</span>
            We build
            <span className="block">digital businesses.</span>
          </h2>

          <p className="mt-10 text-zinc-400 text-xl leading-relaxed max-w-3xl">
            At BIZENIX, every project starts with understanding your vision. We
            combine design, development, branding and AI to create digital
            experiences that don't just look premium, they help businesses grow,
            build trust and convert visitors into customers.
          </p>
        </motion.div>

        {/* Stats */}

        <div className="grid md:grid-cols-4 gap-8 mt-24">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.1,
              }}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              className="
              group
              rounded-3xl
              border
              border-white/10
              bg-white/[0.03]
              backdrop-blur-xl
              p-8
              text-center
              hover:border-purple-500/40
              hover:shadow-[0_0_50px_rgba(124,58,237,.25)]
              transition-all
              duration-500
              "
            >
              <h3 className="text-5xl font-black text-purple-400">
                <AnimatedCounter end={stat.number} suffix={stat.suffix} />
              </h3>

              <p className="mt-4 text-zinc-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
