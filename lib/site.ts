export const SITE = {
  name: "BIZENIX",
  url: "https://bizenix.in",
  tagline: "Intelligence for the Next Era of Business.",
  descriptor: "Websites. AI. Automation. Intelligent Systems.",
  philosophy:
    "Businesses shouldn't just operate digitally. They should operate intelligently.",
  description:
    "BIZENIX is an intelligent business technology company helping startups, SMBs, and growing enterprises build digital infrastructure, adopt practical AI systems, and automate operations.",
  email: "aditya@bizenix.in",
  location: "Vadodara, Gujarat, India",
  availability: "Working with clients in India & worldwide",
  founder: {
    name: "Aditya Chandiramani",
    role: "Founder",
    linkedin: "https://linkedin.com/in/adityachandiramani",
    portfolio: "https://adityachandiramani.vercel.app/",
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

export type WorkItem = {
  id: string;
  title: string;
  type: "Internal Platform" | "Product Prototype" | "Analytics Project" | "Research Study";
  category: string;
  summary: string;
  problem: string;
  approach: string;
  capabilities: string[];
  link?: { label: string; href: string };
  visual: "platform" | "attendance" | "logistics" | "waste";
};

export const SELECTED_WORK: WorkItem[] = [
  {
    id: "bizenix-platform",
    title: "BIZENIX Web Platform",
    type: "Internal Platform",
    category: "Digital Infrastructure",
    summary:
      "Our own digital headquarters—engineered for clear positioning, responsive performance, structured SEO, and direct project enquiry workflows.",
    problem:
      "Moving beyond a conventional agency site into an editorial technology platform that communicates both immediate services and long-term direction honestly.",
    approach:
      "Built on Next.js, TypeScript, and Tailwind CSS with intentional motion, validated server-side enquiry handling via Resend, and semantic SEO architecture.",
    capabilities: ["Next.js", "TypeScript", "Tailwind CSS", "Resend API"],
    link: { label: "View Live Site", href: "https://bizenix.in" },
    visual: "platform",
  },
  {
    id: "smart-attendance-tracker",
    title: "Smart Attendance Tracker",
    type: "Product Prototype",
    category: "Intelligent Tools",
    summary:
      "An automated attendance management prototype designed to replace manual tracking with structured digital logging and quick reporting.",
    problem:
      "Manual attendance registers are slow to maintain, error-prone, and make identifying attendance patterns difficult.",
    approach:
      "Built a lightweight Python and Streamlit interface backed by SQL storage to streamline entry, record lookup, and summary reporting.",
    capabilities: ["Python", "Streamlit", "SQL", "Workflow Design"],
    visual: "attendance",
  },
  {
    id: "logistics-operations-dashboard",
    title: "Logistics Operations Dashboard",
    type: "Analytics Project",
    category: "Data & Business Intelligence",
    summary:
      "A business intelligence dashboard organizing operational logistics data into clear performance views for faster tracking and review.",
    problem:
      "Raw operational spreadsheets obscure bottlenecks, turnaround times, and shipment status patterns.",
    approach:
      "Structured and queried operational datasets with SQL and modeled interactive Power BI views focused on readability and practical decision-making.",
    capabilities: ["Power BI", "SQL", "Data Modeling", "Reporting"],
    visual: "logistics",
  },
  {
    id: "urban-waste-management",
    title: "Urban Waste Management Analysis",
    type: "Research Study",
    category: "Data Analysis & Research",
    summary:
      "A data-driven research study examining urban waste handling patterns, gaps, and areas for systematic operational improvement.",
    problem:
      "Understanding how waste generation and collection metrics relate across urban categories requires structured cleanup and clear visualization.",
    approach:
      "Cleaned and analyzed multi-category datasets in Excel and Power BI to surface clear structural observations.",
    capabilities: ["Power BI", "Excel", "Data Cleaning", "Research"],
    visual: "waste",
  },
];
