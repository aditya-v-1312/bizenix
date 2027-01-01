import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { SELECTED_WORK, type WorkItem } from "@/lib/site";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = createPageMetadata({
  title: "Selected Work & Portfolio",
  description:
    "Explore BIZENIX's curated collection of real client websites, personal portfolio builds, and internal technology platforms—each paired with its live website and source repository.",
  path: "/portfolio",
  keywords: [
    "BIZENIX portfolio",
    "business website examples India",
    "travel website development",
    "custom web development projects",
  ],
});

function badgeStyle(relationship: WorkItem["relationship"]): string {
  switch (relationship) {
    case "Client Project":
      return "border-emerald-500/30 bg-emerald-500/10 text-emerald-300";
    case "Internal Platform":
      return "border-violet/35 bg-violet/10 text-violet-bright";
    case "Personal Project":
      return "border-sky-500/30 bg-sky-500/10 text-sky-300";
    default:
      return "border-white/15 bg-white/[0.04] text-zinc-300";
  }
}

export default function PortfolioPage() {
  return (
    <main className="bg-ink text-paper">
      {/* Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright">
            Selected Work
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tightest2 sm:text-6xl">
            Curated websites, portfolios, and real deployments.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mute sm:text-lg">
            Every project below is paired with its live website and source
            repository, and clearly distinguishes client projects, personal
            portfolio builds, and BIZENIX&rsquo;s own platform. No invented
            metrics or fabricated testimonials.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 text-xs font-mono uppercase tracking-[0.12em]">
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-300">
              2 Client Projects
            </span>
            <span className="rounded-full border border-violet/35 bg-violet/10 px-3 py-1 text-violet-bright">
              1 Internal Platform
            </span>
            <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-sky-300">
              1 Personal Project
            </span>
            <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-zinc-300">
              2 Portfolio Builds
            </span>
          </div>
        </div>
      </section>

      {/* Projects Exhibition */}
      <section className="border-t border-white/[0.08] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 divide-y divide-white/[0.08]">
          {SELECTED_WORK.map((project, index) => {
            const reverse = index % 2 === 1;
            return (
              <article
                key={project.id}
                id={project.id}
                className="group grid gap-10 py-14 first:pt-0 last:pb-0 lg:grid-cols-12 lg:items-center lg:gap-14"
              >
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`relative block aspect-[16/10] overflow-hidden rounded-2xl border border-white/[0.08] bg-surface lg:col-span-7 ${
                    reverse ? "lg:order-2" : "lg:order-1"
                  }`}
                  aria-label={`Visit ${project.title} live website`}
                >
                  <Image
                    src={project.screenshot}
                    alt={project.screenshotAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                  />
                </a>

                <div
                  className={`lg:col-span-5 ${
                    reverse ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute2 tabular-nums">
                      {`0${index + 1}`} · {project.category}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${badgeStyle(
                        project.relationship
                      )}`}
                    >
                      {project.relationship}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
                    {project.title}
                  </h2>

                  <p className="mt-4 text-sm leading-relaxed text-mute sm:text-base">
                    {project.summary}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-white/[0.07] pt-5">
                    {project.highlights.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-bright"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-surface px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.relatedServices.length > 0 && (
                    <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
                      <span className="font-mono uppercase tracking-[0.12em] text-mute2">
                        Related:
                      </span>
                      {project.relatedServices.map((service) => (
                        <Link
                          key={service.href}
                          href={service.href}
                          className="text-violet-bright underline underline-offset-4 transition hover:text-paper"
                        >
                          {service.label}
                        </Link>
                      ))}
                    </div>
                  )}

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-zinc-200"
                    >
                      Visit Live Website
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-paper transition hover:border-white/30 hover:bg-white/[0.04]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      GitHub Repo
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CTA />
    </main>
  );
}
