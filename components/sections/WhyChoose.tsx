"use client";

import {
  Rocket,
  Palette,
  Smartphone,
  Search,
  Bot,
  ShieldCheck,
} from "lucide-react";

import { motion } from "framer-motion";

const features = [
  {
    title: "Fast Delivery",
    icon: Rocket,
    description:
      "Efficient workflows and modern technologies ensure your project launches on time without compromising quality.",
  },
  {
    title: "Premium Design",
    icon: Palette,
    description:
      "Minimal, modern and visually stunning interfaces designed to impress your customers from the first interaction.",
  },
  {
    title: "Fully Responsive",
    icon: Smartphone,
    description:
      "Every website is optimized for desktop, tablet and mobile to provide a flawless experience everywhere.",
  },
  {
    title: "SEO Optimized",
    icon: Search,
    description:
      "Built with performance, accessibility and search engines in mind so your business can be discovered.",
  },
  {
    title: "AI Powered",
    icon: Bot,
    description:
      "From AI automation to intelligent business tools, we help businesses work smarter and scale faster.",
  },
  {
    title: "Long-Term Support",
    icon: ShieldCheck,
    description:
      "Our relationship doesn't end at launch. We provide continuous improvements and technical support.",
  },
];

export default function WhyChoose() {
  return (
    <section className="relative py-36 bg-[#050505] overflow-hidden">
      {/* Background Glow */}

      <div className="absolute -left-32 top-0 w-[450px] h-[450px] bg-purple-600/10 blur-[140px] rounded-full" />

      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-violet-500/10 blur-[160px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[0.35em] text-purple-400 mb-4">
            Why Choose Us
          </p>

          <h2 className="text-5xl md:text-6xl font-black text-white">
            More Than Just
            <span className="block text-purple-400">Another Agency.</span>
          </h2>

          <p className="max-w-3xl mx-auto mt-8 text-zinc-400 text-lg leading-relaxed">
            We don't just build websites. We create digital experiences that
            help businesses grow, connect and leave a lasting impression.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.6,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/[0.03]
                  backdrop-blur-xl
                  p-8
                  transition-all
                  duration-500
                  hover:border-purple-500/40
                  hover:shadow-[0_0_50px_rgba(124,58,237,.25)]
                "
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-purple-600/10 to-transparent" />

                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-8 group-hover:rotate-6 transition duration-500">
                    <Icon className="w-8 h-8 text-purple-400" />
                  </div>

                  <h3 className="text-2xl font-bold text-white">
                    {feature.title}
                  </h3>

                  <p className="text-zinc-400 mt-5 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
