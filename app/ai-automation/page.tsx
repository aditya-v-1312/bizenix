import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import ServiceDetailPage from "@/components/sections/ServiceDetailPage";

export const metadata: Metadata = createPageMetadata({
  title: "AI Automation, Chatbots & Workflow Automation",
  description:
    "Practical AI automation for businesses, AI chatbots, AI agents, workflow automation, and business process automation from BIZENIX. Serving Vadodara, Gujarat, India, and worldwide. Chatbots ₹3,000–₹7,000; automation ₹5,000–₹12,000.",
  path: "/ai-automation",
  keywords: [
    "AI automation for businesses",
    "AI chatbots for businesses",
    "business process automation",
    "workflow automation",
    "business automation in Vadodara",
    "AI automation services in Gujarat",
  ],
});

export default function AIAutomationPage() {
  return (
    <ServiceDetailPage
      eyebrow="AI & Business Automation"
      stageLabel="Stage 2 · BIZENIX Intelligence"
      title="Let intelligent systems handle the repetitive work."
      subtitle="Practical AI chatbots, AI agents, and connected workflow automations that help your team respond faster, cut manual tasks, and keep operations running smoothly."
      pricingNote={{
        label: "Initial ranges",
        range: "Chatbots ₹3K–₹7K · Automation ₹5K–₹12K",
        detail: "Complex multi-tool systems quoted separately",
      }}
      whyTitle="Practical automation, zero hype."
      whyBody={[
        "Small and growing businesses lose hours every week to the same repetitive steps—answering identical enquiries late at night, copying form entries into spreadsheets, sending manual reminders, and updating trackers.",
        "BIZENIX focuses on practical AI chatbots and workflow automations that plug directly into the tools you already use, capturing every enquiry quickly and cutting manual handoffs without adding complexity for your team.",
        "From our base in Vadodara, we deliver business automation and AI services across Gujarat, India, and international teams.",
      ]}
      whoFor={[
        "Service businesses losing leads because enquiries aren't answered quickly enough",
        "Small teams manually copying form submissions, emails, or orders across tools",
        "Operations owners wanting reliable reminders, lead routing, and FAQ support without hiring extra admin staff",
      ]}
      benefits={[
        "Instant, consistent responses to common customer questions",
        "Structured lead capture routed straight to email, sheets, or CRM",
        "Less time spent copying data between disconnected apps",
        "Fewer missed follow-ups and manual entry errors",
        "Clear documentation so your team stays in full control",
      ]}
      deliverablesTitle="What we build under BIZENIX Intelligence."
      deliverables={[
        {
          title: "AI-Powered Chatbots",
          description:
            "Assistants trained around your business details to answer FAQs, guide visitors, and capture qualified enquiries.",
        },
        {
          title: "AI Agents",
          description:
            "Focused agents that summarize incoming requests, extract structured details, and assist internal workflows.",
        },
        {
          title: "Workflow Automation",
          description:
            "Automated sequences linking forms, email, spreadsheets, calendars, and internal notifications.",
        },
        {
          title: "Business Process Automation",
          description:
            "Streamlined multi-step operational processes across sales, onboarding, and customer support.",
        },
        {
          title: "API Integrations",
          description:
            "Reliable connections between your website, CRM, payment tools, and third-party business software.",
        },
        {
          title: "Intelligent Business Tools",
          description:
            "Custom internal helpers built to simplify specific recurring tasks inside your company.",
        },
      ]}
      relatedProjectIds={[
        "bizenix",
        "darsh-dream-tours",
        "bluegreen-tours-and-travels",
      ]}
      secondaryEnquiry={{
        label: "Enquire About Workflow Automation",
        service: "Workflow Automation",
      }}
      relatedLinks={[
        { label: "Business Website Development", href: "/web-development" },
        { label: "Business Intelligence & Analytics", href: "/business-analytics" },
        { label: "Automation Strategy", href: "/growth-strategy" },
      ]}
      faqs={[
        {
          q: "Do we need to replace our existing software to automate?",
          a: "Usually not. Most automations connect directly to the forms, email providers, spreadsheets, and CRMs you already rely on.",
        },
        {
          q: "Is AI automation practical for a small business?",
          a: "Yes. Even a single automated enquiry workflow or FAQ assistant can save hours every week and prevent missed customer messages.",
        },
        {
          q: "Will AI make up wrong answers to my customers?",
          a: "We design assistants around approved business information with clear guardrails and clean human handoff for complex or sensitive questions.",
        },
      ]}
      enquiryService="AI Chatbots"
    />
  );
}
