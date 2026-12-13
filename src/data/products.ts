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
  creemCheckoutUrl: string; // Live Creem product URL. Empty string = checkout not configured yet (card renders as unavailable).
  image: string; // Path under /public, 1200x900 illustrative preview
  imageAlt: string;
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
    image: "/products/micro-icons-pack.png",
    imageAlt: "Illustration of a grid of simple icon tiles from the Vector & UI Micro-Assets Pack.",
    creemCheckoutUrl: "https://www.creem.io/payment/prod_2BkWFAJ6jyR3RGs5DaJG5g",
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
    image: "/products/social-media-growth-kit.png",
    imageAlt: "Illustration of three social post cards with a media area from the SaaS Launch & Social Media Kit.",
    creemCheckoutUrl: "https://www.creem.io/payment/prod_KqHqeEmWmzg81zbL6xukP",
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
    image: "/products/freelancer-operations-os.png",
    imageAlt: "Illustration of a workspace page with a sidebar, a client table and a checklist from the Freelance & Contractor OS.",
    creemCheckoutUrl: "https://www.creem.io/payment/prod_3VaZjWDPd7t4G7PCxt6CyS",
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
    image: "/products/landing-page-wireframes.png",
    imageAlt: "Illustration of wireframe blocks with placeholder image areas from the Conversion Landing Page Wireframes.",
    creemCheckoutUrl: "https://www.creem.io/payment/prod_tOptPmFVOIa7wzsJiqdpU",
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
    image: "/products/cold-outreach-sales-vault.png",
    imageAlt: "Illustration of stacked document pages with a highlighted message block from the B2B Sales & Outreach Script Vault.",
    creemCheckoutUrl: "https://www.creem.io/payment/prod_7PWoCoczd3E4cPBEhI3UZR",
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
    image: "/products/dashboard-ui-components.png",
    imageAlt: "Illustration of a dashboard screen with a sidebar, stat tiles, a chart and a data table from the Tailwind Dashboard UI Kit.",
    creemCheckoutUrl: "https://www.creem.io/payment/prod_JgSN2v4iGznZ6rUD8SxXU",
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
    image: "/products/startup-legal-operations-pack.png",
    imageAlt: "Illustration of two document pages with numbered clauses and signature lines from the Startup Legal & Operating Agreements pack.",
    creemCheckoutUrl: "https://www.creem.io/payment/prod_4gDkJ0Xa3jE4PAzyrTtEdc",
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
    // TODO(abdelali): paste the live Creem product URL for this kit, e.g.
    // "https://www.creem.io/payment/prod_55f5GxgcVuDmXDvr2bBeNv".
    // Left empty on purpose: the old placeholder URL redirected in a loop.
    image: "/products/complete-saas-design-system.png",
    imageAlt: "Illustration of a design system sheet with a type scale, colour swatches and component tiles from the Complete SaaS Design System.",
    creemCheckoutUrl: "",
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
    image: "/products/nextjs-saas-boilerplate.png",
    imageAlt: "Illustration of a browser window showing a marketing page with a hero, buttons and feature cards from the Production Next.js Website Template.",
    creemCheckoutUrl: "https://www.creem.io/payment/prod_5MpgaQUqZlp5wdccsAJw3Y",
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
    image: "/products/agency-growth-scaling-suite.png",
    imageAlt: "Illustration of an agency workspace with a spreadsheet table and kanban columns from the Agency Operations & Scaling Suite.",
    creemCheckoutUrl: "https://www.creem.io/payment/prod_1DnVGFP7tn8W8PIqOfquRL",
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
    image: "/products/all-access-lifetime-bundle.png",
    imageAlt: "Illustration of a grid of preview tiles covering icons, dashboards, documents and design tokens in the All-Access Lifetime Bundle.",
    creemCheckoutUrl: "https://www.creem.io/payment/prod_HRNAYsPLlbFPrj3vqnOLw",
  },
];
