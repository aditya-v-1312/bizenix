"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function AIAutomationPage() {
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
            AI AUTOMATION
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="max-w-5xl text-5xl md:text-7xl font-black leading-tight"
          >
            Let AI Handle
            <br />
            The Repetitive
            <span className="text-purple-400"> Work.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-8 max-w-3xl text-xl leading-relaxed text-zinc-400"
          >
            Save time, reduce manual work and improve efficiency with
            intelligent automation designed around your business. Focus on
            growth while AI handles the routine.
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
              Automate My Business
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

      {/* ================= WHY AI ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-20 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
              WHY AI AUTOMATION
            </p>

            <h2 className="mt-5 text-4xl md:text-6xl font-black leading-tight">
              Work Smarter.
              <br />
              Scale Faster.
            </h2>

            <p className="mt-8 text-lg leading-8 text-zinc-400">
              Businesses waste countless hours on repetitive manual tasks. AI
              automation streamlines these workflows, allowing your team to
              focus on creativity, strategy and customer relationships.
            </p>

            <p className="mt-6 text-lg leading-8 text-zinc-400">
              From customer support to internal operations, we build AI
              solutions that increase productivity without increasing
              complexity.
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
              "Reduce repetitive work",
              "Increase productivity",
              "Improve customer experience",
              "Save valuable time",
              "Scale your business efficiently",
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
      {/* ================= WHAT WE AUTOMATE ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            WHAT WE AUTOMATE
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            AI Solutions
            <br />
            Built Around Your Business.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            Every business has repetitive tasks. We build AI-powered solutions
            that eliminate manual work, improve efficiency and allow your team
            to focus on what matters most.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {[
            "AI Chatbots",
            "Workflow Automation",
            "Custom AI Assistants",
            "CRM Integration",
            "Email Automation",
            "Business Process Automation",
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
            From Manual Tasks
            <br />
            To Intelligent Workflows.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            We analyse your existing workflow, identify repetitive tasks and
            implement AI solutions that integrate seamlessly with your business.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              number: "01",
              title: "Discover",
              description:
                "Understand your workflow and identify automation opportunities.",
            },
            {
              number: "02",
              title: "Plan",
              description:
                "Design an AI solution tailored to your business processes.",
            },
            {
              number: "03",
              title: "Build",
              description:
                "Develop and integrate intelligent automation into your workflow.",
            },
            {
              number: "04",
              title: "Optimise",
              description:
                "Monitor, improve and scale your AI solutions over time.",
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

      {/* ================= AI CAPABILITIES ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            AI CAPABILITIES
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            Modern AI.
            <br />
            Real Business Impact.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            We leverage modern AI technologies to create practical solutions
            that improve productivity, customer experience and operational
            efficiency.
          </p>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "AI Chatbots",
              subtitle: "Customer Support",
            },
            {
              title: "GPT Solutions",
              subtitle: "Content & Assistance",
            },
            {
              title: "Workflow AI",
              subtitle: "Business Automation",
            },
            {
              title: "API Integrations",
              subtitle: "Connected Systems",
            },
            {
              title: "Custom Automations",
              subtitle: "Tailored Solutions",
            },
            {
              title: "CRM Automation",
              subtitle: "Sales & Leads",
            },
            {
              title: "Email AI",
              subtitle: "Smart Communication",
            },
            {
              title: "Future-Ready",
              subtitle: "Scalable AI Systems",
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
            AI That Works
            <br />
            For Your Business.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            Our goal isn't to add AI for the sake of it. We build practical,
            reliable automation that saves time, reduces repetitive work and
            creates measurable business value.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {[
            "Automation tailored to your workflow",
            "Seamless integration with existing systems",
            "Reduced manual effort and human error",
            "Scalable AI solutions that grow with your business",
            "Reliable, secure and future-ready implementations",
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
              q: "Can AI work with my existing business tools?",
              a: "Yes. We design automation that integrates with many popular business platforms, CRMs and communication tools.",
            },
            {
              q: "Will AI replace my employees?",
              a: "No. Our focus is to automate repetitive tasks so your team can spend more time on valuable, creative and customer-focused work.",
            },
            {
              q: "Is AI automation suitable for small businesses?",
              a: "Absolutely. Even small businesses can save significant time and improve efficiency with the right automation.",
            },
            {
              q: "Can my AI solution grow as my business grows?",
              a: "Yes. Every solution is designed with scalability in mind, allowing new workflows and capabilities to be added over time.",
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
              AUTOMATE YOUR SUCCESS
            </p>

            <h2 className="mt-6 text-4xl md:text-6xl font-black leading-tight">
              Ready to Let AI
              <br />
              Work for You?
            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-zinc-400">
              Whether you're looking to automate repetitive tasks, improve
              customer experiences or streamline operations, BIZENIX can help
              you implement AI solutions that deliver real business value.
            </p>

            <div className="mt-12 flex flex-wrap justify-center gap-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-black transition hover:scale-105"
              >
                Start Your AI Project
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
