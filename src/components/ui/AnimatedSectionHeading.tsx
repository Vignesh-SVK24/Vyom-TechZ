"use client";

import React from "react";
import { RevealBlock, WordReveal } from "@/components/motion/TextReveal";

interface AnimatedSectionHeadingProps {
  label: string;
  heading: string;
  description?: string;
  headingId?: string;
  align?: "left" | "center";
  className?: string;
}

export function AnimatedSectionHeading({
  label,
  heading,
  description,
  headingId,
  align = "left",
  className = "",
}: AnimatedSectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`space-y-3 ${
        isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"
      } ${className}`}
    >
      <RevealBlock>
        <span className="inline-block text-xs font-bold uppercase tracking-[0.26em] text-[var(--sec-accent)]">
          {label}
        </span>
      </RevealBlock>

      <div id={headingId}>
        <WordReveal
          text={heading}
          as="h2"
          className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--sec-text)] sm:text-4xl lg:text-[2.75rem]"
        />
      </div>

      {description && (
        <RevealBlock delay={0.12}>
          <p className="text-sm leading-relaxed text-[var(--sec-text-muted)] sm:text-base">
            {description}
          </p>
        </RevealBlock>
      )}
    </div>
  );
}
