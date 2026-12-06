import type { Metadata } from "next";
import { CareersContent } from "@/components/pages/CareersContent";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore careers at VYOM TECHNOLOGIEZ in Coimbatore, Tamil Nadu. Express interest and share your skills in web, mobile, AI, and product innovation.",
};

export default function CareersPage() {
  return <CareersContent />;
}
