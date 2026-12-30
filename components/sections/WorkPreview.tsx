"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { SELECTED_WORK, type WorkItem } from "@/lib/site";

function RelationshipBadge({ relationship }: { relationship: WorkItem["relationship"] }) {
  const styles: Record<WorkItem["relationship"], string> = {
    "Client Project": "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    "Internal Platform": "border-violet/35 bg-violet/10 text-violet-bright",
    "Personal Project": "border-sky-500/30 bg-sky-500/10 text-sky-300",
    "Portfolio Build": "border-white/15 bg-white/[0.04] text-zinc-300",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${styles[relationship]}`}
    >
      {relationship}
    </span>
  );
}

function ProjectActions({ project }: { project: WorkItem }) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group/link inline-flex items-center gap-1.5 rounded-full bg-paper px-4 py-2 text-xs font-medium text-ink transition hover:bg-zinc-200"
      >
        Visit Live Site
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
      </a>
      <a
        href={project.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-mute transition hover:text-paper"
      >
        <Github className="h-3.5 w-3.5" aria-hidden="true" />
        GitHub
      </a>
    </div>
  );
}

export default function WorkPreview() {
  const [darsh, bluegreen, bizenix, aditya, payal, hansita] = SELECTED_WORK;

  return (
    <section
      id="work"
      className="border-t border-white/[0.08] bg-surface/40 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright">
              Selected Work
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-tighter2 text-paper sm:text-5xl">
              Real builds across web, travel, and personal brands.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-mute sm:text-base">
              A curated collection of client websites, personal portfolios, and
              BIZENIX&rsquo;s own platform—each clearly labeled by relationship
              and paired with its live deployment.
            </p>
          </div>
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-paper transition hover:text-violet-bright"
          >
            Explore full showcase
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-16 space-y-10">
          {/* 1. Lead Featured Editorial Split — Darsh Dream Tours */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="group grid overflow-hidden rounded-2xl border border-white/[0.08] bg-ink transition-colors duration-300 hover:border-white/[0.18] lg:grid-cols-12"
          >
            <a
              href={darsh.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block aspect-[16/10] overflow-hidden border-b border-white/[0.08] lg:col-span-7 lg:border-r lg:border-b-0"
              aria-label={`Open ${darsh.title} live website`}
            >
              <Image
                src={darsh.screenshot}
                alt={darsh.screenshotAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
              />
            </a>

            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute2">
                    01 · {darsh.category}
                  </span>
                  <RelationshipBadge relationship={darsh.relationship} />
                </div>

                <h3 className="mt-5 font-display text-3xl font-semibold tracking-tight text-paper">
                  {darsh.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-mute sm:text-base">
                  {darsh.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                  {darsh.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.07] bg-surface px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-2">
                <ProjectActions project={darsh} />
              </div>
            </div>
          </motion.article>

          {/* 2. Split Pair — BlueGreen & BIZENIX */}
          <div className="grid gap-8 md:grid-cols-2">
            {[
              { item: bluegreen, index: "02" },
              { item: bizenix, index: "03" },
            ].map(({ item, index }, i) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-ink transition-colors duration-300 hover:border-white/[0.18]"
              >
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block aspect-[16/10] overflow-hidden border-b border-white/[0.08]"
                  aria-label={`Open ${item.title} live website`}
                >
                  <Image
                    src={item.screenshot}
                    alt={item.screenshotAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                  />
                </a>

                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute2">
                        {index} · {item.category}
                      </span>
                      <RelationshipBadge relationship={item.relationship} />
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-paper">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-mute">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
                    <ProjectActions project={item} />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* 3. Reversed Horizontal Feature — ADITYA */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="group grid overflow-hidden rounded-2xl border border-white/[0.08] bg-ink transition-colors duration-300 hover:border-white/[0.18] lg:grid-cols-12"
          >
            <div className="order-2 flex flex-col justify-between p-7 sm:p-10 lg:order-1 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute2">
                    04 · {aditya.category}
                  </span>
                  <RelationshipBadge relationship={aditya.relationship} />
                </div>

                <h3 className="mt-5 font-display text-3xl font-semibold tracking-tight text-paper">
                  {aditya.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-mute sm:text-base">
                  {aditya.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                  {aditya.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.07] bg-surface px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-2">
                <ProjectActions project={aditya} />
              </div>
            </div>

            <a
              href={aditya.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative order-1 block aspect-[16/10] overflow-hidden border-b border-white/[0.08] lg:order-2 lg:col-span-7 lg:border-l lg:border-b-0"
              aria-label={`Open ${aditya.title} live website`}
            >
              <Image
                src={aditya.screenshot}
                alt={aditya.screenshotAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
              />
            </a>
          </motion.article>

          {/* 4. Curated Editorial Diptych — Payal & Hansita */}
          <div className="border-t border-white/[0.08] pt-10">
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-mute2">
              Personal Portfolio Builds
            </p>
            <div className="grid gap-8 md:grid-cols-2">
              {[
                { item: payal, index: "05" },
                { item: hansita, index: "06" },
              ].map(({ item, index }, i) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group grid gap-5 sm:grid-cols-12 sm:items-center border-b border-white/[0.08] pb-8 md:border-b-0 md:pb-0"
                >
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block aspect-[16/10] overflow-hidden rounded-xl border border-white/[0.08] sm:col-span-6"
                    aria-label={`Open ${item.title} live website`}
                  >
                    <Image
                      src={item.screenshot}
                      alt={item.screenshotAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover object-top transition-transform duration-500 ease-out-expo group-hover:scale-[1.04]"
                    />
                  </a>

                  <div className="sm:col-span-6 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] text-mute2">
                          {index}
                        </span>
                        <RelationshipBadge relationship={item.relationship} />
                      </div>
                      <h3 className="mt-2.5 font-display text-xl font-semibold text-paper">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-mute">
                        {item.summary}
                      </p>
                    </div>
                    <div className="pt-1 flex flex-wrap items-center gap-4">
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-paper transition hover:text-violet-bright"
                      >
                        Live Site
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-mute transition hover:text-paper"
                      >
                        <Github className="h-3 w-3" aria-hidden="true" />
                        GitHub
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
