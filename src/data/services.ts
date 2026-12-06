export type ServiceIconName =
  | "globe"
  | "monitor"
  | "smartphone"
  | "brain"
  | "bot"
  | "code"
  | "box";

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  capabilities: string[];
  idealFor: string;
  icon: ServiceIconName;
  accentLabel: string;
  relatedProjectCategory: "Web Platforms" | "Mobile" | "AI & Agents" | "3D & Product";
}

export const SERVICES: ServiceItem[] = [
  {
    id: "website-development",
    slug: "website-development",
    number: "01",
    title: "Website Design & Development",
    shortTitle: "Website Development",
    summary:
      "Beautiful, responsive websites designed to strengthen your digital presence.",
    description:
      "Beautiful, responsive websites designed to strengthen your digital presence with clean architecture, refined UI/UX, and fast performance across every device.",
    capabilities: [
      "Business websites.",
      "Portfolio websites.",
      "Landing pages.",
      "UI/UX design.",
      "Responsive development.",
    ],
    idealFor:
      "Startups, growing businesses, studios, and organizations establishing a distinctive digital presence.",
    icon: "globe",
    accentLabel: "WEB PRESENCE",
    relatedProjectCategory: "Web Platforms",
  },
  {
    id: "web-application-development",
    slug: "web-application-development",
    number: "02",
    title: "Web Application Development",
    shortTitle: "Web Applications",
    summary:
      "Powerful web applications designed around your business requirements.",
    description:
      "Powerful web applications designed around your business requirements, combining intuitive dashboards, structured data systems, and reliable modern engineering.",
    capabilities: [
      "Custom web platforms.",
      "Interactive dashboards.",
      "Business applications.",
      "Database-driven systems.",
      "Web-based solutions.",
    ],
    idealFor:
      "Teams needing tailored browser-based tools, customer portals, or scalable digital platforms.",
    icon: "monitor",
    accentLabel: "WEB PLATFORMS",
    relatedProjectCategory: "Web Platforms",
  },
  {
    id: "mobile-application-development",
    slug: "mobile-application-development",
    number: "03",
    title: "Mobile Application Development",
    shortTitle: "Mobile Apps",
    summary: "Modern mobile experiences built for Android and iOS.",
    description:
      "Modern mobile experiences built for Android and iOS with touch-first interfaces, smooth navigation, and dependable backend integration.",
    capabilities: [
      "Android applications.",
      "iOS applications.",
      "Cross-platform applications.",
      "Mobile UI/UX.",
      "Application integration.",
    ],
    idealFor:
      "Businesses and founders launching mobile-first products or companion apps.",
    icon: "smartphone",
    accentLabel: "ANDROID & IOS",
    relatedProjectCategory: "Mobile",
  },
  {
    id: "ai-solutions",
    slug: "ai-solutions",
    number: "04",
    title: "Artificial Intelligence Solutions",
    shortTitle: "AI Solutions",
    summary:
      "Bringing intelligence into applications through practical AI-powered solutions.",
    description:
      "Bringing intelligence into applications through practical AI-powered solutions that enhance search, data understanding, and everyday user workflows.",
    capabilities: [
      "AI-powered applications.",
      "Intelligent systems.",
      "AI integrations.",
      "Data-driven solutions.",
      "AI-assisted workflows.",
    ],
    idealFor:
      "Organizations ready to embed practical intelligence into their products and operations.",
    icon: "brain",
    accentLabel: "APPLIED AI",
    relatedProjectCategory: "AI & Agents",
  },
  {
    id: "ai-agent-automation",
    slug: "ai-agent-automation",
    number: "05",
    title: "AI Agent Development & Automation",
    shortTitle: "AI Agents & Automation",
    summary:
      "Creating intelligent agents and automated workflows that simplify everyday tasks.",
    description:
      "Creating intelligent agents and automated workflows that simplify everyday tasks, connect tools, and reduce repetitive manual effort.",
    capabilities: [
      "AI agents.",
      "Workflow automation.",
      "Intelligent assistants.",
      "Task automation.",
      "Business process automation.",
    ],
    idealFor:
      "Teams looking to automate repetitive operational workflows with reliable AI assistance.",
    icon: "bot",
    accentLabel: "INTELLIGENT AGENTS",
    relatedProjectCategory: "AI & Agents",
  },
  {
    id: "custom-software",
    slug: "custom-software",
    number: "06",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    summary:
      "Purpose-built software solutions tailored to specific business needs.",
    description:
      "Purpose-built software solutions tailored to specific business needs—from internal operational tools to system integrations and process digitization.",
    capabilities: [
      "Custom applications.",
      "Software integrations.",
      "Business tools.",
      "Process digitization.",
      "Tailored software solutions.",
    ],
    idealFor:
      "Businesses with unique operational requirements needing focused, maintainable software.",
    icon: "code",
    accentLabel: "TAILORED SYSTEMS",
    relatedProjectCategory: "Web Platforms",
  },
  {
    id: "product-innovation-3d",
    slug: "product-innovation-3d",
    number: "07",
    title: "Product Innovation & 3D Printing",
    shortTitle: "3D Printing & Innovation",
    summary:
      "Exploring creative ideas through product concepts, prototypes, and physical innovation.",
    description:
      "Exploring creative ideas through product concepts, prototypes, and physical innovation—bridging digital design with tangible 3D modeling and prototyping.",
    capabilities: [
      "Product concepts.",
      "3D modelling.",
      "Prototyping.",
      "3D printing exploration.",
      "Creative technology.",
    ],
    idealFor:
      "Creators, innovators, and teams exploring concepts across digital and physical prototypes.",
    icon: "box",
    accentLabel: "EXPLORATORY LAB",
    relatedProjectCategory: "3D & Product",
  },
];
