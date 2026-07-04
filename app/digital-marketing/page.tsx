"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function DigitalMarketingPage() {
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
            DIGITAL MARKETING
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="max-w-5xl text-5xl md:text-7xl font-black leading-tight"
          >
            Marketing That
            <br />
            Turns Clicks Into
            <span className="text-purple-400"> Customers.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-8 max-w-3xl text-xl leading-relaxed text-zinc-400"
          >
            Great marketing isn't about reaching everyone—it's about reaching
            the right people. We create data-driven campaigns that increase
            visibility, generate leads and help your business grow.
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
              Grow My Business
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

      {/* ================= WHY DIGITAL MARKETING ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-20 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
              WHY DIGITAL MARKETING
            </p>

            <h2 className="mt-5 text-4xl md:text-6xl font-black leading-tight">
              Visibility
              <br />
              Creates
              <br />
              Opportunity.
            </h2>

            <p className="mt-8 text-lg leading-8 text-zinc-400">
              Having a great product or service isn't enough if people can't
              find you. Digital marketing helps your business connect with the
              right audience at the right time.
            </p>

            <p className="mt-6 text-lg leading-8 text-zinc-400">
              We combine creativity, strategy and analytics to build campaigns
              that increase awareness, generate leads and support long-term
              business growth.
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
              "Reach your ideal audience",
              "Generate high-quality leads",
              "Increase brand awareness",
              "Improve online visibility",
              "Drive sustainable business growth",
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
      {/* ================= WHAT WE OFFER ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            WHAT WE OFFER
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            Marketing Strategies
            <br />
            Built for Growth.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            Every business is different, which is why every marketing strategy
            should be too. We combine creativity, analytics and proven
            techniques to help you reach the right audience.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {[
            "Search Engine Optimisation",
            "Social Media Marketing",
            "Google Ads",
            "Content Marketing",
            "Email Marketing",
            "Performance Marketing",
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
            Strategy.
            <br />
            Execution.
            <br />
            Growth.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            Successful marketing isn't about guessing. It's about following a
            structured process, measuring results and continuously improving
            every campaign.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              number: "01",
              title: "Research",
              description:
                "Understand your business, audience and competitors.",
            },
            {
              number: "02",
              title: "Plan",
              description:
                "Create a tailored marketing strategy based on clear goals.",
            },
            {
              number: "03",
              title: "Launch",
              description:
                "Execute campaigns across the right digital channels.",
            },
            {
              number: "04",
              title: "Optimise",
              description:
                "Measure performance and continuously improve results.",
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

      {/* ================= MARKETING CHANNELS ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            MARKETING CHANNELS
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            Reach Your Audience
            <br />
            Wherever They Are.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            We combine multiple digital channels to create campaigns that build
            awareness, generate leads and drive measurable business growth.
          </p>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "Google Search",
              subtitle: "SEO & Search Visibility",
            },
            {
              title: "Social Media",
              subtitle: "Organic & Paid Campaigns",
            },
            {
              title: "Google Ads",
              subtitle: "Targeted Advertising",
            },
            {
              title: "Email",
              subtitle: "Customer Retention",
            },
            {
              title: "Content",
              subtitle: "Blogs & Copywriting",
            },
            {
              title: "Analytics",
              subtitle: "Campaign Insights",
            },
            {
              title: "Remarketing",
              subtitle: "Re-engage Visitors",
            },
            {
              title: "Performance",
              subtitle: "ROI Optimisation",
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
            Marketing That
            <br />
            Delivers Results.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            We don't believe in one-size-fits-all marketing. Every strategy is
            tailored to your business goals, your audience and the outcomes that
            matter most.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {[
            "Custom marketing strategies for your business",
            "Data-driven campaigns backed by analytics",
            "Creative content that builds engagement",
            "Continuous optimisation for better ROI",
            "Transparent reporting and measurable results",
            "Long-term growth focused approach",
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
              q: "How long before I see results?",
              a: "Every business is different. While some paid campaigns can generate results quickly, SEO and organic growth are long-term strategies that build sustainable success.",
            },
            {
              q: "Do you manage social media accounts?",
              a: "Yes. We can help create content, manage campaigns and optimise your social media presence across multiple platforms.",
            },
            {
              q: "Can you run Google Ads campaigns?",
              a: "Absolutely. We create, manage and optimise Google Ads campaigns focused on maximising your return on investment.",
            },
            {
              q: "Will I receive performance reports?",
              a: "Yes. We provide clear reports with insights into campaign performance, audience behaviour and growth opportunities.",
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
              LET'S GROW YOUR BUSINESS
            </p>

            <h2 className="mt-6 text-4xl md:text-6xl font-black leading-tight">
              Ready to Reach
              <br />
              More Customers?
            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-zinc-400">
              Whether you're looking to increase brand awareness, generate more
              leads or improve your online presence, BIZENIX can help you build
              a marketing strategy that delivers measurable results.
            </p>

            <div className="mt-12 flex flex-wrap justify-center gap-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-black transition hover:scale-105"
              >
                Start Your Marketing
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
