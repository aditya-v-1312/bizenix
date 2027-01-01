import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import ServiceDetailPage from "@/components/sections/ServiceDetailPage";

export const metadata: Metadata = createPageMetadata({
  title: "Technical SEO & Digital Acquisition Foundations",
  description:
    "Search visibility, technical SEO architecture, conversion-focused landing pages, and connected enquiry automation aligned with your business website and systems.",
  path: "/digital-marketing",
  keywords: [
    "technical SEO foundations",
    "landing page architecture",
    "digital acquisition systems India",
  ],
});

export default function DigitalMarketingPage() {
  return (
    <ServiceDetailPage
      eyebrow="Digital Marketing"
      stageLabel="Supporting Capability"
      title="Visibility connected to a system that actually converts."
      subtitle="Traffic without structure wastes budget. We align search visibility, focused messaging, and enquiry workflows so interested visitors turn into real conversations."
      whyTitle="Acquisition works best on a strong foundation."
      whyBody={[
        "Sending visitors to a slow site with no follow-up process leaves enquiries on the table. Before scaling campaigns, we make sure your landing pages, analytics, and enquiry routing work together.",
        "From technical SEO foundations to structured campaign landing pages, every step is grounded in clear business outcomes.",
      ]}
      benefits={[
        "Clean technical SEO and structured metadata across key pages",
        "Focused landing pages matched to search and campaign intent",
        "Connected enquiry capture and automated follow-up reminders",
        "Clear tracking so you know which channels bring real enquiries",
      ]}
      deliverablesTitle="Digital marketing focus areas."
      deliverables={[
        {
          title: "Search Engine Optimization",
          description:
            "On-page structure, semantic HTML, sitemaps, metadata, and performance foundations.",
        },
        {
          title: "Landing Page Architecture",
          description:
            "Dedicated conversion pages tailored to specific services or customer segments.",
        },
        {
          title: "Content & Positioning",
          description:
            "Clear, jargon-free copy that builds confidence with non-technical buyers.",
        },
        {
          title: "Analytics & Tracking",
          description:
            "Practical measurement of traffic sources, page engagement, and enquiry submissions.",
        },
        {
          title: "Email & Follow-Up Automation",
          description:
            "Timely acknowledgements and structured nurturing sequences tied to your enquiry forms.",
        },
        {
          title: "Campaign Planning",
          description:
            "Focused digital channel recommendations suited to your stage and budget.",
        },
      ]}
      relatedLinks={[
        { label: "Business Website Development", href: "/web-development" },
        { label: "AI & Workflow Automation", href: "/ai-automation" },
        { label: "Brand Identity", href: "/branding" },
      ]}
      faqs={[
        {
          q: "Should we invest in SEO or a better website first?",
          a: "Usually together—clean site architecture, fast loading, and clear positioning form the foundation that makes SEO and paid campaigns much more effective.",
        },
        {
          q: "Do you promise guaranteed search rankings?",
          a: "No responsible company can guarantee rankings. We focus on solid technical foundations, clear content, and steady, measurable execution.",
        },
      ]}
      enquiryService="Brand Identity / Marketing / Strategy"
    />
  );
}
