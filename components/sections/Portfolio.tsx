"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

const projects = [
  {
    title: "BIZENIX Platform",
    category: "Digital Growth Studio",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    description:
      "Premium agency website showcasing web development, branding and AI solutions.",
    tech: ["Next.js", "Tailwind", "Framer Motion"],
  },

  {
    title: "Smart Attendance Tracker",
    category: "Education",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    description:
      "AI powered attendance management system built for educational institutions.",
    tech: ["Python", "Streamlit", "SQL"],
  },

  {
    title: "Urban Waste Management",
    category: "Research",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
    description: "Data driven research project analysing urban waste systems.",
    tech: ["Power BI", "Excel", "Research"],
  },

  {
    title: "Logistics Dashboard",
    category: "Analytics",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978",
    description:
      "Business intelligence dashboard for logistics performance tracking.",
    tech: ["Power BI", "SQL", "Analytics"],
  },

  {
    title: "Python Algorithms",
    category: "Development",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
    description:
      "Collection of optimized Python algorithms and data structure implementations.",
    tech: ["Python", "Git", "Algorithms"],
  },
];

export default function Portfolio() {
  return (
    <section className="py-36 bg-[#060606]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[0.4em] text-purple-400 mb-4">
            Selected Work
          </p>

          <h2 className="text-6xl font-black text-white">
            Projects that
            <span className="text-purple-400"> Matter.</span>
          </h2>

          <p className="mt-8 text-zinc-400 max-w-3xl mx-auto text-lg">
            Every project is crafted with attention to detail, performance and
            exceptional user experience.
          </p>
        </motion.div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.1,
              }}
              className="group overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.03]"
            >
              <div className="grid lg:grid-cols-2">
                <div className="relative overflow-hidden h-[420px]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>

                <div className="p-12 flex flex-col justify-center">
                  <p className="uppercase tracking-[0.25em] text-purple-400 text-sm">
                    {project.category}
                  </p>

                  <h3 className="text-4xl font-bold text-white mt-4">
                    {project.title}
                  </h3>

                  <p className="text-zinc-400 mt-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-3 mt-8">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-5 mt-10">
                    <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold hover:scale-105 transition">
                      View Project
                      <ArrowUpRight size={18} />
                    </button>

                    <button className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white hover:border-purple-500 transition">
                      <Github size={18} />
                      GitHub
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
