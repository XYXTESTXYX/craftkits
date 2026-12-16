export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: "Assets" | "Templates" | "Design Systems" | "Boilerplates" | "Bundles";
  fileFormat: string;
  deliverables: string[];
  creemCheckoutUrl: string; // Replace with your live Creem product link
  isPopular?: boolean;
  isFeatured?: boolean;
  badge?: string;
}

export const products: Product[] = [
  {
    id: "micro-icons-pack",
    name: "Vector & UI Micro-Assets Pack",
    tagline: "500+ crafted SVG icons and micro-illustrations",
    description: "Clean, pixel-perfect vector icons designed specifically for modern SaaS dashboards and web interfaces. Fully customizable stroke and fills.",
    price: 12,
    originalPrice: 29,
    category: "Assets",
    fileFormat: "SVG, Figma (.fig), React Icons (.tsx)",
    deliverables: [
      "500+ Vector Icons (24x24 & 16x16 grid)",
      "Ready-to-use React Lucide component wrapper",
      "Figma component library with auto-layout",
      "Lifetime updates & commercial license"
    ],
    creemCheckoutUrl: "https://whop.com/craftkits-175e/vector-ui-micro-assets-pack/",
  },
  {
    id: "social-media-growth-kit",
    name: "SaaS Launch & Social Media Kit",
    tagline: "50+ conversion-focused social templates",
    description: "High-impact social media graphic templates engineered for product launches, Twitter/X carousels, and LinkedIn thought-leadership posts.",
    price: 23,
    originalPrice: 49,
    category: "Assets",
    fileFormat: "Figma (.fig), Canva Template Links",
    deliverables: [
      "50+ Social Media Post Templates (Figma & Canva)",
      "10 Product Launch Graphic Frameworks",
      "Pre-formatted OpenGraph (OG) image templates",
      "Royalty-free commercial use"
    ],
    creemCheckoutUrl: "https://whop.com/craftkits-175e/saas-launch-social-media-kit/",
  },
  {
    id: "freelancer-operations-os",
    name: "Freelance & Contractor OS",
    tagline: "Complete client management workspace",
    description: "All-in-one Notion operating system for developers and designers: client onboarding portals, project trackers, proposal builders, and invoice logs.",
    price: 39,
    originalPrice: 79,
    category: "Templates",
    fileFormat: "Notion Template (.duplicate), PDF Guides",
    deliverables: [
      "Client Management CRM & Portal",
      "Automated Invoicing & Expense Tracker",
      "Project Roadmap & Milestone Sprint Boards",
      "Standard Client Onboarding Guide"
    ],
    creemCheckoutUrl: "https://whop.com/craftkits-175e/freelance-contractor-os/",
  },
  {
    id: "landing-page-wireframes",
    name: "Conversion Landing Page Wireframes",
    tagline: "25+ battle-tested layout wireframes",
    description: "Modular high-conversion wireframe blocks in Figma. Assemble landing pages that convert visitors in minutes.",
    price: 44,
    originalPrice: 89,
    category: "Design Systems",
    fileFormat: "Figma (.fig)",
    deliverables: [
      "25+ Responsive Wireframe Sections",
      "Mobile & Desktop Breakpoints included",
      "Typography & Spacing Design Tokens",
      "Copywriting placeholder formulas"
    ],
    creemCheckoutUrl: "https://whop.com/craftkits-175e/conversion-landing-page-wireframes/",
  },
  {
    id: "cold-outreach-sales-vault",
    name: "B2B Sales & Outreach Script Vault",
    tagline: "120+ proven outbound templates & swipe files",
    description: "Word-for-word cold email scripts, follow-up sequences, and objection-handling guides that have closed six figures in B2B contracts.",
    price: 66,
    originalPrice: 130,
    category: "Templates",
    fileFormat: "Markdown (.md), Notion, PDF",
    deliverables: [
      "120+ Cold Email & LinkedIn DM Sequences",
      "Objection Handling & Pricing Defense Playbook",
      "Follow-up cadence timelines & subject line formulas",
      "Instant Notion and PDF access"
    ],
    creemCheckoutUrl: "https://whop.com/craftkits-175e/b2b-sales-outreach-script-vault/",
  },
  {
    id: "dashboard-ui-components",
    name: "Tailwind Dashboard UI Kit",
    tagline: "80+ responsive dashboard components",
    description: "Copy-paste dashboard tables, analytics charts, user settings screens, and navigation bars built with Tailwind CSS and React.",
    price: 76,
    originalPrice: 150,
    category: "Boilerplates",
    fileFormat: "React / Next.js Source (.zip), Tailwind CSS",
    deliverables: [
      "80+ Pre-built React / Tailwind Components",
      "Light and Dark mode pre-configured",
      "Responsive data tables with filtering",
      "Full TypeScript source code included"
    ],
    isPopular: true,
    badge: "Popular",
    creemCheckoutUrl: "https://whop.com/craftkits-175e/tailwind-dashboard-ui-kit/",
  },
  {
    id: "startup-legal-operations-pack",
    name: "Startup Legal & Operating Agreements",
    tagline: "Essential legal templates for tech founders",
    description: "Drafted by business legal experts: Contractor agreements, Advisor SLAs, IP Assignment agreements, NDAs, and Board update decks.",
    price: 88,
    originalPrice: 180,
    category: "Templates",
    fileFormat: "DOCX, Google Docs, PDF",
    deliverables: [
      "Independent Contractor & Advisory Agreements",
      "Software IP Assignment & Non-Disclosure (NDA)",
      "Standard Terms of Service & Privacy Templates",
      "Investor Monthly Update Framework"
    ],
    creemCheckoutUrl: "https://whop.com/craftkits-175e/startup-legal-operating-agreements/",
  },
  {
    id: "complete-saas-design-system",
    name: "Complete SaaS Design System",
    tagline: "Enterprise-grade Figma tokens & UI components",
    description: "A comprehensive Figma design system featuring auto-layout 5.0, variables, dark/light modes, color token hierarchies, and over 1,200 UI variants.",
    price: 98,
    originalPrice: 199,
    category: "Design Systems",
    fileFormat: "Figma File (.fig), Design Tokens (.json)",
    deliverables: [
      "1,200+ Figma Component Variants with Auto-Layout",
      "Global Variable Tokens (Colors, Typography, Spacing)",
      "Full Light & Dark Theme Support",
      "Component documentation & update guide"
    ],
    creemCheckoutUrl: "https://whop.com/craftkits-175e/complete-saas-design-system/",
  },
  {
    id: "nextjs-saas-boilerplate",
    name: "Production Next.js Website Template",
    tagline: "High-performance marketing & blog template",
    description: "A full-fledged marketing website template built with Next.js 15, Tailwind CSS, TypeScript, and MDX Blog support. 100/100 Lighthouse performance.",
    price: 116,
    originalPrice: 240,
    category: "Boilerplates",
    fileFormat: "GitHub Repository Access, ZIP Archive",
    deliverables: [
      "Next.js App Router codebase with TypeScript",
      "SEO & OpenGraph metadata pre-configured",
      "MDX-powered documentation & blog engine",
      "1-Click Vercel deployment button"
    ],
    creemCheckoutUrl: "https://whop.com/craftkits-175e/production-next-js-website-template",
  },
  {
    id: "agency-growth-scaling-suite",
    name: "Agency Operations & Scaling Suite",
    tagline: "The master operating system for digital agencies",
    description: "The complete system used to scale digital agencies: project profitability estimators, contractor hiring funnels, and automated client feedback systems.",
    price: 142,
    originalPrice: 290,
    category: "Templates",
    fileFormat: "Notion Workspace, Google Sheets, SOP PDFs",
    deliverables: [
      "Full Notion Agency Operating System",
      "Financial Forecasting & Margin Calculators",
      "Hiring & Contractor Assessment Pipeline",
      "Step-by-step SOP library for client delivery"
    ],
    creemCheckoutUrl: "https://whop.com/craftkits-175e/agency-operations-scaling-suite/",
  },
  {
    id: "all-access-lifetime-bundle",
    name: "The All-Access Lifetime Bundle",
    tagline: "Every single template, boilerplate, and UI system forever",
    description: "Get immediate access to all 10 individual kits listed above plus all future kits we release. Includes full unlimited commercial & agency licensing.",
    price: 229,
    originalPrice: 890,
    category: "Bundles",
    fileFormat: "Instant All-Access Cloud Vault + GitHub Org",
    deliverables: [
      "All 10 Current Kits & Boilerplates (Over $800 value)",
      "All future kits, templates, and UI components added for free",
      "Unlimited Commercial & Client Project License",
      "Direct Priority Support & GitHub repository access"
    ],
    isFeatured: true,
    badge: "Best Value",
    creemCheckoutUrl: "https://whop.com/craftkits-175e/the-all-access-lifetime-bundle/",
  },
];
