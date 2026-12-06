export interface JobListing {
  id: string;
  title: string;
  department: string;
  arrangement: "On-site" | "Hybrid" | "Remote";
  type: "Full-time" | "Part-time" | "Internship";
  skills: string[];
  description: string;
}

/**
 * Structured job listings data.
 * Keep empty until official openings are confirmed by VYOM TECHNOLOGIEZ.
 */
export const JOB_LISTINGS: JobListing[] = [];

export const WHY_JOIN_ITEMS = [
  {
    id: "innovation-exploration",
    title: "Innovation & Exploration",
    description:
      "Work across web platforms, mobile apps, AI automation, and emerging creative technologies.",
  },
  {
    id: "continuous-learning",
    title: "Continuous Learning",
    description:
      "Grow your craft in an environment that encourages curiosity, experimentation, and modern engineering.",
  },
  {
    id: "creative-collaboration",
    title: "Creative Collaboration",
    description:
      "Collaborate closely across design and engineering to turn raw ideas into thoughtful products.",
  },
  {
    id: "real-world-experience",
    title: "Real-World Project Experience",
    description:
      "Contribute directly to meaningful digital solutions built for real client needs and practical impact.",
  },
] as const;

export const CAREER_POSITIONS = [
  "Full-Stack Web Development",
  "Frontend & Motion Engineering",
  "Mobile App Development",
  "AI Solutions & Agent Automation",
  "UI/UX Design",
  "3D Modelling & Prototyping",
  "General Interest",
] as const;

export const EXPERIENCE_LEVELS = [
  "Student / Intern",
  "Entry Level (0–1 years)",
  "Intermediate (1–3 years)",
  "Experienced (3+ years)",
] as const;
