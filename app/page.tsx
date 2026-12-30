import Hero from "@/components/sections/Hero";
import Philosophy from "@/components/sections/Philosophy";
import WhatWeDo from "@/components/sections/WhatWeDo";
import Intelligence from "@/components/sections/Intelligence";
import WorkPreview from "@/components/sections/WorkPreview";
import Process from "@/components/sections/Process";
import EnterpriseVision from "@/components/sections/EnterpriseVision";
import CTA from "@/components/sections/CTA";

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
