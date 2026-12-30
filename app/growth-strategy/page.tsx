import type { Metadata } from "next";
import ServiceDetailPage from "@/components/sections/ServiceDetailPage";

export const metadata: Metadata = {
  title: "Growth Strategy",
  description:
    "Practical digital and operational strategy helping businesses prioritize websites, automation, and AI adoption step by step.",
  alternates: { canonical: "/growth-strategy" },
};

export default function GrowthStrategyPage() {
  return (
    <ServiceDetailPage
      eyebrow="Growth Strategy"
      stageLabel="Supporting Capability"
      title="A clear roadmap before you build."
      subtitle="Deciding what to build, what to automate, and what to defer shouldn't feel overwhelming. We help founders and business owners turn ambition into practical, prioritized steps."
      whyTitle="Modernize in the right order."
      whyBody={[
        "Not every business needs custom AI agents on day one. Some need a reliable website and clean enquiry flow first; others have outgrown manual spreadsheets and need immediate process automation.",
        "We map your current operations, highlight the highest-leverage improvements, and outline a realistic sequence that fits your budget and team capacity.",
      ]}
      benefits={[
        "Clarity on which digital and automation projects matter most right now",
        "Practical phased plans instead of bloated all-at-once builds",
        "Plain-English recommendations free of unnecessary jargon",
        "Alignment between technology choices and actual revenue goals",
      ]}
      deliverablesTitle="Strategic focus areas."
      deliverables={[
        {
          title: "Digital Readiness Audit",
          description:
            "Reviewing your current website, customer journey, and enquiry flow for friction.",
        },
        {
          title: "Automation Opportunity Map",
          description:
            "Pinpointing repetitive manual tasks where automation or AI yields immediate time savings.",
        },
        {
          title: "System Architecture Planning",
          description:
            "Outlining how web, data, CRM, and AI tools should connect cleanly over time.",
        },
        {
          title: "Phased Implementation Roadmap",
          description:
            "Clear sequence dividing immediate priorities from long-term enhancements.",
        },
        {
          title: "Tooling & Stack Guidance",
          description:
            "Unbiased recommendations matched to your team's comfort level and operating budget.",
        },
        {
          title: "Ongoing Advisory",
          description:
            "Periodic reviews as your business adds services, team members, or new workflows.",
        },
      ]}
      faqs={[
        {
          q: "Is this useful if we aren't sure what to build yet?",
          a: "Yes. Starting with a short conversation or roadmap prevents spending money on tools you don't actually need.",
        },
        {
          q: "Can BIZENIX also implement the roadmap?",
          a: "Yes—we design, build, and automate the Stage 1 and Stage 2 components directly, so recommendations turn into working systems.",
        },
      ]}
      enquiryService="Brand Identity / Marketing / Strategy"
    />
  );
}
