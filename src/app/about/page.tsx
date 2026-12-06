import type { Metadata } from "next";
import { AboutContent } from "@/components/pages/AboutContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about VYOM TECHNOLOGIEZ in Coimbatore, Tamil Nadu — our mission, vision, approach, and commitment to web, mobile, AI, and product innovation.",
};

export default function AboutPage() {
  return <AboutContent />;
}
