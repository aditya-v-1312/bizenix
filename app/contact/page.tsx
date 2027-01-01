import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import {
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import ContactForm from "@/components/contact/ContactForm";
import CopyEmailButton from "@/components/contact/CopyEmailButton";
import { TrackedAnchor } from "@/components/ui/TrackedLink";
import { SITE, getWhatsAppUrl } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Contact BIZENIX — Start a Project",
  description:
    "Get in touch with BIZENIX in Vadodara, Gujarat to discuss business website development, AI chatbots, workflow automation, or custom web applications. Serving Ahmedabad, Surat, India, and worldwide.",
  path: "/contact",
  keywords: [
    "contact BIZENIX",
    "website development Vadodara enquiry",
    "AI automation consultation Gujarat",
  ],
});

export default function ContactPage() {
  const whatsAppUrl = getWhatsAppUrl();

  return (
    <main className="bg-ink text-paper pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Context */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright">
              Contact BIZENIX
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tightest2 sm:text-5xl">
              Let&rsquo;s build something intelligent.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-mute">
              Whether you need a modern website, an AI assistant for customer
              support, or automation to remove repetitive work—share your goals
              and we&rsquo;ll reply with a clear next step.
            </p>

            <div className="mt-10 space-y-5 border-t border-white/[0.08] pt-8 text-sm">
              <div className="flex items-start gap-3.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-violet-bright"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-paper">Email</p>
                  <TrackedAnchor
                    href={`mailto:${SITE.email}`}
                    eventName="email_click"
                    eventParams={{ link_location: "contact_page_sidebar" }}
                    className="mt-0.5 block break-all text-mute transition hover:text-paper"
                  >
                    {SITE.email}
                  </TrackedAnchor>
                  <CopyEmailButton location="contact_page_sidebar" />
                </div>
              </div>

              {whatsAppUrl && (
                <div className="flex items-start gap-3.5">
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-paper">WhatsApp</p>
                    <TrackedAnchor
                      href={whatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      eventName="whatsapp_click"
                      eventParams={{ link_location: "contact_page_sidebar" }}
                      className="mt-0.5 inline-flex items-center gap-1 text-emerald-300 transition hover:text-emerald-200"
                    >
                      Message on WhatsApp
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </TrackedAnchor>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-violet-bright"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-paper">Location</p>
                  <p className="mt-0.5 text-mute">{SITE.location}</p>
                  <p className="text-xs text-mute2">{SITE.serviceArea}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-violet-bright"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-paper">Response Time</p>
                  <p className="mt-0.5 text-mute">
                    Typically within 24 hours.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-xl border border-white/[0.08] bg-surface p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute2">
                Initial Pricing Reference
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                <li className="flex items-center justify-between text-mute">
                  <Link
                    href="/contact?service=Website%20Development"
                    className="transition hover:text-paper"
                  >
                    Website Development
                  </Link>
                  <span className="font-medium text-paper tabular-nums">
                    ₹5,000–₹10,000
                  </span>
                </li>
                <li className="flex items-center justify-between text-mute">
                  <Link
                    href="/contact?service=AI%20Chatbots"
                    className="transition hover:text-paper"
                  >
                    AI Chatbots
                  </Link>
                  <span className="font-medium text-paper tabular-nums">
                    ₹3,000–₹7,000
                  </span>
                </li>
                <li className="flex items-center justify-between text-mute">
                  <Link
                    href="/contact?service=Workflow%20Automation"
                    className="transition hover:text-paper"
                  >
                    Workflow Automation
                  </Link>
                  <span className="font-medium text-paper tabular-nums">
                    ₹5,000–₹12,000
                  </span>
                </li>
              </ul>
              <Link
                href="/services#pricing"
                className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-violet-bright transition hover:text-paper"
              >
                View full details
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Form */}
          <div id="contact-form" className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-[460px] rounded-2xl border border-white/[0.08] bg-surface p-8 text-sm text-mute">
                  Loading enquiry form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </div>
    </main>
  );
}
