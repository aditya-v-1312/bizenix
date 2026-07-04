"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Web Development",
    description:
      "Modern, high-performance websites designed to impress visitors and convert them into customers.",
    href: "/web-development",
  },
  {
    title: "Brand Identity",
    description:
      "Build a memorable brand through thoughtful strategy, visual identity and consistent design.",
    href: "/branding",
  },
  {
    title: "Digital Marketing",
    description:
      "Grow your online presence with strategic campaigns that reach the right audience.",
    href: "/digital-marketing",
  },
  {
    title: "AI Automation",
    description:
      "Automate repetitive tasks and streamline workflows using practical AI solutions.",
    href: "/ai-automation",
  },
  {
    title: "Business Analytics",
    description:
      "Transform raw data into actionable insights that support smarter business decisions.",
    href: "/business-analytics",
  },
  {
    title: "Growth Strategy",
    description:
      "Develop scalable digital strategies that support long-term business growth.",
    href: "/growth-strategy",
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-black text-white">
      {/* ================= HERO ================= */}

      <section className="relative overflow-hidden min-h-screen flex items-center">
        {/* Background Glow */}
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-purple-700/20 blur-[180px]" />
        <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-violet-600/10 blur-[180px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-32">
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="uppercase tracking-[0.35em] text-purple-400 text-sm mb-6"
          >
            OUR SERVICES
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="max-w-4xl text-5xl md:text-7xl font-black leading-tight"
          >
            Helping Businesses
            <br />
            Build, Grow &<span className="text-purple-400"> Scale.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-8 max-w-3xl text-xl text-zinc-400 leading-relaxed"
          >
            From premium websites and brand identity to AI automation, marketing
            and business strategy, BIZENIX delivers digital solutions designed
            to help ambitious businesses grow with confidence.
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
              Start a Project
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/founder"
              className="rounded-full border border-white/10 px-8 py-4 font-semibold transition hover:border-purple-500"
            >
              Meet the Founder
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="max-w-3xl">
          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            WHAT WE DO
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            Digital Solutions
            <br />
            Built for Growth.
          </h2>

          <p className="mt-6 text-zinc-400 text-lg leading-relaxed">
            Every business is different. That's why every solution we create is
            tailored to your goals, your audience and your long-term vision.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <Link
                href={service.href}
                className="group block h-full rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-purple-500/50 hover:bg-white/[0.05]"
              >
                <div className="mb-10 text-sm text-purple-400">
                  0{index + 1}
                </div>

                <h3 className="text-2xl font-bold">{service.title}</h3>

                <p className="mt-5 leading-8 text-zinc-400">
                  {service.description}
                </p>

                <div className="mt-10 flex items-center gap-2 font-medium text-white">
                  Learn More
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-2"
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
      {/* ================= PROCESS ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            OUR PROCESS
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            A Simple Process.
            <br />
            Exceptional Results.
          </h2>

          <p className="mt-6 mx-auto max-w-3xl text-lg leading-relaxed text-zinc-400">
            Every successful project follows a clear strategy. We combine
            creativity, technology and collaboration to deliver digital
            solutions that help your business grow.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              number: "01",
              title: "Discover",
              description:
                "We understand your business, audience and long-term goals before planning the project.",
            },
            {
              number: "02",
              title: "Design",
              description:
                "We create clean, modern designs that reflect your brand and provide an excellent user experience.",
            },
            {
              number: "03",
              title: "Develop",
              description:
                "Using modern technologies, we build fast, scalable and reliable digital products.",
            },
            {
              number: "04",
              title: "Launch & Grow",
              description:
                "After launch, we continue supporting your business with improvements, optimisation and growth strategies.",
            },
          ].map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
            >
              <div className="text-purple-400 text-sm font-semibold tracking-widest">
                {step.number}
              </div>

              <h3 className="mt-5 text-2xl font-bold">{step.title}</h3>

              <p className="mt-5 leading-8 text-zinc-400">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </section>
      {/* ================= WHY CHOOSE US ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-20 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
              WHY BIZENIX
            </p>

            <h2 className="mt-5 text-4xl md:text-6xl font-black leading-tight">
              More Than Just
              <br />
              Another Agency.
            </h2>

            <p className="mt-8 text-lg leading-8 text-zinc-400">
              We don't just design beautiful websites. We build digital
              experiences that help businesses create trust, attract customers
              and grow with confidence.
            </p>

            <p className="mt-6 text-lg leading-8 text-zinc-400">
              Every project is approached with strategy, creativity and
              attention to detail—ensuring every solution is built for long-term
              success.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid gap-6"
          >
            {[
              "Premium Design & User Experience",
              "Modern Technologies & Best Practices",
              "Business-First Approach",
              "Transparent Communication",
              "Long-Term Support & Growth",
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

          <p className="mt-6 mx-auto max-w-2xl text-lg leading-relaxed text-zinc-400">
            Here are some of the most common questions we receive before
            starting a project.
          </p>
        </div>

        <div className="mt-16 space-y-6">
          {[
            {
              question: "How long does a project usually take?",
              answer:
                "Every project is unique, but most websites are completed within 2–6 weeks depending on the scope and requirements.",
            },
            {
              question: "Do you redesign existing websites?",
              answer:
                "Yes. Whether your website needs a visual refresh or a complete rebuild, we can help modernize it.",
            },
            {
              question: "Do you provide hosting and deployment?",
              answer:
                "Absolutely. We can handle deployment, hosting guidance and ongoing technical support after launch.",
            },
            {
              question: "Can you help after the website goes live?",
              answer:
                "Yes. We offer ongoing maintenance, updates, improvements and digital growth support whenever you need it.",
            },
            {
              question: "How do we get started?",
              answer:
                "Simply contact us through the Contact page. We'll discuss your goals, understand your requirements and recommend the best solution.",
            },
          ].map((faq, index) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
            >
              <h3 className="text-xl font-semibold">{faq.question}</h3>

              <p className="mt-4 leading-8 text-zinc-400">{faq.answer}</p>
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
              LET'S BUILD TOGETHER
            </p>

            <h2 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
              Ready to Build
              <br />
              Something Exceptional?
            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-zinc-400">
              Whether you're launching a startup, refreshing your brand or
              building your next digital product, BIZENIX is here to help turn
              your vision into reality.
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
