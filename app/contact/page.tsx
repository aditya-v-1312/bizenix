"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"" | "success" | "error">("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Failed to send");
      }

      setStatus("success");

      setForm({
        name: "",
        email: "",
        company: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      setStatus("error");
    }

    setLoading(false);
  }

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
            CONTACT
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="max-w-4xl text-5xl md:text-7xl font-black leading-tight"
          >
            Let's Build
            <br />
            Something
            <span className="text-purple-400"> Amazing.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-8 max-w-3xl text-xl text-zinc-400 leading-relaxed"
          >
            Whether you're starting from scratch, redesigning your digital
            presence or exploring new ideas, we'd love to hear about your
            project.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="mt-12 flex flex-wrap gap-5"
          >
            <Link
              href="#contact-form"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-black transition hover:scale-105"
            >
              Start a Conversation
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ================= CONTACT FORM ================= */}

      <section id="contact-form" className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
              GET IN TOUCH
            </p>

            <h2 className="mt-5 text-4xl md:text-5xl font-black">
              Let's discuss your next project.
            </h2>

            <p className="mt-8 text-lg leading-8 text-zinc-400">
              Every successful project starts with a conversation. Tell us about
              your idea and we'll help you turn it into a premium digital
              experience.
            </p>

            <div className="mt-12 space-y-8">
              <div>
                <h3 className="font-semibold text-lg">Email</h3>

                <p className="mt-2 text-zinc-400">aditya@bizenix.in</p>
              </div>

              <div>
                <h3 className="font-semibold text-lg">Location</h3>

                <p className="mt-2 text-zinc-400">
                  Remote • Available Worldwide
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg">Response Time</h3>

                <p className="mt-2 text-zinc-400">Usually within 24 hours.</p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[32px] border border-white/10 bg-white/[0.03] p-8 md:p-10"
          >
            <div className="grid gap-6">
              <input
                type="text"
                placeholder="Your Name"
                required
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                className="rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none transition focus:border-purple-500"
              />

              <input
                type="email"
                placeholder="Email Address"
                required
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
                className="rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none transition focus:border-purple-500"
              />

              <input
                type="text"
                placeholder="Company (Optional)"
                value={form.company}
                onChange={(e) =>
                  setForm({
                    ...form,
                    company: e.target.value,
                  })
                }
                className="rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none transition focus:border-purple-500"
              />
              <textarea
                rows={6}
                placeholder="Tell us about your project..."
                required
                value={form.message}
                onChange={(e) =>
                  setForm({
                    ...form,
                    message: e.target.value,
                  })
                }
                className="rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none transition resize-none focus:border-purple-500"
              />

              <button
                type="submit"
                disabled={loading}
                className="rounded-full bg-white py-4 font-semibold text-black transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && (
                <div className="rounded-2xl border border-green-500/30 bg-green-500/10 p-5 text-center">
                  <h3 className="text-lg font-semibold text-green-400">
                    ✓ Message Sent Successfully
                  </h3>

                  <p className="mt-2 text-sm text-zinc-300">
                    Thank you for reaching out. We'll get back to you within 24
                    hours.
                  </p>
                </div>
              )}

              {status === "error" && (
                <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-5 text-center">
                  <h3 className="text-lg font-semibold text-red-400">
                    Something went wrong
                  </h3>

                  <p className="mt-2 text-sm text-zinc-300">
                    Please try again in a few moments.
                  </p>
                </div>
              )}
            </div>
          </motion.form>
        </div>
      </section>

      {/* ================= WHY WORK WITH BIZENIX ================= */}

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="text-center">
          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            WHY WORK WITH BIZENIX
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            More Than a Service.
            <br />A Long-Term Partner.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            Every project we take on is approached with strategy, transparency
            and attention to detail. Our goal isn't just to deliver a website or
            brand—it's to create a digital presence that helps your business
            grow.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "Business Focused",
              description:
                "Every decision is made with your business goals in mind—not just aesthetics.",
            },
            {
              title: "Modern Technology",
              description:
                "Built using modern tools and best practices for speed, security and scalability.",
            },
            {
              title: "Transparent Process",
              description:
                "Clear communication from start to finish with no hidden surprises.",
            },
            {
              title: "Long-Term Support",
              description:
                "We're here long after launch with updates, improvements and ongoing guidance.",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
            >
              <div className="mb-6 h-3 w-3 rounded-full bg-purple-500" />

              <h3 className="text-2xl font-bold">{item.title}</h3>

              <p className="mt-5 leading-8 text-zinc-400">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}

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
              LET'S GET STARTED
            </p>

            <h2 className="mt-6 text-4xl md:text-6xl font-black leading-tight">
              Every Great Project
              <br />
              Starts With a Conversation.
            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-zinc-400">
              Whether you already have a clear vision or you're just exploring
              an idea, we'd love to hear from you and discuss how BIZENIX can
              help bring it to life.
            </p>

            <div className="mt-12 flex flex-wrap justify-center gap-5">
              <Link
                href="mailto:aditya@bizenix.in"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-black transition hover:scale-105"
              >
                Email Us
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
