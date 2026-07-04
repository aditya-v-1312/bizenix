"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function GrowthStrategyPage() {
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
            GROWTH STRATEGY
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="max-w-5xl text-5xl md:text-7xl font-black leading-tight"
          >
            Strategy That
            <br />
            Turns Vision Into
            <span className="text-purple-400"> Growth.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-8 max-w-3xl text-xl leading-relaxed text-zinc-400"
          >
            Sustainable growth doesn't happen by accident. We help businesses
            identify opportunities, overcome challenges and build strategies
            that support long-term success.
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
              Plan My Growth
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/services"
              className="rounded-full border border-white/10 px-8 py-4 font-semibold transition hover:border-purple-500"
            >
              Explore Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ================= WHY STRATEGY ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-20 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
              WHY STRATEGY MATTERS
            </p>

            <h2 className="mt-5 text-4xl md:text-6xl font-black leading-tight">
              Growth Needs
              <br />
              Direction.
            </h2>

            <p className="mt-8 text-lg leading-8 text-zinc-400">
              Every successful business follows a strategy. Without a clear
              direction, even the best ideas can lose momentum. We help define
              practical roadmaps that align your goals with measurable actions.
            </p>

            <p className="mt-6 text-lg leading-8 text-zinc-400">
              Whether you're launching a startup or scaling an established
              company, the right strategy helps you make better decisions with
              confidence.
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
              "Define clear business goals",
              "Identify new growth opportunities",
              "Reduce uncertainty",
              "Improve decision making",
              "Build sustainable long-term success",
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
      {/* ================= WHAT WE HELP WITH ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            WHAT WE HELP WITH
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            Strategic Thinking
            <br />
            For Sustainable Growth.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            Every business faces different challenges. We help identify the
            opportunities that matter most and build practical strategies to
            achieve measurable growth.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {[
            "Business Growth Planning",
            "Market Research",
            "Customer Journey Mapping",
            "Sales Strategy",
            "Business Consulting",
            "Scaling Roadmaps",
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

      {/* ================= OUR PROCESS ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            OUR PROCESS
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            Strategy Built
            <br />
            Around Your Business.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            Every recommendation begins with understanding your business,
            identifying opportunities and creating a practical roadmap that
            supports long-term success.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              number: "01",
              title: "Discover",
              description:
                "Understand your business, goals, market and current challenges.",
            },
            {
              number: "02",
              title: "Analyse",
              description:
                "Evaluate competitors, customer behaviour and growth opportunities.",
            },
            {
              number: "03",
              title: "Strategise",
              description:
                "Create a practical roadmap with clear priorities and measurable goals.",
            },
            {
              number: "04",
              title: "Execute",
              description:
                "Support implementation and optimise the strategy as your business grows.",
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

      {/* ================= STRATEGIC FOCUS ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            STRATEGIC FOCUS
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            Helping Businesses
            <br />
            Move Forward.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            Our strategies are designed to create clarity, reduce uncertainty
            and help businesses make confident decisions at every stage of
            growth.
          </p>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "Market Research",
              subtitle: "Understand Your Industry",
            },
            {
              title: "Growth Planning",
              subtitle: "Long-Term Roadmaps",
            },
            {
              title: "Customer Insights",
              subtitle: "Better Decision Making",
            },
            {
              title: "Business Models",
              subtitle: "Build Sustainable Value",
            },
            {
              title: "Sales Strategy",
              subtitle: "Increase Revenue",
            },
            {
              title: "Digital Strategy",
              subtitle: "Online Growth",
            },
            {
              title: "Performance Reviews",
              subtitle: "Measure Progress",
            },
            {
              title: "Continuous Improvement",
              subtitle: "Scale With Confidence",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
            >
              <h3 className="text-xl font-bold">{item.title}</h3>

              <p className="mt-4 text-zinc-400">{item.subtitle}</p>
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
            Strategy Backed
            <br />
            By Action.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            Great strategies don't sit in presentations—they create measurable
            results. We focus on practical recommendations that help businesses
            move forward with confidence.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {[
            "Business-first thinking, not generic advice",
            "Growth plans tailored to your goals",
            "Market insights backed by research",
            "Actionable recommendations you can implement",
            "Long-term strategic partnership",
            "Continuous support as your business grows",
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
              q: "Is growth strategy only for startups?",
              a: "No. Whether you're launching a new venture or scaling an established business, a clear strategy helps you make better decisions and achieve sustainable growth.",
            },
            {
              q: "Can you help improve our existing business model?",
              a: "Yes. We analyse your current operations, identify opportunities and recommend practical improvements that support long-term success.",
            },
            {
              q: "Do you provide ongoing strategic support?",
              a: "Absolutely. Strategy isn't a one-time document. We can continue refining your roadmap as your business evolves.",
            },
            {
              q: "How is this different from business consulting?",
              a: "Growth strategy is a focused consulting service that helps define priorities, identify opportunities and create an actionable plan for business growth.",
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
          <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-purple-600/20 blur-[140px]" />

          <div className="relative z-10">
            <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
              PLAN YOUR NEXT MOVE
            </p>

            <h2 className="mt-6 text-4xl md:text-6xl font-black leading-tight">
              Ready to Build
              <br />
              Your Growth Strategy?
            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-zinc-400">
              Whether you're launching something new or scaling an existing
              business, BIZENIX can help you create a strategy that turns
              ambition into measurable growth.
            </p>

            <div className="mt-12 flex flex-wrap justify-center gap-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-black transition hover:scale-105"
              >
                Start Your Strategy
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
