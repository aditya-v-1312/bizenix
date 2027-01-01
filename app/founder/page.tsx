import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Linkedin } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = createPageMetadata({
  title: "Founder — Aditya Chandiramani",
  description:
    "Meet Aditya Chandiramani, founder of BIZENIX in Vadodara, Gujarat—building digital infrastructure, practical AI systems, and business automation for companies in India and worldwide.",
  path: "/founder",
  keywords: [
    "Aditya Chandiramani",
    "BIZENIX founder",
    "intelligent business technology Vadodara",
  ],
});

const TIMELINE = [
  {
    year: "2024",
    title: "Bachelor of Computer Applications",
    org: "Navrachana University",
  },
  {
    year: "2025",
    title: "Data Analyst",
    org: "SkillFied Mentor",
  },
  {
    year: "2025",
    title: "Data Analyst Intern",
    org: "BONAF",
  },
  {
    year: "2025",
    title: "Logistics Intern",
    org: "SoCoTrans Congo",
  },
  {
    year: "2025",
    title: "B.Sc. Management & Data Science",
    org: "IIT Madras",
  },
  {
    year: "2025",
    title: "Founded BIZENIX",
    org: "Intelligent Business Technology",
  },
];

const EXPERIENCE = [
  {
    period: "2025 – Present",
    company: "BIZENIX",
    role: "Founder",
    description:
      "Building an intelligent business technology company focused on digital development, AI-powered solutions, and workflow automation—working toward a long-term vision for connected business operating systems.",
    highlights: [
      "Digital infrastructure & modern web platforms",
      "Practical AI assistants & workflow automation",
      "Long-term R&D direction toward Enterprise OS",
    ],
  },
  {
    period: "2025",
    company: "SkillFied Mentor",
    role: "Data Analyst",
    description:
      "Worked on business reporting, analytical dashboards, and structured insights to support cross-functional decision-making.",
    highlights: [
      "Analytical dashboard design",
      "Business performance reporting",
      "Structured data insights",
    ],
  },
  {
    period: "2025",
    company: "BONAF",
    role: "Data Analyst Intern",
    description:
      "Worked with datasets, cleaning workflows, and visualization across business intelligence tasks.",
    highlights: [
      "Dataset preparation & cleaning",
      "Visualization workflows",
      "Business analytics support",
    ],
  },
  {
    period: "2025",
    company: "SoCoTrans Congo",
    role: "Logistics Intern",
    description:
      "Supported logistics operations, compliance paperwork, and international documentation processes.",
    highlights: [
      "Operational documentation",
      "Verification & compliance workflows",
      "Cross-border business exposure",
    ],
  },
];

const CAPABILITY_GROUPS = [
  {
    title: "Engineering",
    items: ["Next.js", "React", "TypeScript", "Python", "SQL"],
  },
  {
    title: "Data & BI",
    items: ["Power BI", "Analytics", "Data Modeling", "Reporting"],
  },
  {
    title: "Business",
    items: ["Strategy", "Operations", "Product Thinking", "Communication"],
  },
  {
    title: "Infrastructure & Tools",
    items: ["Git", "Figma", "Vercel", "AWS"],
  },
];

export default function FounderPage() {
  return (
    <main className="bg-ink text-paper overflow-x-hidden">
      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-7xl px-6 grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright">
              Meet the Founder
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.06] tracking-tightest2 sm:text-6xl">
              {SITE.founder.name}
            </h1>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-mute">
              Founder, BIZENIX · Developer · Data &amp; Systems Thinker
            </p>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-mute sm:text-lg">
              {SITE.philosophy} I started BIZENIX to bridge the gap between
              modern web engineering, practical automation, and applied AI for
              ambitious businesses.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={SITE.founder.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-medium text-ink transition hover:bg-zinc-200"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                Connect on LinkedIn
              </a>
              <a
                href={SITE.founder.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-paper transition hover:border-white/30 hover:bg-white/[0.04]"
              >
                View Portfolio
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-paper transition hover:border-white/30 hover:bg-white/[0.04]"
              >
                Start a Project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="relative w-full max-w-[380px] aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-surface">
              <Image
                src="/profile.jpeg"
                alt="Aditya Chandiramani, Founder of BIZENIX"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 380px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why BIZENIX */}
      <section className="border-t border-white/[0.08] bg-surface/40 py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright">
            Why BIZENIX
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tighter2 sm:text-5xl">
            From static websites to intelligent operations.
          </h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-mute sm:text-lg">
            <p>
              Across software projects, data analysis, and logistics operations,
              one pattern kept repeating: strong businesses lose momentum not
              because their ideas are weak, but because their systems are
              disconnected and manual.
            </p>
            <p>
              A website should do more than sit online. It should anchor a
              business&rsquo;s digital presence, feed clean workflows, assist
              customers promptly, and support better decisions over time.
            </p>
            <p>
              That is why BIZENIX is structured across three deliberate stages:
              delivering dependable digital infrastructure today, expanding into
              practical AI and automation, and working steadily toward our
              long-term vision for an interconnected business operating system.
            </p>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="border-t border-white/[0.08] bg-ink py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute2">
            Background
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tighter2 sm:text-4xl">
            Experience &amp; execution.
          </h2>

          <div className="mt-12 space-y-6">
            {EXPERIENCE.map((job) => (
              <article
                key={job.company}
                className="rounded-2xl border border-white/[0.08] bg-surface p-7 sm:p-9"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-paper">
                      {job.company}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-300">{job.role}</p>
                  </div>
                  <span className="font-mono text-xs text-violet-bright">
                    {job.period}
                  </span>
                </div>

                <p className="mt-5 max-w-3xl text-sm leading-relaxed text-mute sm:text-base">
                  {job.description}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {job.highlights.map((item) => (
                    <div
                      key={item}
                      className="rounded-lg border border-white/[0.07] bg-ink px-4 py-3 text-xs text-zinc-300"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Journey & Education */}
      <section className="border-t border-white/[0.08] bg-surface/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute2">
            Timeline &amp; Education
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tighter2 sm:text-4xl">
            Academic &amp; building journey.
          </h2>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {TIMELINE.map((item) => (
              <div
                key={`${item.year}-${item.title}`}
                className="rounded-xl border border-white/[0.08] bg-ink p-6"
              >
                <span className="font-mono text-xs text-violet-bright tabular-nums">
                  {item.year}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-paper">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-mute">{item.org}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="border-t border-white/[0.08] bg-ink py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute2">
            Capabilities
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tighter2 sm:text-4xl">
            Tools &amp; disciplines.
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITY_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-white/[0.08] bg-surface p-6"
              >
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-violet-bright">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-zinc-200">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-white/[0.06] bg-ink px-3.5 py-2"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
