"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { GlowButton } from "@/components/ui/GlowButton";
import { RevealBlock, WordReveal } from "@/components/motion/TextReveal";
import { ParallaxTicket } from "@/components/home/ParallaxTicket";

export function AboutIntroSection() {
  return (
    <section
      aria-labelledby="about-intro-heading"
      className="section-about relative border-t border-[var(--sec-border)] px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        {/* Left: Copy */}
        <div className="lg:col-span-7 space-y-6">
          <RevealBlock>
            <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#C8792C] dark:text-[#F4D9A0]">
              WHO WE ARE
            </span>
          </RevealBlock>

          <WordReveal
            text="Ideas Into Innovation."
            as="h2"
            className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--sec-text)] sm:text-4xl lg:text-5xl"
          />

          <div className="h-px w-20 bg-[#C8792C]/60" />

          <RevealBlock delay={0.1}>
            <p className="text-base leading-relaxed text-[var(--sec-text-secondary)] sm:text-lg">
              {SITE_CONFIG.aboutSummary}
            </p>
          </RevealBlock>

          <RevealBlock delay={0.18}>
            <p className="text-base leading-relaxed text-[var(--sec-text-muted)]">
              {SITE_CONFIG.aboutVisionSummary}
            </p>
          </RevealBlock>

          <RevealBlock delay={0.24}>
            <GlowButton href="/about" variant="secondary">
              Discover Our Story
              <ArrowRight className="h-4 w-4" />
            </GlowButton>
          </RevealBlock>
        </div>

        {/* Right: Interactive Parallax Ticket */}
        <div className="lg:col-span-5">
          <ParallaxTicket />
        </div>
      </div>
    </section>
  );
}
