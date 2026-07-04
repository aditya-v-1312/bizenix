"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function BusinessAnalyticsPage() {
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
            BUSINESS ANALYTICS
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="max-w-5xl text-5xl md:text-7xl font-black leading-tight"
          >
            Transform
            <br />
            Data Into
            <span className="text-purple-400"> Decisions.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-8 max-w-3xl text-xl leading-relaxed text-zinc-400"
          >
            Every business generates data. The real advantage comes from
            understanding it. We help transform complex information into
            meaningful insights that drive smarter decisions and long-term
            growth.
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
              Analyse My Business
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

      {/* ================= WHY ANALYTICS ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-20 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
              WHY ANALYTICS MATTERS
            </p>

            <h2 className="mt-5 text-4xl md:text-6xl font-black leading-tight">
              Good Decisions
              <br />
              Start With
              <br />
              Good Data.
            </h2>

            <p className="mt-8 text-lg leading-8 text-zinc-400">
              Guesswork slows businesses down. Analytics replaces assumptions
              with measurable insights, helping you understand performance,
              customer behaviour and opportunities for growth.
            </p>

            <p className="mt-6 text-lg leading-8 text-zinc-400">
              At BIZENIX, we don't just create dashboards—we help you understand
              the story behind your numbers so you can make confident business
              decisions.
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
              "Make confident business decisions",
              "Track business performance",
              "Identify growth opportunities",
              "Understand customer behaviour",
              "Improve operational efficiency",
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
      {/* ================= WHAT WE DELIVER ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            WHAT WE DELIVER
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            Turning Numbers
            <br />
            Into Action.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            Our analytics solutions are designed to help businesses monitor
            performance, uncover opportunities and make informed decisions with
            confidence.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {[
            "Business Dashboards",
            "Performance Reports",
            "KPI Tracking",
            "Customer Insights",
            "Sales Analytics",
            "Data Visualisation",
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
            From Raw Data
            <br />
            To Clear Insights.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            Every report we build follows a structured process to ensure your
            data is accurate, meaningful and ready to support better business
            decisions.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              number: "01",
              title: "Collect",
              description:
                "Gather data from reliable business sources and platforms.",
            },
            {
              number: "02",
              title: "Organise",
              description:
                "Clean, structure and prepare your data for meaningful analysis.",
            },
            {
              number: "03",
              title: "Analyse",
              description:
                "Identify trends, opportunities and performance indicators.",
            },
            {
              number: "04",
              title: "Optimise",
              description:
                "Turn insights into practical recommendations that improve business performance.",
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

      {/* ================= TOOLS ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            TOOLS WE WORK WITH
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            Modern Tools.
            <br />
            Meaningful Insights.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            We use industry-standard analytics platforms to transform complex
            data into reports and dashboards that are easy to understand and act
            upon.
          </p>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              tool: "Looker Studio",
              purpose: "Interactive Dashboards",
            },
            {
              tool: "Google Analytics",
              purpose: "Website Performance",
            },
            {
              tool: "Power BI",
              purpose: "Business Intelligence",
            },
            {
              tool: "Python",
              purpose: "Data Analysis",
            },
            {
              tool: "SQL",
              purpose: "Data Management",
            },
            {
              tool: "Excel",
              purpose: "Business Reporting",
            },
            {
              tool: "Google Sheets",
              purpose: "Collaborative Analysis",
            },
            {
              tool: "Tableau",
              purpose: "Data Visualisation",
            },
          ].map((tool, index) => (
            <motion.div
              key={tool.tool}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
            >
              <h3 className="text-xl font-bold">{tool.tool}</h3>

              <p className="mt-4 text-zinc-400">{tool.purpose}</p>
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
            Analytics That
            <br />
            Drive Business Growth.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            We don't just build reports—we deliver insights that help businesses
            improve performance, reduce uncertainty and make smarter strategic
            decisions.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {[
            "Business-first insights tailored to your goals",
            "Interactive dashboards that are easy to understand",
            "Actionable recommendations, not just reports",
            "Real-time performance tracking",
            "Scalable analytics solutions",
            "Continuous optimisation and support",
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
              q: "Can you work with our existing business data?",
              a: "Absolutely. We can analyse data from spreadsheets, databases, CRMs, Google Analytics and many other business platforms.",
            },
            {
              q: "Do I need special software?",
              a: "No. We recommend the best tools based on your business, and many solutions work with software you already use.",
            },
            {
              q: "Can you build custom dashboards?",
              a: "Yes. We create interactive dashboards tailored to your KPIs, making it easy to monitor business performance in real time.",
            },
            {
              q: "Can analytics help increase sales?",
              a: "Yes. By identifying customer behaviour, performance trends and growth opportunities, analytics helps businesses make better decisions that support revenue growth.",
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
              LET YOUR DATA LEAD THE WAY
            </p>

            <h2 className="mt-6 text-4xl md:text-6xl font-black leading-tight">
              Ready to Understand
              <br />
              Your Business Better?
            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-zinc-400">
              Your business already has valuable data. Together, we'll transform
              it into meaningful insights that help you make smarter decisions,
              improve performance and plan for long-term growth.
            </p>

            <div className="mt-12 flex flex-wrap justify-center gap-5">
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
                Explore Services
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
