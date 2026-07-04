"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function BrandingPage() {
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
            BRAND IDENTITY
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="max-w-5xl text-5xl md:text-7xl font-black leading-tight"
          >
            Brands People
            <br />
            Remember.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-8 max-w-3xl text-xl leading-relaxed text-zinc-400"
          >
            Great branding is more than a logo. It's how your audience remembers
            you, trusts you and chooses you over everyone else.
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
              Build My Brand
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
      {/* ================= WHY BRANDING ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-20 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
              WHY BRANDING MATTERS
            </p>

            <h2 className="mt-5 text-4xl md:text-6xl font-black leading-tight">
              People Don't
              <br />
              Buy Products.
              <br />
              They Buy Trust.
            </h2>

            <p className="mt-8 text-lg leading-8 text-zinc-400">
              Your brand is often the first impression customers have of your
              business. Strong branding builds credibility, creates recognition
              and helps you stand out in a crowded market.
            </p>

            <p className="mt-6 text-lg leading-8 text-zinc-400">
              At BIZENIX, we create identities that tell your story, communicate
              your values and leave a lasting impression.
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
              "Build instant credibility",
              "Create a memorable identity",
              "Stand out from competitors",
              "Increase customer trust",
              "Support long-term business growth",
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
      {/* ================= WHAT WE CREATE ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            WHAT WE CREATE
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            Building Brands
            <br />
            With Purpose.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            Every brand is different. We create identities that are memorable,
            consistent and designed to connect with the people you want to
            reach.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {[
            "Brand Strategy",
            "Logo Design",
            "Visual Identity",
            "Brand Guidelines",
            "Marketing Assets",
            "Brand Refresh",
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
      {/* ================= BRAND PROCESS ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            OUR PROCESS
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            A Brand Built
            <br />
            With Intention.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            We don't jump straight into design. Every successful brand begins
            with understanding the business behind it.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              number: "01",
              title: "Discover",
              description: "Learn about your business, audience and goals.",
            },
            {
              number: "02",
              title: "Strategize",
              description:
                "Develop a unique positioning and creative direction.",
            },
            {
              number: "03",
              title: "Design",
              description:
                "Create logos, colours, typography and brand assets.",
            },
            {
              number: "04",
              title: "Deliver",
              description:
                "Provide a complete identity ready for every platform.",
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
      {/* ================= WHY CHOOSE BIZENIX ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            WHY BIZENIX
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            A Brand That
            <br />
            Grows With You.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            Great branding isn't just about looking professional. It's about
            creating consistency, recognition and trust across every customer
            interaction.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {[
            "Unique identity tailored to your business",
            "Consistent visual language across every platform",
            "Designed for both digital and print",
            "Scalable branding that grows with your company",
            "Clear brand guidelines for future consistency",
            "Creative direction focused on business goals",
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
              q: "Do I only get a logo?",
              a: "No. We build complete brand identities including colours, typography, brand guidelines and supporting assets.",
            },
            {
              q: "Can you redesign my existing brand?",
              a: "Absolutely. Whether you need a refresh or a complete rebrand, we'll create a modern identity that reflects your business.",
            },
            {
              q: "Will my branding work across social media and print?",
              a: "Yes. Every branding package is designed to remain consistent across digital platforms, print material and future marketing campaigns.",
            },
            {
              q: "How long does branding take?",
              a: "Most branding projects are completed within 2–4 weeks depending on the scope of work.",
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
      {/* ================= CTA ================= */}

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
              LET'S BUILD YOUR BRAND
            </p>

            <h2 className="mt-6 text-4xl md:text-6xl font-black leading-tight">
              Ready to Build
              <br />A Brand That Lasts?
            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-zinc-400">
              Whether you're launching a new business or refreshing an existing
              one, let's create a brand identity that people recognise, trust
              and remember.
            </p>

            <div className="mt-12 flex flex-wrap justify-center gap-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-black transition hover:scale-105"
              >
                Start Your Brand
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/services"
                className="rounded-full border border-white/10 px-8 py-4 font-semibold transition hover:border-purple-500"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
