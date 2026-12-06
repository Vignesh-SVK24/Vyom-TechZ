"use client";

import React from "react";
import { motion } from "motion/react";
import { Compass, Layers, Sparkles } from "lucide-react";
import { RevealBlock, WordReveal } from "@/components/motion/TextReveal";
import { MOTION_EASE } from "@/lib/motion";

const APPROACH_PILLARS = [
  {
    number: "01",
    title: "Understand & Architect",
    description:
      "We begin by listening closely to your goals, mapping real user journeys, and structuring a clean, scalable technical foundation before writing a single line of code.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Design & Engineer With Precision",
    description:
      "We pair warm, intentional UI/UX with reliable full-stack engineering and practical AI workflows—ensuring every interaction feels effortless and purposeful.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Refine, Deliver & Evolve",
    description:
      "Every release is verified across desktop, tablet, and mobile for speed, accessibility, and clarity, then refined continuously as your vision expands.",
    icon: Sparkles,
  },
];

export function OurApproachSection() {
  return (
    <section
      aria-labelledby="our-approach-heading"
      className="section-approach relative border-t border-[var(--sec-border)] px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-5 space-y-5">
            <RevealBlock>
              <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#C8792C] dark:text-[#F4D9A0]">
                WHY CHOOSE US • OUR APPROACH
              </span>
            </RevealBlock>

            <div id="our-approach-heading">
              <WordReveal
                text="Technology Built With Discipline & Care."
                as="h2"
                className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--sec-text)] sm:text-4xl"
              />
            </div>

            <div className="h-px w-20 bg-[#C8792C]" />

            <RevealBlock delay={0.12}>
              <p className="text-base leading-relaxed text-[var(--sec-text-secondary)]">
                Rather than forcing templates onto unique problems, we follow a
                clear, collaborative engineering rhythm—combining thoughtful
                design with dependable execution.
              </p>
            </RevealBlock>
          </div>

          {/* Right Structured Editorial List (no generic card grid) */}
          <div className="lg:col-span-7 divide-y divide-[var(--sec-border)] border-y border-[var(--sec-border)]">
            {APPROACH_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: MOTION_EASE,
                  }}
                  className="group grid gap-4 py-7 sm:grid-cols-12 sm:items-start"
                >
                  <div className="flex items-center gap-3 sm:col-span-4">
                    <span className="font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.22em] text-[#C8792C] dark:text-[#F4D9A0]">
                      {pillar.number}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--sec-border)] bg-[var(--sec-surface)] text-[#C8792C] dark:text-[#F4D9A0]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--sec-text)]">
                      {pillar.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--sec-text-secondary)] sm:col-span-8 sm:pl-4">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
