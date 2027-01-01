export const SITE = {
  name: "BIZENIX",
  url: "https://bizenix.adityachandiramani.in",
  tagline: "Intelligence for the Next Era of Business.",
  descriptor: "Websites. AI. Automation. Intelligent Systems.",
  philosophy:
    "Businesses shouldn't just operate digitally. They should operate intelligently.",
  description:
    "BIZENIX is an Intelligent Business Technology Company helping businesses build digital infrastructure, implement practical artificial intelligence and automate business operations.",
  email: "adityadevbuilds@gmail.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || "",
  location: "Vadodara, Gujarat, India",
  serviceArea:
    "Based in Vadodara, Gujarat — serving businesses across Ahmedabad, Surat, India, and worldwide.",
  availability: "Serving clients across India & worldwide",
  instagram: "https://www.instagram.com/bizenix.in/",
  founder: {
    name: "Aditya Chandiramani",
    role: "Founder",
    linkedin: "https://www.linkedin.com/in/adityachandiramani/",
    portfolio: "https://www.adityachandiramani.in/",
  },
} as const;

export const INITIAL_PRICING = [
  {
    id: "website-development",
    service: "Website Development",
    range: "₹5,000 – ₹10,000",
    stage: "Stage 1 · Digital",
    summary:
      "Fast, responsive business websites and landing pages engineered for credibility, clarity, and conversion.",
    includes: [
      "Custom responsive layout (desktop, tablet, mobile)",
      "SEO-ready structure & fast page performance",
      "Enquiry forms, analytics & essential integrations",
    ],
    href: "/web-development",
  },
  {
    id: "ai-chatbots",
    service: "AI Chatbots",
    range: "₹3,000 – ₹7,000",
    stage: "Stage 2 · Intelligence",
    summary:
      "Intelligent assistants trained around your business to answer questions, qualify enquiries, and assist customers around the clock.",
    includes: [
      "Website or messaging-channel assistant setup",
      "Structured around your services, FAQs & tone",
      "Clean lead capture and human handoff",
    ],
    href: "/ai-automation",
  },
  {
    id: "workflow-automation",
    service: "Workflow Automation",
    range: "₹5,000 – ₹12,000",
    stage: "Stage 2 · Intelligence",
    summary:
      "Practical automations that connect your tools, eliminate repetitive manual work, and keep operations running smoothly.",
    includes: [
      "Lead routing, CRM sync & email automation",
      "API integrations between existing tools",
      "Clear documentation & operational handoff",
    ],
    href: "/ai-automation",
  },
] as const;

export const SERVICE_PILLARS = [
  {
    index: "01",
    title: "Digital Development",
    stage: "BIZENIX Digital",
    description:
      "Reliable, modern digital infrastructure that establishes credibility and gives your business a strong online foundation.",
    items: [
      "Business Websites",
      "E-commerce Websites",
      "Custom Web Applications",
      "Landing Pages",
      "Digital Infrastructure",
      "Website Integrations",
    ],
    href: "/web-development",
    cta: "Explore Digital",
  },
  {
    index: "02",
    title: "AI & Intelligent Systems",
    stage: "BIZENIX Intelligence",
    description:
      "Practical AI solutions that assist customers, reduce manual effort, and help teams make better operational decisions.",
    items: [
      "AI-Powered Chatbots",
      "AI Agents",
      "Intelligent Business Tools",
      "Data & Business Intelligence",
      "Decision-Support Dashboards",
      "Custom AI Integrations",
    ],
    href: "/ai-automation",
    cta: "Explore AI Systems",
  },
  {
    index: "03",
    title: "Business Automation",
    stage: "BIZENIX Intelligence",
    description:
      "Connected workflows that remove repetitive handoffs across sales, support, reporting, and day-to-day operations.",
    items: [
      "Workflow Automation",
      "Business Process Automation",
      "API Integrations",
      "CRM & Lead Routing",
      "Email & Follow-Up Systems",
      "Operational Reporting",
    ],
    href: "/business-analytics",
    cta: "Explore Automation",
  },
] as const;

export const BIZENIX_STAGES = [
  {
    stage: "Stage 1",
    name: "BIZENIX Digital",
    status: "Available Today",
    statusTone: "active" as const,
    summary:
      "The digital foundation every modern business needs—built for speed, clarity, and reliability.",
    capabilities: [
      "Business websites",
      "E-commerce websites",
      "Custom web applications",
      "Landing pages",
      "Digital infrastructure",
      "Website integrations",
    ],
  },
  {
    stage: "Stage 2",
    name: "BIZENIX Intelligence",
    status: "Growing Focus",
    statusTone: "growing" as const,
    summary:
      "Practical AI and automation layered directly onto your existing operations to save time and improve clarity.",
    capabilities: [
      "AI-powered chatbots",
      "AI agents",
      "Workflow automation",
      "Business process automation",
      "API integrations",
      "Intelligent business tools",
      "Data & business intelligence",
    ],
  },
  {
    stage: "Stage 3",
    name: "BIZENIX Enterprise OS",
    status: "Long-Term Vision · In Development",
    statusTone: "vision" as const,
    summary:
      "An interconnected AI-powered operating system envisioned to help businesses manage, automate, and understand their operations from one intelligent ecosystem. Not currently available for purchase.",
    capabilities: [
      "Connected business workflows",
      "AI-powered operational assistance",
      "Intelligent business insights",
      "Unified business management",
      "Automated processes across departments",
      "Centralized business intelligence",
    ],
  },
] as const;

export const PROCESS_STEPS = [
  {
    index: "01",
    title: "Understand",
    description:
      "We learn how your business actually operates—your customers, bottlenecks, goals, and what matters most right now.",
  },
  {
    index: "02",
    title: "Architect",
    description:
      "We map out the right structure across web, data, and automation so every piece works together cleanly.",
  },
  {
    index: "03",
    title: "Build",
    description:
      "We engineer fast, dependable websites, applications, and intelligent tools tailored to your requirements.",
  },
  {
    index: "04",
    title: "Automate",
    description:
      "We connect workflows, remove repetitive manual tasks, and introduce practical AI where it genuinely saves time.",
  },
  {
    index: "05",
    title: "Evolve",
    description:
      "As your business grows, we refine, integrate, and expand your systems so your technology keeps pace with your ambition.",
  },
] as const;

export type WorkRelationship =
  | "Client Project"
  | "Portfolio Build"
  | "Personal Project"
  | "Internal Platform";

export type WorkItem = {
  id: string;
  title: string;
  relationship: WorkRelationship;
  category: string;
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl: string;
  repoUrl: string;
  screenshot: string;
  screenshotAlt: string;
  relatedServices: { label: string; href: string }[];
  featured?: boolean;
};

export function getWhatsAppUrl(message?: string): string | null {
  if (!SITE.whatsappNumber) return null;
  const text = encodeURIComponent(
    message || "Hi BIZENIX, I'd like to discuss a project."
  );
  return `https://wa.me/${SITE.whatsappNumber}?text=${text}`;
}

export const SELECTED_WORK: WorkItem[] = [
  {
    id: "darsh-dream-tours",
    title: "Darsh Dream Tours",
    relationship: "Client Project",
    category: "Travel & Tourism",
    summary:
      "A boutique travel agency website for Vadodara-based Darsh Dream Tours, featuring curated domestic and international destinations, packages, a last-minute hotel desk, and customer enquiry flows.",
    highlights: [
      "Editorial travel presentation tailored to boutique itinerary planning",
      "Dedicated Destinations, Packages & Stays, Visa Services, and Plan a Journey flows",
      "Interactive travel concierge prompt and direct enquiry workflow",
    ],
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://www.darshdreamtours.com/",
    repoUrl: "https://github.com/aditya-v-1312/ddt",
    screenshot: "/projects/darsh-dream-tours.jpg",
    screenshotAlt:
      "Darsh Dream Tours homepage showing curated travel hero, navigation, and travel concierge widget",
    relatedServices: [
      { label: "Web Development", href: "/web-development" },
      { label: "AI & Workflow Automation", href: "/ai-automation" },
    ],
    featured: true,
  },
  {
    id: "bluegreen-tours-and-travels",
    title: "BlueGreen Tours & Travels",
    relationship: "Client Project",
    category: "Travel & Tourism",
    summary:
      "A travel website for BlueGreen™ Tours and Travel showcasing domestic and international holidays, flights, 3★ to 5★ stays, visa assistance, and an interactive 4-step trip planner.",
    highlights: [
      "Built around the BlueGreen™ brand palette and multi-page navigation",
      "Interactive 4-step Trip Planner alongside Destinations, Experiences, and Visa pages",
      "Direct WhatsApp and trip concierge enquiry entry points",
    ],
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://bluegreentoursandtravels.vercel.app/",
    repoUrl: "https://github.com/aditya-v-1312/bluegreentoursandtravels",
    screenshot: "/projects/bluegreen-tours.jpg",
    screenshotAlt:
      "BlueGreen Tours and Travel homepage showing holiday planning hero, urgent hotel desk, and WhatsApp CTA",
    relatedServices: [
      { label: "Web Development", href: "/web-development" },
      { label: "AI & Workflow Automation", href: "/ai-automation" },
    ],
  },
  {
    id: "bizenix",
    title: "BIZENIX",
    relationship: "Internal Platform",
    category: "Business Technology / Digital Development",
    summary:
      "The official BIZENIX website—representing our approach to digital development, intelligent systems, workflow automation, transparent starting pricing, and long-term Enterprise OS direction.",
    highlights: [
      "Three-stage positioning across Digital, Intelligence, and Enterprise OS vision",
      "Interactive AI & workflow architecture explorer and curated project showcase",
      "Validated Resend API enquiry pipeline and structured SEO metadata",
    ],
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Resend API"],
    liveUrl: "https://bizenix.adityachandiramani.in",
    repoUrl: "https://github.com/aditya-v-1312/bizenix",
    screenshot: "/projects/bizenix.jpg",
    screenshotAlt:
      "BIZENIX official website homepage showing Intelligence for the Next Era of Business headline and three-stage strip",
    relatedServices: [
      { label: "Web Development", href: "/web-development" },
      { label: "AI & Workflow Automation", href: "/ai-automation" },
      { label: "Business Analytics", href: "/business-analytics" },
    ],
  },
  {
    id: "aditya",
    title: "ADITYA",
    relationship: "Personal Project",
    category: "Personal Developer Portfolio",
    summary:
      "Aditya Chandiramani's bilingual (EN/FR) personal developer portfolio highlighting full-stack engineering, data science, and AI work with an interactive 3D globe experience.",
    highlights: [
      "Bilingual English / French localization powered by next-intl",
      "Interactive WebGL 3D globe plotting global locations and journey arcs",
      "Education, experience timeline, project showcase, and resume access",
    ],
    stack: ["Next.js 16", "React 19", "next-intl", "react-globe.gl"],
    liveUrl: "https://www.adityachandiramani.in/",
    repoUrl: "https://github.com/aditya-v-1312/ADITYA",
    screenshot: "/projects/aditya.jpg",
    screenshotAlt:
      "Aditya Chandiramani personal developer portfolio featuring bilingual toggle and interactive 3D globe",
    relatedServices: [
      { label: "Web Development", href: "/web-development" },
      { label: "Business Analytics", href: "/business-analytics" },
    ],
  },
  {
    id: "payal",
    title: "Payal",
    relationship: "Portfolio Build",
    category: "Personal Portfolio Website",
    summary:
      "A clean, dark-and-gold personal portfolio website for Payal Mulchandani highlighting digital marketing, web design services, skills, education, and project previews.",
    highlights: [
      "Editorial dark aesthetic with warm gold typography accents",
      "Structured sections covering About, Skills, Portfolio, Services, Education, and Contact",
      "Fast, zero-framework static build hosted on GitHub Pages",
    ],
    stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    liveUrl: "https://aditya-v-1312.github.io/payal/",
    repoUrl: "https://github.com/aditya-v-1312/payal",
    screenshot: "/projects/payal.jpg",
    screenshotAlt:
      "Payal Mulchandani personal portfolio homepage showcasing digital marketing and web design services",
    relatedServices: [{ label: "Web Development", href: "/web-development" }],
  },
  {
    id: "hansita",
    title: "Hansita",
    relationship: "Portfolio Build",
    category: "Personal Portfolio Website",
    summary:
      "A responsive personal portfolio website for Hansita Bundel showcasing WordPress design, digital marketing work, project thumbnails, skills, and downloadable resume access.",
    highlights: [
      "High-contrast dark navy and electric blue visual system",
      "Structured navigation for About, Skills, Portfolio, Services, Education, and Contact",
      "Lightweight static build hosted on GitHub Pages",
    ],
    stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    liveUrl: "https://aditya-v-1312.github.io/hansita/",
    repoUrl: "https://github.com/aditya-v-1312/hansita",
    screenshot: "/projects/hansita.jpg",
    screenshotAlt:
      "Hansita Bundel personal portfolio homepage showcasing WordPress design and digital marketing work",
    relatedServices: [{ label: "Web Development", href: "/web-development" }],
  },
];
