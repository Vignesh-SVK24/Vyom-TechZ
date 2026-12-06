"use client";

import React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDownRight, ArrowRight, Cpu, Globe, Box } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { GlowButton } from "@/components/ui/GlowButton";
import { MOTION_EASE, maskRiseVariants } from "@/lib/motion";

export function HeroSection() {
  const { scrollY } = useScroll();
  const cardParallaxY = useTransform(scrollY, [0, 500], [0, -48]);
  const orbParallaxY = useTransform(scrollY, [0, 500], [0, 65]);

  return (
    <section
      aria-label="Hero"
      className="section-hero relative overflow-hidden px-4 pb-20 pt-28 sm:px-6 sm:pb-28 sm:pt-36 lg:px-8"
    >
      {/* Single Subtle Warm Ambient Light (no competing blobs) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(200,121,44,0.22)_0%,transparent_70%)] blur-3xl"
      />

      {/* Subtle Floating 3D Geometric Ring */}
      <motion.div
        style={{ y: orbParallaxY }}
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-20 hidden h-64 w-64 rounded-full border border-[#F4D9A0]/15 lg:block"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
          className="h-full w-full rounded-full border-t border-[#C8792C]/40"
        />
      </motion.div>

      <div className="relative mx-auto max-w-7xl">
        {/* Top Editorial Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: MOTION_EASE }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4"
        >
          <span className="inline-flex items-center gap-2 rounded-sm bg-[#F8F3EA] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#241A14]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8792C]" />
            COIMBATORE • TAMIL NADU • INDIA
          </span>

          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#E8DCCB]/75">
            IT &amp; SOFTWARE STUDIO
          </span>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left: Monumental Display Typography */}
          <div className="lg:col-span-7">
            {/* Expressive Script Tagline Accent */}
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: MOTION_EASE }}
              className="font-[family-name:var(--font-script)] text-3xl font-bold text-[#F4D9A0] sm:text-4xl md:text-5xl"
            >
              {SITE_CONFIG.tagline}
            </motion.p>

            {/* Oversized Mask-Rise Company Heading */}
            <h1 className="mt-2 font-[family-name:var(--font-display)] font-extrabold tracking-tight leading-[0.92]">
              <span className="block overflow-hidden">
                <motion.span
                  variants={maskRiseVariants}
                  initial="hidden"
                  animate="visible"
                  custom={0.18}
                  className="inline-block text-[clamp(3.6rem,11vw,7.8rem)]"
                >
                  <span className="text-outline-display">V</span>
                  <span className="text-[#F8F3EA]">YOM</span>
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  variants={maskRiseVariants}
                  initial="hidden"
                  animate="visible"
                  custom={0.3}
                  className="inline-block text-[clamp(2rem,5.8vw,4.3rem)] tracking-[0.08em] text-[#E8DCCB]"
                >
                  TECHNOLOGIEZ
                </motion.span>
              </span>
            </h1>

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.44, ease: MOTION_EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#E8DCCB] sm:text-lg"
            >
              {SITE_CONFIG.heroSupportingText}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.56, ease: MOTION_EASE }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <GlowButton href="/services" variant="primary">
                Explore Our Services
                <ArrowRight className="h-4 w-4" />
              </GlowButton>
              <GlowButton
                href="/contact"
                variant="secondary"
                className="!border-[#F4D9A0]/40 !bg-[#241A14]/70 !text-[#F8F3EA] hover:!border-[#F4D9A0]"
              >
                Let&apos;s Build Something
                <ArrowDownRight className="h-4 w-4" />
              </GlowButton>
            </motion.div>

            {/* Editorial Tag Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.7, ease: MOTION_EASE }}
              className="mt-10 flex flex-wrap items-center gap-2.5"
            >
              {["Web & Mobile", "AI Agents", "Custom Software", "3D Innovation"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-sm border border-[var(--border-glass)] bg-[var(--bg-elevated)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]"
                  >
                    {tag}
                  </span>
                )
              )}
            </motion.div>
          </div>

          {/* Right: Tilted Layered Spatial Cards (Reference-Inspired Composition) */}
          <motion.div
            style={{ y: cardParallaxY }}
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <div className="relative h-[380px] sm:h-[430px]">
              {/* Back Tilted Card */}
              <motion.div
                initial={{ opacity: 0, rotate: 6, y: 30 }}
                animate={{ opacity: 1, rotate: 5, y: 0 }}
                transition={{ duration: 0.85, delay: 0.35, ease: MOTION_EASE }}
                whileHover={{ rotate: 2, y: -6 }}
                className="glass-panel-strong absolute right-2 top-4 w-[72%] rounded-2xl border-2 border-[#F4D9A0]/35 p-5 shadow-2xl"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#C8792C]/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#C8792C] dark:text-[#F4D9A0]">
                    DIGITAL + PHYSICAL
                  </span>
                  <Box className="h-4 w-4 text-[var(--accent-gold)]" />
                </div>
                <div className="mt-6 h-24 rounded-xl bg-gradient-to-br from-[#5B4632]/40 via-[#C8792C]/20 to-transparent p-4 flex items-end">
                  <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--text-primary)]">
                    Product Innovation &amp; 3D Printing
                  </span>
                </div>
              </motion.div>

              {/* Middle Tilted Card */}
              <motion.div
                initial={{ opacity: 0, rotate: -6, y: 40 }}
                animate={{ opacity: 1, rotate: -4, y: 0 }}
                transition={{ duration: 0.85, delay: 0.48, ease: MOTION_EASE }}
                whileHover={{ rotate: -1, y: -6 }}
                className="glass-panel-strong absolute left-2 top-28 w-[74%] rounded-2xl border-2 border-white/25 p-5 shadow-2xl"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#F4D9A0]/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--text-primary)]">
                    INTELLIGENT SYSTEMS
                  </span>
                  <Cpu className="h-4 w-4 text-[#C8792C]" />
                </div>
                <h2 className="mt-5 font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text-primary)]">
                  AI Solutions &amp; Autonomous Agents
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  Streamlining workflows and turning complex processes into
                  smart, reliable automation.
                </p>
              </motion.div>

              {/* Front Anchor Card */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.62, ease: MOTION_EASE }}
                whileHover={{ y: -6 }}
                className="glass-panel-strong absolute bottom-2 right-4 w-[76%] rounded-2xl border border-[#F4D9A0]/40 p-5 shadow-[0_28px_60px_rgba(0,0,0,0.35)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-[#C8792C]" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                      FULL-STACK CRAFT
                    </span>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                </div>
                <p className="mt-3 font-[family-name:var(--font-display)] text-base font-bold text-[var(--text-primary)]">
                  Websites, Web Apps &amp; Mobile Platforms
                </p>
                <p className="mt-1.5 text-xs text-[var(--text-muted)]">
                  Practical, user-friendly software built around real client
                  needs.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
