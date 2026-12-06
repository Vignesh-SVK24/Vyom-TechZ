import type { Metadata } from "next";
import { ProjectsContent } from "@/components/pages/ProjectsContent";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore VYOM TECHNOLOGIEZ digital portfolio and architecture blueprints across web platforms, mobile apps, AI agents, and 3D product innovation.",
};

export default function ProjectsPage() {
  return <ProjectsContent />;
}
