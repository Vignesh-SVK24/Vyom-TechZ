import type { Metadata } from "next";
import { ServicesContent } from "@/components/pages/ServicesContent";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore VYOM TECHNOLOGIEZ services: website development, web applications, mobile apps, AI solutions, AI agent automation, custom software, and 3D printing.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
