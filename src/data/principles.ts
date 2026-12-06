export interface PrincipleItem {
  id: string;
  number: string;
  title: string;
  headline: string;
  description: string;
  visualType: "spark" | "nodes" | "structure" | "shield" | "orbit";
}

export const CASCADE_PRINCIPLES: PrincipleItem[] = [
  {
    id: "innovation-first",
    number: "01",
    title: "Innovation First",
    headline: "Think Beyond the Ordinary.",
    description:
      "We explore emerging technologies and creative approaches to transform possibilities into practical solutions.",
    visualType: "spark",
  },
  {
    id: "client-centric-thinking",
    number: "02",
    title: "Client-Centric Thinking",
    headline: "Your Vision Shapes Our Work.",
    description:
      "We begin by understanding each client's needs, goals, and challenges before developing the right solution.",
    visualType: "nodes",
  },
  {
    id: "simplicity-with-purpose",
    number: "03",
    title: "Simplicity With Purpose",
    headline: "Make Complex Things Simple.",
    description:
      "We believe technology should be intuitive, accessible, and easy to use.",
    visualType: "structure",
  },
  {
    id: "quality-and-reliability",
    number: "04",
    title: "Quality & Reliability",
    headline: "Build With Purpose. Deliver With Care.",
    description:
      "We focus on creating thoughtful, dependable, and maintainable digital solutions.",
    visualType: "shield",
  },
  {
    id: "continuous-exploration",
    number: "05",
    title: "Continuous Exploration",
    headline: "Always Learning. Always Evolving.",
    description:
      "We continuously explore new ideas, technologies, and possibilities to expand what we can create.",
    visualType: "orbit",
  },
];
