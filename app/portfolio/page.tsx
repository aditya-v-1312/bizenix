import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { SELECTED_WORK, SITE } from "@/lib/site";
import ProjectVisual from "@/components/ui/ProjectVisual";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Explore BIZENIX's platforms, software prototypes, analytics dashboards, and research studies—presented honestly without fabricated claims.",
  alternates: { canonical: "/portfolio" },
};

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
            Platforms, prototypes, and applied analysis.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mute sm:text-lg">
            Every entry below is clearly labeled by what it actually is—an
            internal platform, working prototype, analytics build, or research
            study. We only identify work as client work when permission to
            showcase it exists.
          </p>
          <div className="mt-8">
            <a
              href={SITE.founder.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-6 py-3 text-sm font-medium text-paper transition hover:border-white/30 hover:bg-white/[0.06]"
            >
              Visit Founder Portfolio
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="border-t border-white/[0.08] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 space-y-10">
          {SELECTED_WORK.map((project, index) => (
            <article
              key={project.id}
              id={project.id}
              className="grid overflow-hidden rounded-2xl border border-white/[0.08] bg-surface lg:grid-cols-12"
            >
              <div className="h-72 border-b border-white/[0.08] lg:col-span-5 lg:h-auto lg:min-h-[340px] lg:border-r lg:border-b-0">
                <ProjectVisual type={project.visual} />
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-mute2 tabular-nums">
                        {`0${index + 1}`}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-violet-bright">
                        {project.category}
                      </span>
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-mute">
                      {project.type}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                    {project.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-mute sm:text-base">
                    {project.summary}
                  </p>

                  <div className="mt-6 grid gap-5 border-t border-white/[0.07] pt-6 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute2">
                        Focus
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                        {project.problem}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute2">
                        Approach
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                        {project.approach}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
                  <div className="flex flex-wrap gap-2">
                    {project.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-md border border-white/[0.08] bg-ink px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>

                  {project.link ? (
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-paper transition hover:text-violet-bright"
                    >
                      {project.link.label}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href="/contact?service=Custom%20Requirements"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-paper transition hover:text-violet-bright"
                    >
                      Discuss a similar build
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTA />
    </main>
  );
}
