"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, type PanInfo } from "motion/react";
import { SERVICES, type ServiceItem } from "@/data/services";
import { AnimatedSectionHeading } from "@/components/ui/AnimatedSectionHeading";
import { SliderControls } from "@/components/ui/SliderControls";
import { SliderProgress } from "@/components/ui/SliderProgress";
import { ServiceRadialCard } from "@/components/home/ServiceRadialCard";
import { ServiceDetailPanel } from "@/components/home/ServiceDetailPanel";
import { SPRING_TACTILE } from "@/lib/motion";
import { useIsMobile } from "@/lib/useIsMobile";

const TOTAL = SERVICES.length;

/** Shortest wrapped offset in [-3, 3] for a 7-item dial */
function getWrappedOffset(index: number, activeIndex: number): number {
  let diff = index - activeIndex;
  if (diff > TOTAL / 2) diff -= TOTAL;
  if (diff < -TOTAL / 2) diff += TOTAL;
  return diff;
}

export function ServicesRadialSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );

  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  const goTo = useCallback((nextIndex: number, fromUser = true) => {
    const normalized = ((nextIndex % TOTAL) + TOTAL) % TOTAL;
    setActiveIndex(normalized);
    if (fromUser) {
      setIsAutoplay(false);
      setUserPaused(true);
    }
  }, []);

  const handleNext = useCallback(
    (fromUser = true) => goTo(activeIndex + 1, fromUser),
    [activeIndex, goTo]
  );

  const handlePrev = useCallback(
    (fromUser = true) => goTo(activeIndex - 1, fromUser),
    [activeIndex, goTo]
  );

  // Viewport-aware autoplay across mobile, tablet, and desktop
  useEffect(() => {
    if (
      !isAutoplay ||
      userPaused ||
      isHovered ||
      !isInView ||
      prefersReducedMotion ||
      selectedService !== null
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TOTAL);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [
    isAutoplay,
    userPaused,
    isHovered,
    isInView,
    prefersReducedMotion,
    selectedService,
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

  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 22) {
      e.preventDefault();
      if (e.deltaX > 0) handleNext(true);
      else handlePrev(true);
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

  const progressItems = SERVICES.map((s) => ({
    id: s.id,
    label: s.title,
  }));

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="Our Services Radial Slider"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="section-services relative overflow-hidden border-t border-[var(--sec-border)] px-4 py-20 sm:px-6 lg:px-8 focus:outline-none focus-visible:outline-none"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header + Controls (visible on all screen sizes) */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <AnimatedSectionHeading
            label="OUR SERVICES"
            heading="What We Create."
            description="From powerful digital experiences to intelligent solutions, we transform ideas into technology that moves businesses forward."
            headingId="services-radial-heading"
          />

          <div className="flex items-center gap-4">
            <SliderControls
              onPrev={() => handlePrev(true)}
              onNext={() => handleNext(true)}
              isPlaying={isAutoplay && !userPaused}
              onTogglePlay={togglePlay}
              prevLabel="Previous service"
              nextLabel="Next service"
              playLabel="Play service dial"
              pauseLabel="Pause service dial"
            />
          </div>
        </div>

        {/* RESPONSIVE RADIAL DIAL (Mobile, Tablet & Desktop) */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onWheel={handleWheel}
          className="relative mt-10 md:mt-12"
        >
          {/* Subtle Mechanical Dial Ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-12 h-[420px] w-[420px] -translate-x-1/2 rounded-full border border-dashed border-[var(--border-glass)] opacity-60 md:top-10 md:h-[760px] md:w-[760px] lg:h-[900px] lg:w-[900px]"
          >
            <div className="absolute inset-6 rounded-full border border-[var(--border-glass)] opacity-45 md:inset-8" />
          </div>

          {/* Draggable Radial Stage */}
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.14}
            onDragEnd={handleDragEnd}
            style={{ perspective: 1200 }}
            className="relative mx-auto flex h-[400px] w-full max-w-6xl cursor-grab active:cursor-grabbing items-center justify-center md:h-[500px] lg:h-[540px]"
          >
            {SERVICES.map((service, index) => {
              const offset = getWrappedOffset(index, activeIndex);
              const absOffset = Math.abs(offset);
              const isActive = offset === 0;

              // Responsive semicircular radial geometry
              const angleDeg = offset * (isMobile ? 28 : 33);
              const angleRad = (angleDeg * Math.PI) / 180;
              const radiusX = isMobile ? 165 : 435;
              const radiusY = isMobile ? 175 : 390;
              const apexOffset = isMobile ? -28 : -78;

              const x = Math.sin(angleRad) * radiusX;
              const y = (1 - Math.cos(angleRad)) * radiusY + apexOffset;
              const scale = isMobile
                ? absOffset === 0
                  ? 1
                  : absOffset === 1
                  ? 0.78
                  : 0.56
                : absOffset === 0
                ? 1
                : absOffset === 1
                ? 0.83
                : absOffset === 2
                ? 0.66
                : 0.5;
              const opacity = isMobile
                ? absOffset === 0
                  ? 1
                  : absOffset === 1
                  ? 0.74
                  : 0
                : absOffset === 0
                ? 1
                : absOffset === 1
                ? 0.86
                : absOffset === 2
                ? 0.56
                : 0.24;
              const rotateZ = offset * (isMobile ? 10 : 14);
              const rotateY = offset * (isMobile ? -6 : -10);
              const zIndex = 40 - absOffset * 10;

              return (
                <motion.div
                  key={service.id}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 40, scale: 0.85 }
                  }
                  animate={{
                    x,
                    y,
                    scale,
                    opacity,
                    rotate: rotateZ,
                    rotateY,
                    zIndex,
                  }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { ...SPRING_TACTILE, opacity: { duration: 0.35 } }
                  }
                  style={{
                    zIndex,
                    transformStyle: "preserve-3d",
                    pointerEvents: opacity === 0 ? "none" : "auto",
                  }}
                  className="absolute h-[310px] w-[260px] sm:w-[285px] md:h-[340px] md:w-[290px] lg:h-[360px] lg:w-[330px]"
                >
                  <ServiceRadialCard
                    service={service}
                    isActive={isActive}
                    onSelect={() => goTo(index, true)}
                    onExplore={(s) => setSelectedService(s)}
                  />
                </motion.div>
              );
            })}
          </motion.div>

          {/* Radial Progress & Counter */}
          <div className="mt-6 flex items-center justify-center">
            <SliderProgress
              items={progressItems}
              activeIndex={activeIndex}
              onSelect={(idx) => goTo(idx, true)}
              announcement={`Service ${activeIndex + 1} of ${TOTAL}: ${
                SERVICES[activeIndex].title
              }`}
            />
          </div>
        </div>
      </div>

      {/* Service Detail Panel */}
      <ServiceDetailPanel
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </section>
  );
}
