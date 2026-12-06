"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Compass,
  Layers,
  Sparkles,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/services";
import { PORTFOLIO_ITEMS } from "@/data/portfolio";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { GlowButton } from "@/components/ui/GlowButton";
import { RevealBlock, WordReveal } from "@/components/motion/TextReveal";
import { MOTION_EASE, maskRiseVariants } from "@/lib/motion";

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Understand",
    description:
      "Understand the client's idea, requirements, and objectives.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Develop the experience, structure, and technical approach.",
  },
  {
    number: "03",
    title: "Develop",
    description: "Build and refine the proposed solution.",
  },
  {
    number: "04",
    title: "Deliver",
    description: "Test, finalize, and hand over the completed solution.",
  },
] as const;

const BENTO_SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-6",
  "lg:col-span-6",
] as const;

export function ServicesContent() {
  const [selectedService, setSelectedService] = useState<ServiceItem>(
    SERVICES[0]
  );

  const handleSelectService = (service: ServiceItem) => {
    setSelectedService(service);
    const el = document.getElementById("service-details");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const relatedPortfolio = PORTFOLIO_ITEMS.filter((item) => {
    if (selectedService.relatedProjectCategory === "Web Platforms") {
      return (
        item.category === "Websites" || item.category === "Web Applications"
      );
    }
    if (selectedService.relatedProjectCategory === "Mobile") {
      return item.category === "Mobile Applications";
    }
    if (selectedService.relatedProjectCategory === "AI & Agents") {
      return item.category === "AI & Automation";
    }
    return item.category === "Creative Technology";
  });

  return (
    <div>
      {/* SECTION 01 — SERVICES HERO */}
      <section className="section-hero relative overflow-hidden px-4 pb-20 pt-28 sm:px-6 sm:pb-24 sm:pt-36 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(200,121,44,0.22)_0%,transparent_70%)] blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <motion.span
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: MOTION_EASE }}
              className="inline-block text-xs font-bold uppercase tracking-[0.26em] text-[#F4D9A0]"
            >
              WHAT WE OFFER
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
                  Technology That Moves
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  variants={maskRiseVariants}
                  initial="hidden"
                  animate="visible"
                  custom={0.22}
                  className="inline-block text-[#F4D9A0]"
                >
                  Ideas Forward.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: MOTION_EASE }}
              className="max-w-xl text-base leading-relaxed text-[#E8DCCB] sm:text-lg"
            >
              From innovative websites to intelligent AI-powered applications,
              we create digital solutions designed around your vision.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42, ease: MOTION_EASE }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <GlowButton href="#services-showcase" variant="primary">
                Explore Services
                <ArrowDown className="h-4 w-4" />
              </GlowButton>
              <GlowButton
                href="/contact"
                variant="secondary"
                className="!border-[#F4D9A0]/40 !bg-[#241A14]/70 !text-[#F8F3EA] hover:!border-[#F4D9A0]"
              >
                Discuss Your Project
                <ArrowRight className="h-4 w-4" />
              </GlowButton>
            </motion.div>
          </div>

          {/* Right: Floating Glass Capability Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: MOTION_EASE }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl border border-[#F4D9A0]/35 bg-[#241A14]/75 p-7 shadow-[0_28px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl space-y-5">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#C8792C]/25 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F4D9A0]">
                  07 CORE CAPABILITIES
                </span>
                <Sparkles className="h-5 w-5 text-[#F4D9A0]" />
              </div>
              <p className="font-[family-name:var(--font-display)] text-xl font-bold text-[#F8F3EA]">
                Practical Engineering. Creative Execution.
              </p>
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                {SERVICES.slice(0, 4).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleSelectService(s)}
                    className="flex items-center gap-2 rounded-xl border border-[#F4D9A0]/15 bg-[#3A2A1F]/70 px-3 py-2.5 text-left text-xs font-medium text-[#E8DCCB] transition-colors hover:border-[#C8792C] hover:text-[#F8F3EA] cursor-pointer"
                  >
                    <ServiceIcon name={s.icon} className="h-3.5 w-3.5 shrink-0 text-[#F4D9A0]" />
                    <span className="truncate">{s.shortTitle}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 02 — SERVICE SHOWCASE (Alternating Asymmetric Bento) */}
      <section
        id="services-showcase"
        className="section-about scroll-mt-20 border-t border-[var(--sec-border)] px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="max-w-2xl space-y-3">
            <RevealBlock>
              <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#C8792C] dark:text-[#F4D9A0]">
                SERVICE SHOWCASE
              </span>
            </RevealBlock>
            <WordReveal
              text="Seven Disciplines. One Unified Craft."
              as="h2"
              className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--sec-text)] sm:text-4xl"
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {SERVICES.map((service, idx) => {
              const isSelected = selectedService.id === service.id;
              return (
                <motion.article
                  key={service.id}
                  id={service.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.04,
                    ease: MOTION_EASE,
                  }}
                  className={`${
                    BENTO_SPANS[idx]
                  } scroll-mt-28 group relative flex flex-col justify-between rounded-3xl p-7 transition-all duration-300 ${
                    isSelected
                      ? "border-2 border-[#C8792C] bg-[#FFFFFF] dark:bg-[#3A2A1F] shadow-[0_24px_60px_rgba(200,121,44,0.16)]"
                      : "border border-[var(--sec-border)] bg-[var(--sec-surface)]/55 hover:border-[#C8792C]/60 hover:-translate-y-1"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--sec-border)] bg-[var(--sec-bg)] text-[#C8792C] dark:text-[#F4D9A0]">
                        <ServiceIcon name={service.icon} className="h-6 w-6" />
                      </div>
                      <span className="font-[family-name:var(--font-display)] text-sm font-bold tracking-[0.2em] text-[var(--sec-accent)]">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--sec-text)] sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--sec-text-secondary)]">
                      {service.summary}
                    </p>

                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {service.capabilities.slice(0, 4).map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2 text-xs text-[var(--sec-text-muted)]"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8792C]" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--sec-border)] pt-4">
                    <button
                      type="button"
                      onClick={() => handleSelectService(service)}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C8792C] transition-all hover:gap-3 dark:text-[#F4D9A0] cursor-pointer"
                    >
                      Explore Details
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--sec-text-muted)]">
                      {service.accentLabel}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03 — SERVICE DETAILS (Interactive Deep-Dive) */}
      <section
        id="service-details"
        className="section-principles scroll-mt-24 border-t border-[var(--sec-border)] px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.26em] text-[var(--sec-accent)]">
                SERVICE DETAILS
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--sec-text)]">
                Deep-Dive Into Each Capability.
              </h2>
            </div>

            {/* Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {SERVICES.map((s) => {
                const active = selectedService.id === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedService(s)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#C8792C] text-white"
                        : "border border-[var(--sec-border)] bg-[var(--sec-surface)] text-[var(--sec-text-secondary)] hover:border-[#C8792C]"
                    }`}
                  >
                    {s.number}. {s.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedService.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: MOTION_EASE }}
              className="rounded-3xl border border-[var(--sec-border)] bg-[var(--sec-surface)] p-7 sm:p-10 shadow-[0_20px_50px_rgba(36,26,20,0.08)]"
            >
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C8792C]/15 text-[#C8792C] dark:text-[#F4D9A0]">
                      <ServiceIcon name={selectedService.icon} className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--sec-accent)]">
                        {selectedService.number} • {selectedService.accentLabel}
                      </span>
                      <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--sec-text)] sm:text-3xl">
                        {selectedService.title}
                      </h3>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--sec-text-muted)]">
                      Overview &amp; What We Offer
                    </h4>
                    <p className="mt-2 text-base leading-relaxed text-[var(--sec-text-secondary)]">
                      {selectedService.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--sec-text-muted)]">
                      Possible Applications
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--sec-text-secondary)]">
                      {selectedService.idealFor}
                    </p>
                  </div>

                  <div className="pt-2">
                    <GlowButton
                      href={`/contact?service=${encodeURIComponent(
                        selectedService.title
                      )}`}
                      variant="primary"
                    >
                      Inquire About {selectedService.shortTitle}
                      <ArrowRight className="h-4 w-4" />
                    </GlowButton>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <div className="rounded-2xl border border-[var(--sec-border)] bg-[var(--sec-bg)]/65 p-6">
                    <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--sec-accent)]">
                      Key Capabilities
                    </h4>
                    <ul className="mt-4 space-y-3">
                      {selectedService.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2.5 text-sm text-[var(--sec-text)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8792C]" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {relatedPortfolio.length > 0 && (
                    <div className="rounded-2xl border border-[var(--sec-border)] bg-[var(--sec-bg)]/65 p-5 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--sec-accent)]">
                        Relevant Blueprint
                      </h4>
                      {relatedPortfolio.slice(0, 1).map((item) => (
                        <Link
                          key={item.id}
                          href="/projects"
                          className="flex items-center justify-between gap-3 rounded-xl border border-[var(--sec-border)] bg-[var(--sec-surface)] p-3.5 transition-colors hover:border-[#C8792C]"
                        >
                          <div className="flex items-center gap-3">
                            <Layers className="h-4 w-4 shrink-0 text-[#C8792C]" />
                            <div>
                              <p className="text-sm font-semibold text-[var(--sec-text)]">
                                {item.title}
                              </p>
                              <p className="text-xs text-[var(--sec-text-muted)]">
                                {item.category} • {item.status}
                              </p>
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[var(--sec-text-muted)]" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION 04 — OUR DEVELOPMENT APPROACH (Horizontal Timeline Desktop / Vertical Mobile) */}
      <section className="section-approach border-t border-[var(--sec-border)] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.26em] text-[var(--sec-accent)]">
              OUR DEVELOPMENT APPROACH
            </span>
            <WordReveal
              text="From Concept to Creation."
              as="h2"
              className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--sec-text)] sm:text-4xl"
            />
          </div>

          <div className="relative grid gap-8 md:grid-cols-4 md:gap-6">
            {/* Desktop Horizontal Connector */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px bg-[var(--sec-border)] md:block"
            />

            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: MOTION_EASE,
                }}
                className="relative flex gap-4 md:flex-col md:gap-5"
              >
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#C8792C]/45 bg-[var(--sec-surface)] font-[family-name:var(--font-display)] text-sm font-bold text-[#C8792C] dark:text-[#F4D9A0]">
                  {step.number}
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Compass className="h-3.5 w-3.5 text-[#C8792C] md:hidden" />
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--sec-text)]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--sec-text-secondary)]">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 — FINAL CTA */}
      <section className="section-contact border-t border-[var(--sec-border)] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="cta-brand-gradient rounded-3xl border border-[#F4D9A0]/35 px-6 py-14 text-center shadow-[0_24px_60px_rgba(36,26,20,0.25)] sm:px-12 sm:py-16">
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#F4D9A0]">
              READY TO BEGIN
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold text-[#F8F3EA] sm:text-4xl">
              Let&apos;s Build Something Meaningful.
            </h2>
            <div className="mt-7">
              <GlowButton
                href="/contact"
                variant="secondary"
                className="!border-[#F4D9A0] !bg-[#F4D9A0] !text-[#241A14] hover:!bg-[#F8F3EA]"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </GlowButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
