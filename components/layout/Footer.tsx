import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/ui/Logo";
import { TrackedAnchor, TrackedLink } from "@/components/ui/TrackedLink";
import { SITE, getWhatsAppUrl } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  const whatsAppUrl = getWhatsAppUrl();

  return (
    <footer className="border-t border-white/[0.08] bg-ink">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BrandMark className="h-6 w-auto" />
              <span className="font-display text-lg font-semibold tracking-[0.12em] text-paper">
                {SITE.name}
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mute">
              {SITE.tagline}
            </p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-mute2">
              {SITE.descriptor}
            </p>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute2">
              Company
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-mute">
              <li>
                <Link href="/" className="transition hover:text-paper">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-paper">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="transition hover:text-paper">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/#vision" className="transition hover:text-paper">
                  Enterprise OS Vision
                </Link>
              </li>
              <li>
                <Link href="/founder" className="transition hover:text-paper">
                  Founder
                </Link>
              </li>
            </ul>
          </div>

          {/* Capabilities */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute2">
              Capabilities
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-mute">
              <li>
                <Link href="/web-development" className="transition hover:text-paper">
                  Web Development
                </Link>
              </li>
              <li>
                <Link href="/ai-automation" className="transition hover:text-paper">
                  AI & Workflow Automation
                </Link>
              </li>
              <li>
                <Link href="/business-analytics" className="transition hover:text-paper">
                  Data & Business Analytics
                </Link>
              </li>
              <li>
                <Link href="/branding" className="transition hover:text-paper">
                  Brand Identity
                </Link>
              </li>
              <li>
                <Link href="/digital-marketing" className="transition hover:text-paper">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link href="/growth-strategy" className="transition hover:text-paper">
                  Growth Strategy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute2">
              Connect
            </h3>
            <div className="mt-5 space-y-3 text-sm text-mute">
              <p>
                <TrackedAnchor
                  href={`mailto:${SITE.email}`}
                  eventName="email_click"
                  eventParams={{ link_location: "footer" }}
                  className="text-paper transition hover:text-violet-bright"
                >
                  {SITE.email}
                </TrackedAnchor>
              </p>
              {whatsAppUrl && (
                <p>
                  <TrackedAnchor
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="whatsapp_click"
                    eventParams={{ link_location: "footer" }}
                    className="inline-flex items-center gap-1 text-emerald-300 transition hover:text-emerald-200"
                  >
                    WhatsApp
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </TrackedAnchor>
                </p>
              )}
              <p>{SITE.location}</p>
              <p className="text-mute2">{SITE.availability}</p>
              <p>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-mute transition hover:text-paper"
                >
                  Instagram
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </p>
              <div className="pt-2">
                <TrackedLink
                  href="/contact"
                  eventName="cta_click"
                  eventParams={{
                    cta_label: "Start a Project",
                    cta_location: "footer",
                    destination: "/contact",
                  }}
                  className="inline-flex items-center gap-1.5 font-medium text-paper transition hover:text-violet-bright"
                >
                  Start a Project
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </TrackedLink>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-mute2 sm:flex-row sm:items-center">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <p>
            bizenix.adityachandiramani.in · Built for intelligent business operations.
          </p>
        </div>
      </div>
    </footer>
  );
}
