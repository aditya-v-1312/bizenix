"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SELECTED_WORK, SITE } from "@/lib/site";
import ProjectVisual from "@/components/ui/ProjectVisual";

export default function WorkPreview() {
  return (
    <section
      id="work"
      className="border-t border-white/[0.08] bg-surface/40 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright">
              Selected Work
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-tighter2 text-paper sm:text-5xl">
              Platforms, prototypes, and applied analysis.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-mute sm:text-base">
              A transparent look at internal platforms, working prototypes, and
              analytical builds—clearly labeled by project type.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={SITE.founder.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-paper transition hover:text-violet-bright"
            >
              View Portfolio
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-mute transition hover:text-paper"
            >
              Project details
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SELECTED_WORK.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: (i % 2) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-ink transition-colors duration-300 hover:border-white/[0.18]"
            >
              <div className="h-64 border-b border-white/[0.08] sm:h-72">
                <ProjectVisual type={project.visual} />
              </div>

              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-violet-bright">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-mute">
                    {project.type}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-paper">
                  {project.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-mute">
                  {project.summary}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
                  <div className="flex flex-wrap gap-2">
                    {project.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="font-mono text-[11px] text-mute2"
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
                      className="inline-flex items-center gap-1 text-xs font-medium text-paper transition hover:text-violet-bright"
                    >
                      {project.link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={`/portfolio#${project.id}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-paper transition hover:text-violet-bright"
                    >
                      Read overview
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
