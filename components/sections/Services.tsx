"use client";

import {
  Globe,
  Palette,
  BarChart3,
  Bot,
  LineChart,
  Rocket,
  ArrowUpRight,
} from "lucide-react";

import { motion } from "framer-motion";

const services = [
  {
    title: "Website Development",
    icon: Globe,
    description:
      "Modern, lightning-fast websites built with Next.js, React and the latest technologies.",
  },
  {
    title: "Brand Identity",
    icon: Palette,
    description:
      "Create memorable brands through premium UI/UX, visual identity and design systems.",
  },
  {
    title: "Digital Marketing",
    icon: BarChart3,
    description:
      "SEO, Meta Ads, Google Ads and marketing strategies that generate measurable growth.",
  },
  {
    title: "AI Automation",
    icon: Bot,
    description:
      "Smart automations, AI assistants and workflows that save time and scale businesses.",
  },
  {
    title: "Business Analytics",
    icon: LineChart,
    description:
      "Transform raw data into dashboards and actionable insights for smarter decisions.",
  },
  {
    title: "Growth Strategy",
    icon: Rocket,
    description:
      "Helping startups and businesses grow with scalable digital solutions.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden py-36 bg-black text-white"
    >
      {/* Background Glow */}

      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-600/10 blur-[140px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-violet-500/10 blur-[140px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[0.4em] text-purple-400 mb-4">
            Services
          </p>

          <h2 className="text-5xl md:text-6xl font-black">
            We Build Digital
            <span className="block text-purple-400">Experiences.</span>
          </h2>

          <p className="max-w-3xl mx-auto mt-8 text-zinc-400 text-lg leading-relaxed">
            From premium websites to AI-powered solutions, BIZENIX helps
            businesses establish a powerful digital presence that converts
            visitors into customers.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.6,
                }}
                whileHover={{
                  y: -8,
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
                {/* Hover Glow */}

                <div
                  className="
                absolute
                inset-0
                opacity-0
                group-hover:opacity-100
                transition
                duration-500
                bg-gradient-to-br
                from-purple-600/10
                to-transparent
                "
                />

                <div className="relative z-10">
                  <div
                    className="
                  inline-flex
                  w-16
                  h-16
                  items-center
                  justify-center
                  rounded-2xl
                  bg-purple-600/10
                  border
                  border-purple-500/20
                  mb-8
                  group-hover:rotate-6
                  transition
                  duration-500
                  "
                  >
                    <Icon className="w-8 h-8 text-purple-400" />
                  </div>

                  <h3 className="text-2xl font-bold">{service.title}</h3>

                  <p className="mt-5 text-zinc-400 leading-relaxed">
                    {service.description}
                  </p>

                  <button
                    className="
                  mt-8
                  inline-flex
                  items-center
                  gap-2
                  text-purple-400
                  font-semibold
                  group-hover:gap-4
                  transition-all
                  "
                  >
                    Learn More
                    <ArrowUpRight size={18} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
