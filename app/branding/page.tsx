import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import ServiceDetailPage from "@/components/sections/ServiceDetailPage";

export const metadata: Metadata = createPageMetadata({
  title: "Brand Identity & Digital Positioning Systems",
  description:
    "Modern brand identity, positioning, UI design direction, and consistent visual systems for technology companies and growing businesses—part of BIZENIX Digital.",
  path: "/branding",
  keywords: [
    "brand identity systems",
    "digital brand positioning",
    "UI design direction India",
  ],
});

export default function BrandingPage() {
  return (
    <ServiceDetailPage
      eyebrow="Brand Identity"
      stageLabel="Stage 1 · BIZENIX Digital"
      title="Clear positioning and visual systems people trust."
      subtitle="Credibility starts before someone reads your first headline. We help businesses articulate what they stand for and express it consistently across web, product, and communication."
      whyTitle="Cohesive identity builds immediate trust."
      whyBody={[
        "A fragmented look—mismatched fonts, dated visuals, unclear messaging—creates friction even when your product or service is genuinely strong.",
        "We focus on sharp positioning, restrained modern visual language, and reusable guidelines so your website, documents, and customer touchpoints feel like one serious company.",
      ]}
      benefits={[
        "Clear messaging aligned with your actual customers",
        "Consistent typography, color, and layout system across digital touchpoints",
        "Modern visual presentation without short-lived gimmicks",
        "Reusable assets ready for web, decks, and social channels",
      ]}
      deliverablesTitle="What brand identity includes."
      deliverables={[
        {
          title: "Brand Positioning",
          description:
            "Sharpening how you describe your value, audience, and long-term direction.",
        },
        {
          title: "Visual Identity System",
          description:
            "Logo refinement, color palette, typography hierarchy, and graphic principles.",
        },
        {
          title: "UI Design Direction",
          description:
            "Interface aesthetics and component styling designed for digital products and websites.",
        },
        {
          title: "Brand Guidelines",
          description:
            "Practical usage documentation so your team stays consistent over time.",
        },
        {
          title: "Website Messaging Refresh",
          description:
            "Rewriting confusing technical jargon into confident, clear business language.",
        },
        {
          title: "Digital Assets",
          description:
            "Open Graph previews, social templates, and consistent presentation assets.",
        },
      ]}
      relatedLinks={[
        { label: "Business Website Development", href: "/web-development" },
        { label: "Technical SEO Foundations", href: "/digital-marketing" },
        { label: "Selected Work", href: "/portfolio" },
      ]}
      faqs={[
        {
          q: "Can branding be bundled with a website redesign?",
          a: "Yes—combining messaging, visual direction, and web development ensures your site launches with a completely unified identity.",
        },
        {
          q: "Do we only receive a logo?",
          a: "No. A serious identity covers typography, colors, tone, layout rules, and digital assets—not just a standalone icon.",
        },
      ]}
      enquiryService="Brand Identity / Marketing / Strategy"
    />
  );
}
