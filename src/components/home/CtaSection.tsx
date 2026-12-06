"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { GlowButton } from "@/components/ui/GlowButton";
import { RevealBlock, WordReveal } from "@/components/motion/TextReveal";

export function CtaSection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="section-contact relative border-t border-[var(--sec-border)] px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Gradient Exception 3: Horizontal Mocha Brown -> Burnt Amber */}
        <div className="cta-brand-gradient relative overflow-hidden rounded-3xl border border-[#F4D9A0]/35 px-6 py-14 text-center shadow-[0_24px_60px_rgba(36,26,20,0.28)] sm:px-12 sm:py-20">
          <div className="relative mx-auto max-w-2xl space-y-5">
            <RevealBlock>
              <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#F4D9A0]">
                IMAGINE BEYOND LIMITS
              </span>
            </RevealBlock>

            <div id="cta-heading">
              <WordReveal
                text="Have an Idea? Let's Make It Real."
                as="h2"
                className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#F8F3EA] sm:text-4xl lg:text-5xl"
              />
            </div>

            <RevealBlock delay={0.12}>
              <p className="text-base leading-relaxed text-[#E8DCCB] sm:text-lg">
                Every great innovation starts with an idea. Let&apos;s turn yours
                into something extraordinary.
              </p>
            </RevealBlock>

            <RevealBlock delay={0.2} className="pt-3">
              <GlowButton
                href="/contact"
                variant="secondary"
                className="!border-[#F4D9A0] !bg-[#F4D9A0] !text-[#241A14] hover:!bg-[#F8F3EA]"
              >
                Start a Conversation
                <ArrowRight className="h-4 w-4" />
              </GlowButton>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
