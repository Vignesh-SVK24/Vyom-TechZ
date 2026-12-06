"use client";

import React from "react";
import { ArrowRight, Compass, Eye, Layers, Sparkles, Target } from "lucide-react";
import { PRINCIPLES, SITE_CONFIG } from "@/data/site";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { RevealBlock, WordReveal } from "@/components/motion/TextReveal";
import { ParallaxTicket } from "@/components/home/ParallaxTicket";

export function AboutContent() {
  return (
    <div className="section-about px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-24">
        {/* 1. Company Introduction */}
        <section className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <RevealBlock>
              <span className="text-xs font-bold uppercase tracking-[0.26em] text-[var(--accent-gold)]">
                ABOUT VYOM TECHNOLOGIEZ
              </span>
            </RevealBlock>
            <WordReveal
              text="Turning Possibilities Into Reality."
              as="h1"
              className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
            />
            <RevealBlock delay={0.12}>
              <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {SITE_CONFIG.aboutSummary}
              </p>
            </RevealBlock>
            <RevealBlock delay={0.18}>
              <div className="inline-flex items-center gap-3 rounded-full border border-[var(--border-glass)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                <span className="h-2 w-2 rounded-full bg-[#C8792C]" />
                {SITE_CONFIG.industry} • {SITE_CONFIG.location}
              </div>
            </RevealBlock>
          </div>
          <div className="lg:col-span-5">
            <ParallaxTicket />
          </div>
        </section>

        {/* 2. Our Story (Strictly Grounded) */}
        <section className="glass-panel rounded-3xl p-8 sm:p-12">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-[var(--accent-gold)]">
                OUR STORY
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                Built on Clarity, Craft &amp; Curiosity.
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
              <p>
                Headquartered in Coimbatore, Tamil Nadu, India,{" "}
                <strong className="text-[var(--text-primary)]">
                  VYOM TECHNOLOGIEZ
                </strong>{" "}
                was established as a technology-driven startup with a clear
                purpose: to help individuals, businesses, and organizations
                translate ambitious ideas into practical, reliable, and
                user-friendly digital solutions.
              </p>
              <p>
                We believe technology should never feel unnecessarily
                complicated. Whether we are crafting a responsive website,
                engineering a custom web or mobile application, or automating
                workflows with intelligent AI agents, our focus remains on
                creating real, measurable value for the people who use what we
                build.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Mission & 4. Vision */}
        <section className="grid gap-6 md:grid-cols-2">
          <GlassCard hoverable className="p-8 sm:p-10 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C8792C]/15 text-[#C8792C] dark:text-[#F4D9A0]">
              <Target className="h-6 w-6" />
            </div>
            <span className="block text-xs font-bold uppercase tracking-[0.24em] text-[var(--accent-gold)]">
              OUR MISSION
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)]">
              Practical &amp; Meaningful Technology
            </h2>
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              {SITE_CONFIG.mission}
            </p>
          </GlassCard>

          <GlassCard hoverable className="p-8 sm:p-10 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4D9A0]/20 text-[#C8792C] dark:text-[#F4D9A0]">
              <Eye className="h-6 w-6" />
            </div>
            <span className="block text-xs font-bold uppercase tracking-[0.24em] text-[var(--accent-gold)]">
              OUR VISION
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)]">
              Digital Intelligence &amp; Creative Innovation
            </h2>
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              {SITE_CONFIG.vision}
            </p>
          </GlassCard>
        </section>

        {/* 5. Our Approach */}
        <section className="space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.26em] text-[var(--accent-gold)]">
              OUR APPROACH
            </span>
            <WordReveal
              text="How We Turn Ideas Into Solutions."
              as="h2"
              className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--text-primary)] sm:text-4xl"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Understand & Architect",
                desc: "We listen closely to each client's needs, map out the user journey, and design a clean, maintainable technical foundation.",
                icon: Compass,
              },
              {
                step: "02",
                title: "Design & Engineer",
                desc: "We combine refined UI/UX, responsive engineering, and AI capabilities to build fast, reliable, and intuitive software.",
                icon: Layers,
              },
              {
                step: "03",
                title: "Refine & Evolve",
                desc: "We test thoroughly across devices, ensure accessibility and performance, and support continuous improvement as your needs grow.",
                icon: Sparkles,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <GlassCard key={item.step} hoverable className="p-7 space-y-4">
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-[#C8792C] dark:text-[#F4D9A0]" />
                    <span className="text-xs font-bold tracking-[0.22em] text-[var(--text-muted)]">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.desc}
                  </p>
                </GlassCard>
              );
            })}
          </div>
        </section>

        {/* 6. Our Values */}
        <section className="space-y-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.26em] text-[var(--accent-gold)]">
              OUR VALUES
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              Principles That Guide Every Build.
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map((principle) => (
              <GlassCard key={principle.id} className="p-6 space-y-2">
                <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[var(--text-primary)]">
                  {principle.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  {principle.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* 7. Our Future Direction */}
        <section className="glass-panel-strong rounded-3xl border border-[#F4D9A0]/30 p-8 sm:p-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.26em] text-[var(--accent-gold)]">
                FUTURE DIRECTION
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                Beyond Screens: Digital &amp; Physical Product Innovation.
              </h2>
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                {SITE_CONFIG.aboutVisionSummary}
              </p>
            </div>
            <div className="shrink-0">
              <GlowButton href="/contact" variant="primary">
                Collaborate With Us
                <ArrowRight className="h-4 w-4" />
              </GlowButton>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
