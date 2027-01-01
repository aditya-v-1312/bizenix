import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import ServiceDetailPage from "@/components/sections/ServiceDetailPage";

export const metadata: Metadata = createPageMetadata({
  title: "Business Intelligence & Data Analytics Solutions",
  description:
    "Practical business intelligence solutions, operational dashboards, and structured reporting by BIZENIX—turning raw business records into clear decisions for companies in Gujarat, India, and worldwide.",
  path: "/business-analytics",
  keywords: [
    "business intelligence solutions",
    "operational dashboards",
    "data analytics for businesses India",
    "Power BI dashboards Gujarat",
  ],
});

export default function BusinessAnalyticsPage() {
  return (
    <ServiceDetailPage
      eyebrow="Data & Business Intelligence"
      stageLabel="Stage 2 · BIZENIX Intelligence"
      title="Clear visibility into how your business operates."
      subtitle="We turn scattered spreadsheets, logs, and operational records into structured dashboards and straightforward reports built for everyday decision-making."
      whyTitle="Stop guessing from disconnected spreadsheets."
      whyBody={[
        "Most businesses already collect useful operational data—enquiries, orders, turnaround times, and customer touchpoints—but it sits spread across multiple files and platforms.",
        "By organizing your data into clean structures and readable visual views, we help business owners spot bottlenecks faster and review performance without manual weekly spreadsheet work.",
      ]}
      benefits={[
        "Centralized view of key operational and sales metrics",
        "Automated cleanup and structuring of raw business records",
        "Readable dashboards built for non-technical decision makers",
        "Faster identification of recurring delays or gaps",
        "Foundation ready for future AI-powered insights",
      ]}
      deliverablesTitle="Analytics & BI capabilities."
      deliverables={[
        {
          title: "Business Dashboards",
          description:
            "Interactive Power BI or web dashboards focused strictly on the metrics your team reviews.",
        },
        {
          title: "Data Organization",
          description:
            "Cleaning, normalizing, and structuring existing spreadsheets or SQL datasets.",
        },
        {
          title: "KPI & Operations Tracking",
          description:
            "Clear tracking across enquiries, conversions, operations, and logistics workflows.",
        },
        {
          title: "Automated Reporting",
          description:
            "Reduced manual copy-pasting when preparing weekly or monthly business reviews.",
        },
        {
          title: "Sales & Customer Insights",
          description:
            "Practical views showing where demand originates and where drop-offs occur.",
        },
        {
          title: "Research & Analysis",
          description:
            "Structured exploratory analysis for operational challenges or new initiatives.",
        },
      ]}
      relatedLinks={[
        { label: "AI & Workflow Automation", href: "/ai-automation" },
        { label: "Business Website Development", href: "/web-development" },
        { label: "Automation Strategy", href: "/growth-strategy" },
      ]}
      faqs={[
        {
          q: "Can you work with messy spreadsheets?",
          a: "Yes. Cleaning and structuring existing Excel, CSV, or Google Sheets records is typically the first step before building any dashboard.",
        },
        {
          q: "Do we need expensive BI licenses?",
          a: "We recommend tools that match your budget and team size—often starting with lightweight options before scaling up.",
        },
      ]}
      enquiryService="Data & Business Analytics"
    />
  );
}
