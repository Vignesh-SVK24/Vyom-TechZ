export type PortfolioCategory =
  | "All Projects"
  | "Websites"
  | "Web Applications"
  | "Mobile Applications"
  | "AI & Automation"
  | "Creative Technology";

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All Projects">;
  shortDescription: string;
  overview: string;
  requirement: string;
  solution: string;
  features: string[];
  techStack: string[];
  status: "Studio Concept" | "Editable Blueprint";
  featured?: boolean;
  liveUrl?: string;
  githubUrl?: string;
  accentTone: "amber" | "gold" | "mocha";
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "vyom-corporate-web-blueprint",
    title: "Spatial Brand & Corporate Web Architecture",
    category: "Websites",
    featured: true,
    shortDescription:
      "A high-contrast editorial website architecture pairing warm glassmorphism with dual-theme precision and smooth motion choreography.",
    overview:
      "Created as an architectural reference for technology-driven companies seeking distinctive visual identity without sacrificing speed or accessibility.",
    requirement:
      "Deliver an expressive, memorable digital presence with zero-flash theme switching, responsive mobile ergonomics, and semantic SEO structure.",
    solution:
      "Built on Next.js App Router and TypeScript with scoped brand colour tokens, GPU-friendly Motion transitions, and modular section components.",
    features: [
      "Dual-theme Deep Espresso & Warm Cream token system",
      "Curved radial service dial & cascading principle deck",
      "Accessible keyboard navigation & reduced-motion support",
      "SEO-structured metadata, sitemap, and JSON-LD schema",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    status: "Studio Concept",
    accentTone: "amber",
  },
  {
    id: "client-operations-portal-blueprint",
    title: "Modular Client Operations Web Platform",
    category: "Web Applications",
    shortDescription:
      "A structured browser-based dashboard blueprint for managing project milestones, inquiries, and service workflows.",
    overview:
      "Designed to streamline how growing organizations track deliverables, review updates, and collaborate in one unified web application.",
    requirement:
      "Replace scattered spreadsheets and manual status emails with a clean, responsive, database-ready web portal.",
    solution:
      "Architected around reusable TypeScript data models, role-conscious views, and instant client-side filtering with skeleton loading states.",
    features: [
      "Interactive status views & milestone tracking",
      "Clean, responsive table and card layouts",
      "API-ready architecture for database integration",
    ],
    techStack: ["React", "TypeScript", "Next.js API", "Tailwind CSS"],
    status: "Editable Blueprint",
    accentTone: "gold",
  },
  {
    id: "mobile-field-companion-blueprint",
    title: "Cross-Platform Mobile Service Companion",
    category: "Mobile Applications",
    shortDescription:
      "A touch-first mobile application blueprint crafted for Android and iOS users needing fast status updates on the go.",
    overview:
      "Focused on thumb-friendly navigation, clear typographic hierarchy, and resilient state synchronization across mobile networks.",
    requirement:
      "Provide an intuitive mobile interface that stays fast and legible in everyday field and office environments.",
    solution:
      "Designed with gesture-driven transitions, high-contrast surfaces, and clean REST API synchronization patterns.",
    features: [
      "Touch-first Android & iOS layout patterns",
      "Streamlined onboarding & quick-action cards",
      "Offline-conscious state handling",
    ],
    techStack: ["Mobile UI/UX", "Cross-Platform", "REST APIs", "Design Tokens"],
    status: "Editable Blueprint",
    accentTone: "mocha",
  },
  {
    id: "intelligent-triage-agent-blueprint",
    title: "Autonomous Inquiry & Workflow Agent",
    category: "AI & Automation",
    shortDescription:
      "An AI agent and workflow automation blueprint for classifying requests, summarizing documents, and preparing structured follow-ups.",
    overview:
      "Demonstrates practical, human-in-the-loop AI automation that reduces repetitive manual triage while keeping teams in control.",
    requirement:
      "Automate repetitive intake classification and structured data extraction without introducing unpredictable black-box behavior.",
    solution:
      "Built around structured JSON outputs, tool-calling orchestration, and explicit human review checkpoints.",
    features: [
      "Structured requirement extraction & tagging",
      "Human-in-the-loop approval checkpoints",
      "Modular webhook & notification integration",
    ],
    techStack: ["TypeScript", "AI Agents", "Structured Output", "Automation"],
    status: "Studio Concept",
    accentTone: "amber",
  },
  {
    id: "modular-3d-enclosure-exploration",
    title: "3D-Printed Modular Enclosure Exploration",
    category: "Creative Technology",
    shortDescription:
      "Exploring rapid physical prototyping and 3D-printed product concepts that bridge digital ideas with tangible objects.",
    overview:
      "An exploratory creative-technology study combining CAD iteration, 3D printing tolerances, and functional industrial aesthetics.",
    requirement:
      "Test modular snap-fit tolerances and clean surface finishes for compact desk-scale prototype enclosures.",
    solution:
      "Iterative CAD modeling paired with rapid 3D printing tests to refine ergonomics, ventilation, and assembly.",
    features: [
      "Snap-fit modular geometry for rapid iteration",
      "Material & surface finish experimentation",
      "Digital-to-physical prototyping workflow",
    ],
    techStack: ["CAD Modelling", "3D Printing", "Prototyping", "Product Design"],
    status: "Studio Concept",
    accentTone: "gold",
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = (
  [
    "All Projects",
    "Websites",
    "Web Applications",
    "Mobile Applications",
    "AI & Automation",
    "Creative Technology",
  ] as PortfolioCategory[]
).filter(
  (cat) =>
    cat === "All Projects" ||
    PORTFOLIO_ITEMS.some((item) => item.category === cat)
);
