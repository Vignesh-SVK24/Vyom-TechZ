"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { RevealBlock, WordReveal } from "@/components/motion/TextReveal";
import {
  LiquidGlassCarousel,
  type LiquidGlassSlide,
} from "@/components/projects/LiquidGlassCarousel";

const HOME_PROJECT_SLIDES: LiquidGlassSlide[] = PROJECTS.map((project) => ({
  id: project.id,
  title: project.title,
  category: project.category,
  shortDescription: project.shortDescription,
  techStack: project.techStack,
  statusLabel: `${project.status} • ${project.yearLabel}`,
  accentTone: project.accentTone,
  liveUrl: project.liveUrl,
  githubUrl: project.githubUrl,
}));

export function ProjectSwipeDesk() {
  return (
    <section
      aria-labelledby="featured-projects-heading"
      className="section-projects relative overflow-hidden border-t border-[var(--sec-border)] px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <RevealBlock>
              <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#F4D9A0]">
                FEATURED PROJECTS
              </span>
            </RevealBlock>
            <div id="featured-projects-heading">
              <WordReveal
                text="Architecture & Studio Blueprints."
                as="h2"
                className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#F8F3EA] sm:text-4xl"
              />
            </div>
            <div className="h-px w-20 bg-[#C8792C]" />
            <RevealBlock delay={0.1}>
              <p className="text-sm text-[#E8DCCB]/85 sm:text-base">
                Explore our studio project concepts through an interactive
                liquid glass showcase.
              </p>
            </RevealBlock>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F4D9A0] hover:underline"
          >
            View All Projects
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <LiquidGlassCarousel
          items={HOME_PROJECT_SLIDES}
          variant="compact"
          radialMode="inverted"
          viewAllHref="/projects"
          viewAllLabel="View All Projects"
        />
      </div>
    </section>
  );
}
