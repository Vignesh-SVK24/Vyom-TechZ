export interface NavItem {
  label: string;
  href: string;
}

export interface Principle {
  id: string;
  title: string;
  description: string;
  icon: "sparkles" | "users" | "cpu" | "shield" | "palette" | "trending";
}

export const SITE_CONFIG = {
  name: "VYOM TECHNOLOGIEZ",
  shortName: "VYOM",
  tagline: "Imagine Beyond Limits.",
  philosophy:
    "At VYOM TECHNOLOGIEZ, we don't just build solutions — we turn possibilities into reality.",
  industry: "Information Technology (IT) & Software Development",
  location: "Coimbatore, Tamil Nadu, India",
  heroSupportingText:
    "Transforming ideas into intelligent digital experiences through innovative technology, creative development, and AI-powered solutions.",
  aboutSummary:
    "VYOM TECHNOLOGIEZ is a technology-driven startup focused on creating innovative digital solutions that help individuals, businesses, and organizations bring their ideas to life. We specialize in website development, web applications, mobile app development, AI-powered solutions, intelligent agents, and customized digital services.",
  aboutVisionSummary:
    "We believe technology should make things simpler, smarter, and more accessible. Our vision goes beyond digital development — we also aim to explore product innovation, 3D printing, and creative technology solutions, turning ideas into both digital and physical products.",
  mission:
    "To create practical, innovative, and user-friendly technology solutions that help individuals and organizations turn ideas into meaningful results.",
  vision:
    "To become an innovative technology company exploring digital development, artificial intelligence, automation, product innovation, and creative technology.",
  /**
   * Configurable contact & social channels.
   * Update these values when official company email, phone, and social handles are finalized.
   */
  contact: {
    email: "hello@vyomtechnologiez.com",
    phone: "",
    address: "Coimbatore, Tamil Nadu, India",
    isEmailConfigured: false,
  },
  socials: [
    { label: "LinkedIn", href: "" },
    { label: "GitHub", href: "" },
    { label: "X / Twitter", href: "" },
    { label: "Instagram", href: "" },
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const PRINCIPLES: Principle[] = [
  {
    id: "innovation-first",
    title: "Innovation First",
    description:
      "We embrace modern engineering, emerging AI workflows, and fresh creative thinking to solve real problems.",
    icon: "sparkles",
  },
  {
    id: "client-focused",
    title: "Client-Focused Development",
    description:
      "Every engagement starts with understanding your goals and shaping practical, user-friendly solutions around them.",
    icon: "users",
  },
  {
    id: "intelligent-solutions",
    title: "Intelligent Solutions",
    description:
      "From smart web platforms to autonomous AI agents, we design systems that reduce friction and amplify productivity.",
    icon: "cpu",
  },
  {
    id: "reliable-technology",
    title: "Reliable Technology",
    description:
      "Clean architecture, maintainable codebases, and thoughtful testing ensure your product performs dependably.",
    icon: "shield",
  },
  {
    id: "creative-thinking",
    title: "Creative Thinking",
    description:
      "We pair technical rigor with spatial, tactile design so every digital or physical product feels distinctive.",
    icon: "palette",
  },
  {
    id: "continuous-improvement",
    title: "Continuous Improvement",
    description:
      "Technology evolves rapidly; we iterate, learn, and refine continuously to keep your solutions future-ready.",
    icon: "trending",
  },
];
