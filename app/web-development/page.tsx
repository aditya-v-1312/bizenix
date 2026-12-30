import type { Metadata } from "next";
import ServiceDetailPage from "@/components/sections/ServiceDetailPage";

export const metadata: Metadata = {
  title: "Web Development",
  description:
    "Business websites, e-commerce sites, landing pages, and custom web applications built by BIZENIX. Initial range ₹5,000–₹10,000.",
  alternates: { canonical: "/web-development" },
};

export default function WebDevelopmentPage() {
  return (
    <ServiceDetailPage
      eyebrow="Digital Development"
      stageLabel="Stage 1 · BIZENIX Digital"
      title="Websites and web apps built as real business infrastructure."
      subtitle="Fast, responsive, SEO-ready websites, e-commerce stores, and custom web applications designed to build credibility and connect smoothly with your workflows."
      pricingNote={{
        label: "Initial range",
        range: "₹5,000 – ₹10,000",
        detail: "Custom apps & e-commerce quoted separately",
      }}
      whyTitle="More than an online brochure."
      whyBody={[
        "For most businesses, your website is the first place customers evaluate whether to trust you. A slow, dated, or unclear experience loses enquiries before a conversation ever starts.",
        "We engineer clean, dependable websites built with modern frameworks—structured so they can later connect to AI assistants, automated lead routing, and analytics without starting over.",
      ]}
      benefits={[
        "Fully responsive across desktop, tablet, and mobile screens",
        "Fast page loads with accessible, SEO-friendly HTML structure",
        "Working enquiry forms connected directly to your email or CRM",
        "Clear copy structure designed for non-technical business buyers",
        "Built to integrate smoothly with future automation and AI tools",
      ]}
      deliverablesTitle="What we build under BIZENIX Digital."
      deliverables={[
        {
          title: "Business Websites",
          description:
            "Clear, credible company websites structured to explain your offerings and capture enquiries.",
        },
        {
          title: "E-commerce Websites",
          description:
            "Clean product storefronts with intuitive navigation, checkout readiness, and mobile usability.",
        },
        {
          title: "Custom Web Applications",
          description:
            "Tailored portals, internal tools, and interactive web software built around your operations.",
        },
        {
          title: "Landing Pages",
          description:
            "Focused campaign or product pages engineered for clarity and straightforward conversion.",
        },
        {
          title: "Digital Infrastructure",
          description:
            "Domain setup, hosting configuration, SSL, analytics foundations, and SEO metadata.",
        },
        {
          title: "Website Integrations",
          description:
            "Email workflows, API connections, form routing, and embedded AI customer assistants.",
        },
      ]}
      faqs={[
        {
          q: "What affects the final cost of a website?",
          a: "The ₹5,000–₹10,000 initial range covers focused foundational business websites and landing pages. Multi-page platforms, e-commerce catalogs, custom web apps, and integrations are scoped individually.",
        },
        {
          q: "Will my website work properly on mobile devices?",
          a: "Yes. Every site is designed and checked across desktop, tablet, and mobile viewports before launch.",
        },
        {
          q: "Can you redesign an existing site?",
          a: "Yes. We can modernize both the visual design and underlying architecture while preserving useful URLs and existing integrations.",
        },
      ]}
      enquiryService="Website Development"
    />
  );
}
