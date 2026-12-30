"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  GitBranch,
  BarChart3,
  Bot,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const USE_CASES = [
  {
    id: "chatbots",
    label: "Customer Assistance",
    icon: MessageSquare,
    title: "Answer enquiries instantly—even outside office hours.",
    description:
      "An AI-powered assistant trained on your services, pricing guidance, and common questions responds immediately, captures qualified details, and hands off complex conversations to your team.",
    outcome: [
      "Consistent responses across website and messaging channels",
      "Qualified lead details captured before your team joins the chat",
      "Less time spent repeating the same answers every day",
    ],
    flow: [
      { step: "Input", label: "Visitor asks about services or pricing" },
      { step: "AI Layer", label: "Responds using your approved business knowledge" },
      { step: "Action", label: "Collects contact details & requirement summary" },
      { step: "Output", label: "Logs enquiry & notifies your team automatically" },
    ],
  },
  {
    id: "automation",
    label: "Workflow Automation",
    icon: GitBranch,
    title: "Eliminate the manual copying between tools.",
    description:
      "Most teams lose hours every week forwarding emails, updating spreadsheets, and sending follow-up reminders. We connect the tools you already use so routine steps run quietly in the background.",
    outcome: [
      "Automatic enquiry routing, acknowledgements, and reminders",
      "Fewer missed leads and manual spreadsheet errors",
      "Clean handoffs across sales, operations, and support",
    ],
    flow: [
      { step: "Trigger", label: "New form enquiry or status update arrives" },
      { step: "Routing", label: "Categorizes request based on business rules" },
      { step: "Sync", label: "Updates CRM, sheet, or internal tracker via API" },
      { step: "Notify", label: "Sends tailored reply & alerts the right person" },
    ],
  },
  {
    id: "agents",
    label: "AI Agents & Tools",
    icon: Bot,
    title: "Build focused internal tools around how you work.",
    description:
      "From summarizing incoming requests to drafting follow-ups or organizing operational documents, lightweight AI tools help small teams operate with greater speed and consistency.",
    outcome: [
      "Tailored to your actual workflow instead of forcing generic software",
      "Simple interfaces designed for non-technical team members",
      "Easy to extend as new operational needs emerge",
    ],
    flow: [
      { step: "Context", label: "Incoming email, document, or customer brief" },
      { step: "Agent", label: "Extracts key fields & identifies next actions" },
      { step: "Review", label: "Team approves draft or confirms structured data" },
      { step: "Execute", label: "Pushes update into your existing workflow" },
    ],
  },
  {
    id: "insights",
    label: "Operational Insights",
    icon: BarChart3,
    title: "Turn scattered business records into clear decisions.",
    description:
      "When numbers live across disconnected spreadsheets and platforms, it is hard to see what is working. We structure your data into straightforward dashboards built for business owners.",
    outcome: [
      "Single clear view of leads, sales, and operational metrics",
      "Less manual reporting each week or month",
      "Faster visibility into bottlenecks and trends",
    ],
    flow: [
      { step: "Sources", label: "Sheets, CRM, forms, or operational logs" },
      { step: "Structure", label: "Cleaned and organized into reliable tables" },
      { step: "Model", label: "Tracks the specific metrics your team reviews" },
      { step: "Dashboard", label: "Clear visual report ready for quick decisions" },
    ],
  },
];

export default function Intelligence() {
  const [activeId, setActiveId] = useState(USE_CASES[0].id);
  const active = USE_CASES.find((item) => item.id === activeId) ?? USE_CASES[0];

  return (
    <section
      id="intelligence"
      className="border-t border-white/[0.08] bg-ink py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright">
              BIZENIX Intelligence · Stage 2
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-tighter2 text-paper sm:text-5xl">
              Practical AI and automation, built for real work.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-mute lg:col-span-5">
            You don&rsquo;t need complex buzzwords or a massive engineering team
            to benefit from AI. We apply intelligent systems where they save
            real hours, speed up responses, and simplify daily operations.
          </p>
        </div>

        {/* Selector Tabs */}
        <div
          className="mt-12 flex flex-wrap gap-2 border-b border-white/[0.08] pb-4"
          role="tablist"
          aria-label="BIZENIX Intelligence use cases"
        >
          {USE_CASES.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(item.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-paper text-ink"
                    : "border border-white/[0.08] bg-white/[0.02] text-mute hover:border-white/20 hover:text-paper"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Active Panel */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-surface p-7 sm:p-10 lg:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-12 lg:grid-cols-12 lg:items-center"
            >
              {/* Plain-English Benefit Side */}
              <div className="lg:col-span-6">
                <h3 className="font-display text-2xl font-semibold leading-snug tracking-tight text-paper sm:text-3xl">
                  {active.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-mute">
                  {active.description}
                </p>

                <ul className="mt-7 space-y-3">
                  {active.outcome.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 text-sm text-zinc-200"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-violet-bright"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-9">
                  <Link
                    href="/ai-automation"
                    className="group inline-flex items-center gap-2 text-sm font-medium text-paper transition hover:text-violet-bright"
                  >
                    Explore AI & Automation services
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>

              {/* Clean System Flow Diagram */}
              <div className="lg:col-span-6">
                <div className="rounded-xl border border-white/[0.08] bg-ink p-6 sm:p-7">
                  <div className="mb-5 flex items-center justify-between border-b border-white/[0.07] pb-3.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute2">
                      Example Workflow Architecture
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-violet-bright">
                      {active.label}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {active.flow.map((node, idx) => (
                      <div key={node.step} className="relative">
                        <div className="flex items-start gap-4 rounded-lg border border-white/[0.07] bg-surface/80 px-4 py-3.5">
                          <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-violet-bright w-16 shrink-0">
                            {`0${idx + 1} ${node.step}`}
                          </span>
                          <p className="text-sm text-zinc-200">{node.label}</p>
                        </div>
                        {idx < active.flow.length - 1 && (
                          <div
                            className="ml-8 h-3 w-px bg-white/[0.15]"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
