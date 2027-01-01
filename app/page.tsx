import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import Hero from "@/components/sections/Hero";
import Philosophy from "@/components/sections/Philosophy";
import WhatWeDo from "@/components/sections/WhatWeDo";
import Intelligence from "@/components/sections/Intelligence";
import WorkPreview from "@/components/sections/WorkPreview";
import Process from "@/components/sections/Process";
import EnterpriseVision from "@/components/sections/EnterpriseVision";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = createPageMetadata({
  title: "BIZENIX — Intelligence for the Next Era of Business.",
  absoluteTitle: true,
  description:
    "BIZENIX is an Intelligent Business Technology Company based in Vadodara, Gujarat, India. We deliver business website development, AI automation, AI chatbots, workflow automation, and custom web applications for clients across India and worldwide.",
  path: "/",
  keywords: [
    "intelligent business technology company",
    "website development in Vadodara",
    "business automation in Vadodara",
    "AI automation services in Gujarat",
    "website development India",
    "AI chatbots for businesses",
  ],
});

export default function Home() {
  return (
    <main>
      <Hero />
      <Philosophy />
      <WhatWeDo />
      <Intelligence />
      <WorkPreview />
      <Process />
      <EnterpriseVision />
      <CTA />
    </main>
  );
}
