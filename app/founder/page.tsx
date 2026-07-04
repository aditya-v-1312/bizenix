"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Linkedin } from "lucide-react";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const stats = [
  {
    number: 5,
    suffix: "+",
    label: "Professional Experiences",
  },
  {
    number: 2,
    suffix: "",
    label: "Degrees",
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

export default function FounderPage() {
  return (
    <main className="bg-black text-white overflow-x-hidden">
      {/* =======================================================
                            HERO
      ======================================================= */}

      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Purple Glow */}

        <div className="absolute -left-40 top-20 w-[500px] h-[500px] rounded-full bg-purple-600/20 blur-[180px]" />

        <div className="absolute right-0 bottom-0 w-[450px] h-[450px] rounded-full bg-violet-600/10 blur-[160px]" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center px-6 relative z-10">
          {/* LEFT */}

          <motion.div
            initial={{
              opacity: 0,
              x: -50,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
          >
            <p className="uppercase tracking-[0.4em] text-purple-400 mb-6">
              Meet the Founder
            </p>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-none">
              Hello,
              <span className="block mt-2">I'm</span>
              <span className="block text-purple-400 mt-4">Aditya</span>
              <span className="block">Chandiramani</span>
            </h1>

            <p className="mt-8 text-2xl text-zinc-300 font-medium">
              Founder • Developer • Digital Strategist
            </p>

            <p className="mt-8 text-zinc-400 text-lg leading-relaxed max-w-xl">
              Building Digital Businesses through technology, design and
              innovation.
            </p>

            <div className="flex flex-wrap gap-5 mt-12">
              <Link
                href="https://linkedin.com/in/adityachandiramani"
                target="_blank"
                className="group inline-flex items-center gap-3 rounded-full bg-white text-black px-8 py-4 font-semibold transition hover:scale-105"
              >
                <Linkedin size={20} />
                LinkedIn
              </Link>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full border border-white/10 px-8 py-4 hover:border-purple-500 transition"
              >
                Start a Project
                <ArrowRight
                  className="group-hover:translate-x-1 transition"
                  size={18}
                />
              </Link>
            </div>
          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{
              opacity: 0,
              x: 60,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.9,
            }}
            className="flex justify-center"
          >
            <div className="relative w-[420px] h-[580px] mx-auto">
              <div className="absolute inset-0 bg-purple-500/20 blur-3xl rounded-[40px]" />

              <Image
                src="/profile.JPEG"
                alt="Aditya Chandiramani"
                fill
                className="rounded-[40px] object-cover object-top relative z-10 border border-white/10"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* =======================================================
                           STORY
      ======================================================= */}

      <section className="py-40">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.8,
            }}
          >
            <p className="uppercase tracking-[0.35em] text-purple-400 mb-6">
              Why BIZENIX?
            </p>

            <h2 className="text-5xl md:text-7xl font-black leading-tight">
              I didn't start
              <span className="block text-purple-400">BIZENIX</span>
              to build websites.
            </h2>

            <p className="mt-12 text-xl text-zinc-400 leading-relaxed">
              I started BIZENIX because I noticed something surprisingly common.
              Great businesses often have incredible ideas, exceptional products
              and passionate founders— yet they struggle to communicate their
              value online.
            </p>

            <p className="mt-8 text-xl text-zinc-400 leading-relaxed">
              A website shouldn't simply exist. It should inspire confidence. It
              should tell a story. It should convert visitors into customers. It
              should become a growth engine.
            </p>

            <p className="mt-8 text-xl text-zinc-400 leading-relaxed">
              That's the philosophy behind BIZENIX. Every project is built with
              a single objective: creating digital experiences that help
              businesses stand out, build trust and grow with confidence.
            </p>
          </motion.div>
        </div>
      </section>
      {/* =======================================================
                           MY JOURNEY
      ======================================================= */}

      <section className="relative py-40 overflow-hidden">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-purple-600/5 blur-[180px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-24"
          >
            <p className="uppercase tracking-[0.35em] text-purple-400 mb-5">
              My Journey
            </p>

            <h2 className="text-5xl md:text-7xl font-black">
              Every Experience
              <span className="block text-purple-400">Built The Next One.</span>
            </h2>

            <p className="max-w-3xl mx-auto mt-8 text-zinc-400 text-xl">
              Every internship, every project and every challenge contributed to
              building the vision that eventually became BIZENIX.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {[
              {
                year: "2024",
                title: "Bachelor of Computer Applications",
                company: "Navrachana University",
              },

              {
                year: "2025",
                title: "Data Analyst",
                company: "SkillFied Mentor",
              },

              {
                year: "2025",
                title: "Data Analyst Intern",
                company: "BONAF",
              },

              {
                year: "2025",
                title: "Logistics Intern",
                company: "SoCoTrans Congo",
              },

              {
                year: "2025",
                title: "B.Sc. Management & Data Science",
                company: "IIT Madras",
              },

              {
                year: "2025",
                title: "Founded BIZENIX",
                company: "Building Digital Businesses",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -8,
                }}
                className="
                group
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                backdrop-blur-xl
                p-8
                hover:border-purple-500/40
                hover:shadow-[0_0_50px_rgba(124,58,237,.25)]
                transition-all
                duration-500
                "
              >
                <p className="text-purple-400 text-sm tracking-[0.3em] uppercase">
                  {item.year}
                </p>

                <h3 className="text-3xl font-bold mt-4">{item.title}</h3>

                <p className="text-zinc-400 mt-4 text-lg">{item.company}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================
                     PROFESSIONAL EXPERIENCE
      ======================================================= */}

      <section className="pb-40">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <p className="uppercase tracking-[0.35em] text-purple-400 mb-5">
              Experience
            </p>

            <h2 className="text-5xl md:text-7xl font-black">
              Building Skills
              <span className="block text-purple-400">Across Industries.</span>
            </h2>
          </motion.div>
          <div className="space-y-8">
            {[
              {
                company: "BIZENIX",
                role: "Founder",
                period: "2025 – Present",
                description:
                  "Building a premium digital growth studio focused on websites, branding, marketing and AI-powered solutions.",
                achievements: [
                  "Building a premium digital-first brand",
                  "Designing scalable systems and workflows",
                  "Helping businesses establish their online presence",
                ],
              },

              {
                company: "SkillFied Mentor",
                role: "Data Analyst",
                period: "2025",
                description:
                  "Worked on analytics, reporting and data-driven decision making while collaborating with cross-functional teams.",

                achievements: [
                  "Built analytical dashboards",
                  "Performed business reporting",
                  "Extracted actionable insights",
                ],
              },

              {
                company: "BONAF",
                role: "Data Analyst Intern",
                period: "2025",
                description:
                  "Worked with datasets, visualization and business intelligence while learning industry practices.",

                achievements: [
                  "Data cleaning",
                  "Visualization",
                  "Business analytics",
                ],
              },

              {
                company: "SoCoTrans Congo",
                role: "Logistics Intern",
                period: "2025",
                description:
                  "Supported logistics operations, documentation and compliance while gaining international exposure.",

                achievements: [
                  "Managed logistics paperwork",
                  "Government boat verification process",
                  "Operational documentation",
                ],
              },
            ].map((job, index) => (
              <motion.div
                key={job.company}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -6,
                }}
                className="
                group
                rounded-[32px]
                border
                border-white/10
                bg-white/[0.03]
                backdrop-blur-xl
                p-10
                hover:border-purple-500/40
                hover:shadow-[0_0_50px_rgba(124,58,237,.18)]
                transition-all
                duration-500
                "
              >
                <div className="flex flex-col lg:flex-row lg:justify-between gap-6">
                  <div>
                    <p className="text-purple-400 uppercase tracking-[0.3em] text-sm">
                      {job.period}
                    </p>

                    <h3 className="text-4xl font-black mt-3">{job.company}</h3>

                    <p className="text-xl text-white/80 mt-2">{job.role}</p>
                  </div>
                </div>

                <p className="text-zinc-400 text-lg leading-relaxed mt-8 max-w-4xl">
                  {job.description}
                </p>

                <div className="grid md:grid-cols-3 gap-4 mt-10">
                  {job.achievements.map((item) => (
                    <div
                      key={item}
                      className="
                      rounded-2xl
                      border
                      border-white/10
                      bg-black/30
                      px-5
                      py-4
                      text-center
                      text-zinc-300
                      "
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* =======================================================
                     CURRENTLY BUILDING
      ======================================================= */}

      <section className="relative py-40 overflow-hidden">
        {/* Background Glow */}

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-purple-600/10 blur-[220px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="uppercase tracking-[0.35em] text-purple-400 mb-6">
              Currently Building
            </p>

            <h2 className="text-6xl md:text-8xl font-black leading-none">
              BIZENIX
            </h2>

            <p className="mt-10 text-2xl text-zinc-300 max-w-4xl leading-relaxed">
              A premium digital growth studio helping ambitious startups,
              businesses and entrepreneurs build, launch and grow through
              exceptional digital experiences.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 xl:grid-cols-5 gap-6 mt-24">
            {[
              "Premium Websites",
              "Brand Identity",
              "Digital Marketing",
              "AI Automation",
              "Business Growth",
            ].map((item, index) => (
              <motion.div
                key={item}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.08,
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
                hover:shadow-[0_0_40px_rgba(124,58,237,.18)]
                transition-all
                duration-500
                "
              >
                <div className="text-4xl mb-5">✦</div>

                <p className="text-lg">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================
                        EDUCATION
      ======================================================= */}

      <section className="pb-40">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <p className="uppercase tracking-[0.35em] text-purple-400 mb-5">
              Education
            </p>

            <h2 className="text-5xl md:text-7xl font-black">
              Learning Never
              <span className="block text-purple-400">Stops.</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              whileHover={{
                y: -8,
              }}
              className="
              rounded-[32px]
              border
              border-white/10
              bg-white/[0.03]
              backdrop-blur-xl
              p-10
              hover:border-purple-500/40
              hover:shadow-[0_0_40px_rgba(124,58,237,.2)]
              transition-all
              duration-500
              "
            >
              <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
                Degree 01
              </p>

              <h3 className="text-4xl font-black mt-4">
                Navrachana University
              </h3>

              <p className="mt-5 text-zinc-300 text-xl">
                Bachelor of Computer Applications
              </p>
            </motion.div>

            <motion.div
              whileHover={{
                y: -8,
              }}
              className="
              rounded-[32px]
              border
              border-white/10
              bg-white/[0.03]
              backdrop-blur-xl
              p-10
              hover:border-purple-500/40
              hover:shadow-[0_0_40px_rgba(124,58,237,.2)]
              transition-all
              duration-500
              "
            >
              <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
                Degree 02
              </p>

              <h3 className="text-4xl font-black mt-4">IIT Madras</h3>

              <p className="mt-5 text-zinc-300 text-xl">
                B.Sc. Management & Data Science
              </p>
            </motion.div>
          </div>
        </div>
      </section>
      {/* =======================================================
                    BEYOND THE RESUME
      ======================================================= */}

      <section className="relative py-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <p className="uppercase tracking-[0.35em] text-purple-400 mb-5">
              Beyond Business
            </p>

            <h2 className="text-5xl md:text-7xl font-black">
              What Drives Me
              <span className="block text-purple-400">Every Day.</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {[
              {
                emoji: "🚀",
                title: "Entrepreneurship",
                text: "Building products, solving real problems and creating meaningful businesses.",
              },
              {
                emoji: "🤖",
                title: "Artificial Intelligence",
                text: "Exploring how AI can automate work, improve decision-making and accelerate growth.",
              },
              {
                emoji: "💡",
                title: "Innovation",
                text: "Always looking for better, faster and smarter ways to build digital experiences.",
              },
              {
                emoji: "📚",
                title: "Continuous Learning",
                text: "Learning never stops. Every project teaches something valuable.",
              },
              {
                emoji: "🤝",
                title: "Community",
                text: "Helping students, founders and businesses grow together.",
              },
              {
                emoji: "🌍",
                title: "Global Mindset",
                text: "Thinking beyond borders and building solutions that scale internationally.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 hover:border-purple-500/40 hover:shadow-[0_0_40px_rgba(124,58,237,.18)] transition-all duration-500"
              >
                <div className="text-5xl mb-6">{item.emoji}</div>

                <h3 className="text-2xl font-bold">{item.title}</h3>

                <p className="mt-5 text-zinc-400 leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* =======================================================
                            SKILLS
      ======================================================= */}

      <section className="pb-40">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-20 text-center"
          >
            <p className="uppercase tracking-[0.35em] text-purple-400 mb-5">
              Skills
            </p>

            <h2 className="text-5xl md:text-7xl font-black">
              The Tools Behind
              <span className="block text-purple-400">Every Project.</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
            {[
              {
                title: "Development",
                skills: ["Next.js", "React", "TypeScript", "Python", "SQL"],
              },
              {
                title: "Business",
                skills: [
                  "Leadership",
                  "Analytics",
                  "Strategy",
                  "Communication",
                ],
              },
              {
                title: "Marketing",
                skills: ["Branding", "SEO", "Content", "Digital Marketing"],
              },
              {
                title: "Tools",
                skills: ["Git", "Figma", "Power BI", "AWS"],
              },
            ].map((group) => (
              <div
                key={group.title}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl"
              >
                <h3 className="text-2xl font-bold mb-6 text-purple-400">
                  {group.title}
                </h3>

                <div className="space-y-4">
                  {group.skills.map((skill) => (
                    <div
                      key={skill}
                      className="rounded-xl bg-black/30 border border-white/10 px-4 py-3 text-zinc-300"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================
                         PHILOSOPHY
      ======================================================= */}

      <section className="py-40 text-center">
        <div className="max-w-5xl mx-auto px-6">
          <p className="uppercase tracking-[0.35em] text-purple-400 mb-8">
            Philosophy
          </p>

          <h2 className="text-6xl md:text-8xl font-black leading-tight">
            Technology
            <span className="block text-purple-400">should empower</span>
            <span className="block">businesses.</span>
          </h2>

          <p className="mt-10 text-xl text-zinc-400 leading-relaxed">
            Every website, every brand and every digital experience should solve
            real business problems. Beautiful design is important. But
            meaningful impact is everything.
          </p>
        </div>
      </section>

      {/* =======================================================
                            CTA
      ======================================================= */}

      <section className="pb-40">
        <div className="max-w-6xl mx-auto px-6">
          <div className="rounded-[40px] border border-white/10 bg-gradient-to-br from-purple-900/30 to-black p-16 text-center">
            <p className="uppercase tracking-[0.35em] text-purple-400 mb-6">
              Let's Build Together
            </p>

            <h2 className="text-5xl md:text-7xl font-black">
              Every great business
              <span className="block text-purple-400">
                starts with a conversation.
              </span>
            </h2>

            <p className="mt-8 text-xl text-zinc-400 max-w-3xl mx-auto">
              Whether you're launching a startup, growing an existing business
              or simply exploring an idea, I'd be happy to hear your story and
              discuss how BIZENIX can help bring it to life.
            </p>

            <div className="flex flex-wrap justify-center gap-5 mt-12">
              <Link
                href="/contact"
                className="rounded-full bg-white text-black px-8 py-4 font-semibold transition hover:scale-105"
              >
                Start a Project
              </Link>

              <Link
                href="/services"
                className="rounded-full border border-white/10 px-8 py-4 hover:border-purple-500 transition"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
