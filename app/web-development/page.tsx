"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function WebDevelopmentPage() {
  return (
    <main className="bg-black text-white">
      {/* ================= HERO ================= */}

      <section className="relative overflow-hidden min-h-screen flex items-center">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-purple-700/20 blur-[180px]" />
        <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-violet-600/10 blur-[180px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-32">
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="uppercase tracking-[0.35em] text-purple-400 text-sm mb-6"
          >
            WEB DEVELOPMENT
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="max-w-5xl text-5xl md:text-7xl font-black leading-tight"
          >
            Websites Built
            <br />
            For Growth,
            <span className="text-purple-400"> Not Just Looks.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-8 max-w-3xl text-xl leading-relaxed text-zinc-400"
          >
            We create premium, high-performance websites that are fast,
            responsive, SEO-friendly and designed to turn visitors into
            customers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="mt-12 flex flex-wrap gap-5"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-black transition hover:scale-105"
            >
              Start Your Project
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/services"
              className="rounded-full border border-white/10 px-8 py-4 font-semibold transition hover:border-purple-500"
            >
              All Services
            </Link>
          </motion.div>
        </div>
      </section>
      {/* ================= WHY A WEBSITE ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-20 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
              WHY IT MATTERS
            </p>

            <h2 className="mt-5 text-4xl md:text-6xl font-black leading-tight">
              Your Website Is
              <br />
              Your First Impression.
            </h2>

            <p className="mt-8 text-lg leading-8 text-zinc-400">
              Today, your website is often the first interaction someone has
              with your business. A slow, outdated or confusing experience can
              cost you valuable customers before you've even had a chance to
              speak with them.
            </p>

            <p className="mt-6 text-lg leading-8 text-zinc-400">
              At BIZENIX, we build websites that are fast, modern, responsive
              and designed to create trust from the very first click.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid gap-6"
          >
            {[
              "Responsive on every device",
              "Lightning-fast performance",
              "SEO-ready architecture",
              "Designed to convert visitors",
              "Easy to scale as you grow",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-8 py-6"
              >
                <div className="flex items-center gap-4">
                  <div className="h-3 w-3 rounded-full bg-purple-500" />

                  <h3 className="text-lg font-semibold">{item}</h3>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
      {/* ================= WHAT WE BUILD ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            WHAT WE BUILD
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            Websites Built
            <br />
            Around Your Business.
          </h2>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {[
            "Business Websites",
            "Startup Websites",
            "Landing Pages",
            "Portfolio Websites",
            "Corporate Websites",
            "Custom Web Solutions",
          ].map((service, index) => (
            <motion.div
              key={service}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
            >
              <div className="mb-8 text-purple-400">0{index + 1}</div>

              <h3 className="text-2xl font-bold">{service}</h3>
            </motion.div>
          ))}
        </div>
      </section>
      {/* ================= DEVELOPMENT PROCESS ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            OUR PROCESS
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            From Idea
            <br />
            To Launch.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            Every successful website follows a clear process. We keep things
            transparent, collaborative and focused on delivering results.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              number: "01",
              title: "Discovery",
              description:
                "Understanding your business, goals, audience and project requirements.",
            },
            {
              number: "02",
              title: "Design",
              description:
                "Crafting intuitive layouts and premium interfaces that reflect your brand.",
            },
            {
              number: "03",
              title: "Development",
              description:
                "Building a fast, secure and scalable website using modern technologies.",
            },
            {
              number: "04",
              title: "Launch",
              description:
                "Testing, deploying and supporting your website after it goes live.",
            },
          ].map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
            >
              <div className="text-purple-400 font-semibold">{step.number}</div>

              <h3 className="mt-5 text-2xl font-bold">{step.title}</h3>

              <p className="mt-5 leading-8 text-zinc-400">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </section>
      {/* ================= TECHNOLOGY ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            TECHNOLOGY
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            Built Using
            <br />
            Modern Technologies.
          </h2>
        </div>

        <div className="mt-20 grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {[
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Framer Motion",
            "Node.js",
            "Vercel",
            "Responsive Design",
          ].map((tech, index) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center font-semibold"
            >
              {tech}
            </motion.div>
          ))}
        </div>
      </section>
      {/* ================= WHY CHOOSE US ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            WHY CHOOSE BIZENIX
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            Websites Built
            <br />
            To Deliver Results.
          </h2>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {[
            "Custom design tailored to your business",
            "Fast loading & SEO-ready websites",
            "Fully responsive on every device",
            "Scalable architecture for future growth",
            "Clean code & modern development practices",
            "Post-launch support and maintenance",
          ].map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
            >
              <div className="flex items-center gap-4">
                <div className="h-3 w-3 rounded-full bg-purple-500" />

                <p className="text-lg font-medium">{item}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      {/* ================= FAQ ================= */}

      <section className="mx-auto max-w-5xl px-6 py-28">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            FAQ
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            Frequently Asked
            <br />
            Questions
          </h2>
        </div>

        <div className="mt-16 space-y-6">
          {[
            {
              q: "How long does it take?",
              a: "Most websites are completed within 2–6 weeks depending on complexity.",
            },
            {
              q: "Will my website work on mobile?",
              a: "Absolutely. Every website is fully responsive across desktops, tablets and phones.",
            },
            {
              q: "Can I update the website later?",
              a: "Yes. We build websites that can grow with your business.",
            },
            {
              q: "Do you provide hosting?",
              a: "Yes. We can assist with hosting, domains and deployment.",
            },
          ].map((faq, index) => (
            <motion.div
              key={faq.q}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
            >
              <h3 className="text-xl font-semibold">{faq.q}</h3>

              <p className="mt-4 leading-8 text-zinc-400">{faq.a}</p>
            </motion.div>
          ))}
        </div>
      </section>
      <section className="px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-6xl overflow-hidden rounded-[40px] border border-white/10 bg-white/[0.03] px-8 py-24 text-center md:px-20"
        >
          {/* Background Glow */}

          <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-purple-600/20 blur-[140px]" />

          <div className="relative z-10">
            <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
              LET'S BUILD TOGETHER
            </p>

            <h2 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
              Ready to Build
              <br />
              Your Website?
            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-zinc-400">
              Whether you're launching a startup, refreshing your online
              presence or scaling an established business, let's build a website
              that works as hard as you do.
            </p>

            <div className="mt-12 flex flex-wrap justify-center gap-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-black transition hover:scale-105"
              >
                Start a Project
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/founder"
                className="rounded-full border border-white/10 px-8 py-4 font-semibold transition hover:border-purple-500"
              >
                Meet the Founder
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
