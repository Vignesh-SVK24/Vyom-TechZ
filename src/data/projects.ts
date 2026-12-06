export type ProjectCategory =
  | "All"
  | "Web Platforms"
  | "Mobile"
  | "AI & Agents"
  | "3D & Product";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  shortDescription: string;
  fullDescription: string;
  techStack: string[];
  status: "Studio Concept" | "Editable Template";
  yearLabel: string;
  liveUrl?: string;
  githubUrl?: string;
  accentTone: "amber" | "gold" | "mocha";
  highlights: string[];
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Web Platforms",
  "Mobile",
  "AI & Agents",
  "3D & Product",
];

/**
 * Reusable project showcase data structure.
 * Note: VYOM TECHNOLOGIEZ has not supplied live client project URLs yet.
 * These entries serve as structured, clearly labeled studio concept blueprints
 * ready to be replaced with live deployments and GitHub repositories.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "vyom-spatial-web-blueprint",
    title: "Spatial Corporate Web Architecture",
    category: "Web Platforms",
    shortDescription:
      "A modular Next.js & motion-driven web platform blueprint combining glassmorphism with dual-theme accessibility.",
    fullDescription:
      "Designed as a reference web architecture for modern technology brands, featuring zero-flash theme switching, layered spatial cards, and fluid scroll choreography.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    status: "Studio Concept",
    yearLabel: "Blueprint 01",
    accentTone: "amber",
    highlights: [
      "Dual-theme Espresso & Warm Cream design tokens",
      "Swipe-ready interactive showcase deck",
      "Semantic, SEO-structured App Router pages",
    ],
  },
  {
    id: "autonomous-workflow-agent",
    title: "Intelligent Task & Triage Agent",
    category: "AI & Agents",
    shortDescription:
      "An AI agent architecture concept for automating inquiry routing, document summarization, and structured follow-ups.",
    fullDescription:
      "A human-in-the-loop automation blueprint built to classify incoming requests, extract key requirements, and prepare structured action summaries.",
    techStack: ["TypeScript", "AI Workflows", "Structured Output", "APIs"],
    status: "Studio Concept",
    yearLabel: "Blueprint 02",
    accentTone: "gold",
    highlights: [
      "Human-in-the-loop approval checkpoints",
      "Structured JSON extraction for reliable downstream use",
      "Modular tool-calling pipeline design",
    ],
  },
  {
    id: "cross-platform-field-companion",
    title: "Mobile Service Companion UI",
    category: "Mobile",
    shortDescription:
      "A clean, touch-first mobile application concept built for rapid task updates and client-facing status tracking.",
    fullDescription:
      "Focused on thumb-friendly navigation, crisp typography, and offline-resilient state handling for Android and iOS users on the move.",
    techStack: ["Mobile UI", "Cross-Platform", "REST Sync", "Design System"],
    status: "Editable Template",
    yearLabel: "Blueprint 03",
    accentTone: "mocha",
    highlights: [
      "Gesture-first card transitions",
      "High-contrast readability in bright environments",
      "Streamlined onboarding and status views",
    ],
  },
  {
    id: "modular-3d-enclosure-lab",
    title: "3D-Printed Modular Desk Enclosure",
    category: "3D & Product",
    shortDescription:
      "Exploring rapid physical prototyping and 3D-printed product enclosures that pair tactile craft with digital utility.",
    fullDescription:
      "An exploration into physical product innovation—combining CAD iteration, 3D printing tolerances, and clean industrial aesthetics for functional desk hardware.",
    techStack: ["CAD Prototyping", "3D Printing", "Product Design", "Iteration"],
    status: "Studio Concept",
    yearLabel: "Blueprint 04",
    accentTone: "amber",
    highlights: [
      "Snap-fit modular geometry for rapid iteration",
      "Material & surface finish experimentation",
      "Bridging digital concepts with tangible prototypes",
    ],
  },
];
