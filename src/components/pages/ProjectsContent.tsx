"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Code2,
  ExternalLink,
  Layers,
  X,
} from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from "@/data/portfolio";
import { GlowButton } from "@/components/ui/GlowButton";
import { SkeletonShimmer } from "@/components/ui/SkeletonShimmer";
import {
  LiquidGlassCarousel,
  type LiquidGlassSlide,
} from "@/components/projects/LiquidGlassCarousel";
import { MOTION_EASE, SPRING_TACTILE, maskRiseVariants } from "@/lib/motion";

const PREVIEW_STYLES: Record<PortfolioItem["accentTone"], string> = {
  amber: "from-[#5B4632] via-[#3A2A1F] to-[#241A14]",
  gold: "from-[#8C5C30] via-[#5B4632] to-[#241A14]",
  mocha: "from-[#3A2A1F] via-[#2D2119] to-[#241A14]",
};

export function ProjectsContent() {
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>("All Projects");
  const [activeModal, setActiveModal] = useState<PortfolioItem | null>(null);
  const [isFiltering, setIsFiltering] = useState(false);

  const filteredProjects =
    selectedCategory === "All Projects"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((p) => p.category === selectedCategory);

  const carouselSlides: LiquidGlassSlide[] = filteredProjects.map((p) => ({
    id: p.id,
    title: p.title,
    category: p.category,
    shortDescription: p.shortDescription,
    techStack: p.techStack,
    statusLabel: p.status,
    accentTone: p.accentTone,
    liveUrl: p.liveUrl,
    githubUrl: p.githubUrl,
  }));

  const handleCategoryChange = (cat: PortfolioCategory) => {
    if (cat === selectedCategory) return;
    setIsFiltering(true);
    setSelectedCategory(cat);
    window.setTimeout(() => setIsFiltering(false), 200);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveModal(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div>
      {/* SECTION 01 — PROJECTS HERO */}
      <section className="section-hero relative overflow-hidden px-4 pb-20 pt-28 sm:px-6 sm:pb-24 sm:pt-36 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <motion.span
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: MOTION_EASE }}
            className="inline-block text-xs font-bold uppercase tracking-[0.26em] text-[#F4D9A0]"
          >
            OUR WORK
          </motion.span>

          <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-[#F8F3EA] sm:text-5xl lg:text-6xl leading-[1.04]">
            <span className="block overflow-hidden">
              <motion.span
                variants={maskRiseVariants}
                initial="hidden"
                animate="visible"
                custom={0.1}
                className="inline-block"
              >
                Ideas. Innovation.{" "}
                <span className="text-[#F4D9A0]">Execution.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: MOTION_EASE }}
            className="max-w-2xl text-base leading-relaxed text-[#E8DCCB] sm:text-lg"
          >
            Explore the digital experiences, applications, and creative
            solutions we&apos;ve developed.
          </motion.p>
        </div>
      </section>

      {/* SECTION 02 — CATEGORY NAVIGATION */}
      <section className="section-about border-t border-[var(--sec-border)] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Category Filter Tabs (Horizontal Scroll on Mobile) */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                    active
                      ? "text-white"
                      : "border border-[var(--sec-border)] bg-[var(--sec-surface)]/65 text-[var(--sec-text-secondary)] hover:text-[var(--sec-text)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolio-category-pill"
                      transition={SPRING_TACTILE}
                      className="absolute inset-0 -z-10 rounded-full bg-[#C8792C] shadow-[0_6px_18px_rgba(200,121,44,0.35)]"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03 — LIQUID GLASS PORTFOLIO CAROUSEL */}
      <section className="section-projects border-t border-[var(--sec-border)] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#F4D9A0]">
                LIQUID GLASS SHOWCASE
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[#F8F3EA] sm:text-3xl">
                {selectedCategory}
              </h2>
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8DCCB]/75">
              {filteredProjects.length}{" "}
              {filteredProjects.length === 1 ? "Project" : "Projects"}
            </span>
          </div>

          {isFiltering ? (
            <SkeletonShimmer className="h-[440px] w-full rounded-3xl" />
          ) : (
            <LiquidGlassCarousel
              key={selectedCategory}
              items={carouselSlides}
              variant="expanded"
              onInspect={(slide) => {
                const match = PORTFOLIO_ITEMS.find((p) => p.id === slide.id);
                if (match) setActiveModal(match);
              }}
            />
          )}
        </div>
      </section>

      {/* SECTION 04 — PROJECT GALLERY */}
      <section className="section-principles border-t border-[var(--sec-border)] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.26em] text-[var(--sec-accent)]">
                PROJECT GALLERY
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--sec-text)]">
                {selectedCategory}
              </h2>
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--sec-text-muted)]">
              {filteredProjects.length}{" "}
              {filteredProjects.length === 1 ? "Item" : "Items"}
            </span>
          </div>

          {isFiltering ? (
            <div className="grid gap-6 md:grid-cols-2">
              <SkeletonShimmer className="h-80 w-full rounded-3xl" />
              <SkeletonShimmer className="h-80 w-full rounded-3xl" />
            </div>
          ) : (
            <motion.div layout className="grid gap-6 md:grid-cols-12">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => {
                  const spanClass =
                    filteredProjects.length > 2 && idx === 0
                      ? "md:col-span-7"
                      : filteredProjects.length > 2 && idx === 1
                      ? "md:col-span-5"
                      : "md:col-span-6";

                  return (
                    <motion.article
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{
                        duration: 0.4,
                        delay: idx * 0.05,
                        ease: MOTION_EASE,
                      }}
                      className={`${spanClass} group flex flex-col justify-between rounded-3xl border border-[var(--sec-border)] bg-[var(--sec-surface)] p-6 sm:p-7 shadow-[0_14px_40px_rgba(36,26,20,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C8792C]/60`}
                    >
                      <div>
                        {/* Thumbnail with hover zoom */}
                        <div className="overflow-hidden rounded-2xl border border-[#F4D9A0]/20">
                          <div
                            className={`flex h-44 items-end justify-between bg-gradient-to-br ${
                              PREVIEW_STYLES[project.accentTone]
                            } p-5 transition-transform duration-500 group-hover:scale-[1.04]`}
                          >
                            <span className="rounded-full bg-[#241A14]/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F4D9A0]">
                              {project.category}
                            </span>
                            <span className="text-[11px] font-medium text-[#E8DCCB]/80">
                              {project.status}
                            </span>
                          </div>
                        </div>

                        <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--sec-text)]">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--sec-text-secondary)]">
                          {project.shortDescription}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-[var(--sec-border)] bg-[var(--sec-bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--sec-text-secondary)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-[var(--sec-border)] pt-4">
                        <button
                          type="button"
                          onClick={() => setActiveModal(project)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#C8792C] hover:underline dark:text-[#F4D9A0] cursor-pointer"
                        >
                          View Details
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>

                        <div className="flex items-center gap-3">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs text-[var(--sec-text-secondary)] hover:text-[var(--sec-text)]"
                            >
                              Live <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs text-[var(--sec-text-secondary)] hover:text-[var(--sec-text)]"
                            >
                              GitHub <Code2 className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* SECTION 06 — PROJECT CTA */}
      <section className="section-contact border-t border-[var(--sec-border)] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="cta-brand-gradient rounded-3xl border border-[#F4D9A0]/35 px-6 py-14 text-center shadow-[0_24px_60px_rgba(36,26,20,0.25)] sm:px-12 sm:py-16">
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#F4D9A0]">
              COLLABORATE WITH US
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold text-[#F8F3EA] sm:text-4xl">
              Have an Idea Worth Building?
            </h2>
            <div className="mt-7">
              <GlowButton
                href="/contact"
                variant="secondary"
                className="!border-[#F4D9A0] !bg-[#F4D9A0] !text-[#241A14] hover:!bg-[#F8F3EA]"
              >
                Let&apos;s Discuss Your Project
                <ArrowRight className="h-4 w-4" />
              </GlowButton>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — PROJECT DETAIL EXPERIENCE (Modal Overlay) */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="portfolio-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.3, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-strong relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#F4D9A0]/35 p-6 sm:p-9"
            >
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-glass)] bg-[var(--bg-elevated)] text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                {activeModal.category} • {activeModal.status}
              </span>
              <h2
                id="portfolio-modal-title"
                className="mt-2 pr-10 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
              >
                {activeModal.title}
              </h2>

              <div
                className={`mt-5 flex h-40 items-end justify-between rounded-2xl border border-[#F4D9A0]/20 bg-gradient-to-br ${
                  PREVIEW_STYLES[activeModal.accentTone]
                } p-5`}
              >
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F4D9A0]">
                  Blueprint Preview
                </span>
                <Layers className="h-8 w-8 text-[#F4D9A0]/45" />
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                    Project Overview
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {activeModal.overview}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-primary)]/55 p-4">
                    <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                      Requirement
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {activeModal.requirement}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-primary)]/55 p-4">
                    <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                      Solution
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {activeModal.solution}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                    Key Features
                  </h3>
                  <ul className="mt-2 space-y-2">
                    {activeModal.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-sm text-[var(--text-primary)]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8792C]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-glass)] pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {activeModal.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-glass)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {activeModal.liveUrl && (
                    <GlowButton href={activeModal.liveUrl} external variant="secondary">
                      Live Preview
                    </GlowButton>
                  )}
                  {activeModal.githubUrl && (
                    <GlowButton href={activeModal.githubUrl} external variant="secondary">
                      Source Code
                    </GlowButton>
                  )}
                  <GlowButton
                    href="/contact"
                    variant="primary"
                    onClick={() => setActiveModal(null)}
                  >
                    Build Similar
                  </GlowButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
