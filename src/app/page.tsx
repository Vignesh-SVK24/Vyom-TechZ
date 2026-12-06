import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutIntroSection } from "@/components/home/AboutIntroSection";
import { ServicesOverviewSection } from "@/components/home/ServicesOverviewSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { ProjectSwipeDesk } from "@/components/home/ProjectSwipeDesk";
import { OurApproachSection } from "@/components/home/OurApproachSection";
import { CtaSection } from "@/components/home/CtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutIntroSection />
      <ServicesOverviewSection />
      <WhyChooseUsSection />
      <ProjectSwipeDesk />
      <OurApproachSection />
      <CtaSection />
    </>
  );
}
