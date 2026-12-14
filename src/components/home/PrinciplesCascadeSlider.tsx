"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, type PanInfo } from "motion/react";
import { CASCADE_PRINCIPLES } from "@/data/principles";
import { AnimatedSectionHeading } from "@/components/ui/AnimatedSectionHeading";
import { SliderControls } from "@/components/ui/SliderControls";
import { SliderProgress } from "@/components/ui/SliderProgress";
import { PrincipleCascadeCard } from "@/components/home/PrincipleCascadeCard";
import { MOTION_EASE } from "@/lib/motion";
import { useIsMobile } from "@/lib/useIsMobile";

const TOTAL = CASCADE_PRINCIPLES.length;

function getWrappedOffset(index: number, activeIndex: number): number {
  let diff = index - activeIndex;
  if (diff > TOTAL / 2) diff -= TOTAL;
  if (diff < -TOTAL / 2) diff += TOTAL;
  return diff;
}

export function PrinciplesCascadeSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const resumeTimerRef = useRef<number | null>(null);
  const isInView = useInView(sectionRef, { amount: 0.05 });
  const prefersReducedMotion = useReducedMotion() ?? false;
  const isMobile = useIsMobile();

  const scheduleAutoResume = useCallback(() => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    setIsInteracting(true);
    resumeTimerRef.current = window.setTimeout(() => {
      setIsInteracting(false);
      resumeTimerRef.current = null;
    }, 3500);
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  const goTo = useCallback(
    (nextIndex: number, fromUser = true) => {
      const normalized = ((nextIndex % TOTAL) + TOTAL) % TOTAL;
      setActiveIndex(normalized);
      if (fromUser) {
        scheduleAutoResume();
      }
    },
    [scheduleAutoResume]
  );

  const handleNext = useCallback(
    (fromUser = true) => goTo(activeIndex + 1, fromUser),
    [activeIndex, goTo]
  );

  const handlePrev = useCallback(
    (fromUser = true) => goTo(activeIndex - 1, fromUser),
    [activeIndex, goTo]
  );

  // Automatic cascading progression every 2500ms across all screen sizes
  useEffect(() => {
    if (
      !isAutoplay ||
      userPaused ||
      isHovered ||
      isInteracting ||
      !isInView ||
      prefersReducedMotion
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TOTAL);
    }, 2500);

    return () => window.clearInterval(timer);
  }, [
    isAutoplay,
    userPaused,
    isHovered,
    isInteracting,
    isInView,
    prefersReducedMotion,
  ]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -45 || info.velocity.x < -280) {
      handleNext(true);
    } else if (info.offset.x > 45 || info.velocity.x > 280) {
      handlePrev(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext(true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev(true);
    }
  };

  const togglePlay = () => {
    if (isAutoplay) {
      setIsAutoplay(false);
      setUserPaused(true);
    } else {
      setUserPaused(false);
      setIsAutoplay(true);
    }
  };

  const progressItems = CASCADE_PRINCIPLES.map((p) => ({
    id: p.id,
    label: p.title,
  }));

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="Our Principles Cascading Slider"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="section-principles relative overflow-hidden border-t border-[var(--sec-border)] px-4 py-20 sm:px-6 lg:px-8 focus:outline-none focus-visible:outline-none"
    >
      <div className="relative mx-auto max-w-7xl">
        {/* Header + Controls (visible on all screen sizes) */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <AnimatedSectionHeading
            label="OUR PRINCIPLES"
            heading="The Thinking Behind Everything We Build."
            description="Great technology begins with the right principles. They shape how we think, create, collaborate, and deliver meaningful solutions."
            headingId="principles-cascade-heading"
          />

          <div className="flex items-center gap-4">
            <SliderControls
              onPrev={() => handlePrev(true)}
              onNext={() => handleNext(true)}
              isPlaying={isAutoplay && !userPaused}
              onTogglePlay={togglePlay}
              prevLabel="Previous principle"
              nextLabel="Next principle"
              playLabel="Play principle cascade"
              pauseLabel="Pause principle cascade"
            />
          </div>
        </div>

        {/* RESPONSIVE CASCADING STACK (Mobile, Tablet & Desktop) */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{ perspective: 1200 }}
          className="relative mt-10 md:mt-14"
        >
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.14}
            onDragEnd={handleDragEnd}
            className="relative mx-auto flex h-[350px] w-full max-w-5xl cursor-grab active:cursor-grabbing items-center justify-center md:h-[380px] lg:h-[400px]"
          >
            {CASCADE_PRINCIPLES.map((principle, index) => {
              const offset = getWrappedOffset(index, activeIndex);
              const absOffset = Math.abs(offset);
              const isActive = offset === 0;

              const x = offset * (isMobile ? 42 : 170);
              const y = absOffset * (isMobile ? 12 : 16);
              const scale =
                absOffset === 0 ? 1 : absOffset === 1 ? 0.88 : 0.76;
              const opacity =
                absOffset === 0 ? 1 : absOffset === 1 ? 0.68 : 0.32;
              const rotateY = offset * (isMobile ? -3 : -5);
              const zIndex = 40 - absOffset * 10;

              return (
                <motion.div
                  key={principle.id}
                  animate={{
                    x,
                    y,
                    scale,
                    opacity,
                    rotateY,
                    zIndex,
                  }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.78, ease: MOTION_EASE }
                  }
                  style={{ zIndex }}
                  className="absolute h-[320px] w-[82vw] max-w-[330px] sm:max-w-[420px] md:h-[340px] md:w-[460px] md:max-w-none lg:h-[360px] lg:w-[540px]"
                >
                  <PrincipleCascadeCard
                    principle={principle}
                    isActive={isActive}
                    onSelect={() => goTo(index, true)}
                    reducedMotion={prefersReducedMotion}
                  />
                </motion.div>
              );
            })}
          </motion.div>

          {/* 2.5s Slideshow Progress Bar & Indicators */}
          <div className="mt-8 flex flex-col items-center gap-3">
            <div
              aria-hidden="true"
              className="h-0.5 w-48 overflow-hidden rounded-full bg-[var(--border-glass)]"
            >
              {isAutoplay &&
              !userPaused &&
              !isHovered &&
              !isInteracting &&
              isInView &&
              !prefersReducedMotion ? (
                <motion.div
                  key={`progress-${activeIndex}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 2.5, ease: "linear" }}
                  style={{ transformOrigin: "left" }}
                  className="h-full w-full bg-gradient-to-r from-[#C8792C] to-[#F4D9A0]"
                />
              ) : (
                <div className="h-full w-1/3 rounded-full bg-[#C8792C]/40" />
              )}
            </div>

            <SliderProgress
              items={progressItems}
              activeIndex={activeIndex}
              onSelect={(idx) => goTo(idx, true)}
              announcement={`Principle ${activeIndex + 1} of ${TOTAL}: ${
                CASCADE_PRINCIPLES[activeIndex].title
              }`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
