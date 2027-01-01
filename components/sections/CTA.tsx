"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

interface CTAProps {
  enquiryService?: string;
  source?: string;
}

export default function CTA({
  enquiryService,
  source = "cta_section",
}: CTAProps = {}) {
  const contactHref = enquiryService
    ? `/contact?service=${encodeURIComponent(enquiryService)}`
    : "/contact";
  const whatsAppUrl = getWhatsAppUrl(
    enquiryService
      ? `Hi BIZENIX, I'm interested in ${enquiryService}.`
      : undefined
  );

  return (
    <section
      id="contact-cta"
      className="relative overflow-hidden border-t border-white/[0.08] bg-ink py-24 md:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-architectural opacity-[0.3] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_75%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright"
        >
          Let&rsquo;s Build Something Intelligent
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tightest2 text-paper sm:text-5xl lg:text-6xl"
        >
          Ready to make your business work smarter?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-mute sm:text-lg"
        >
          Whether you need a modern website, an AI assistant for customer
          enquiries, or automated workflows that save hours every week—tell us
          what you&rsquo;re building and we&rsquo;ll recommend a practical path
          forward.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.16 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
        >
          <Link
            href={contactHref}
            onClick={() =>
              trackEvent("cta_click", {
                cta_label: "Start a Project",
                cta_location: source,
                service_interest: enquiryService,
                destination: contactHref,
              })
            }
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-paper px-8 py-3.5 text-sm font-medium text-ink transition hover:bg-zinc-200 sm:w-auto"
          >
            Start a Project
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          {whatsAppUrl ? (
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", {
                  link_location: source,
                  service_interest: enquiryService,
                })
              }
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-8 py-3.5 text-sm font-medium text-emerald-300 transition hover:bg-emerald-500/15 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Us
            </a>
          ) : (
            <a
              href={`mailto:${SITE.email}`}
              onClick={() =>
                trackEvent("email_click", {
                  link_location: source,
                  service_interest: enquiryService,
                })
              }
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-8 py-3.5 text-sm font-medium text-paper transition hover:border-white/30 hover:bg-white/[0.06] sm:w-auto"
            >
              <Mail className="h-4 w-4 text-mute" aria-hidden="true" />
              Email Us Directly
            </a>
          )}
        </motion.div>

        <p className="mt-6 font-mono text-xs text-mute2">
          Direct email:{" "}
          <a
            href={`mailto:${SITE.email}`}
            onClick={() =>
              trackEvent("email_click", {
                link_location: `${source}_inline`,
                service_interest: enquiryService,
              })
            }
            className="text-mute underline underline-offset-4 transition hover:text-paper"
          >
            {SITE.email}
          </a>{" "}
          · Typical response within 24 hours
        </p>
      </div>
    </section>
  );
}
