"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion, type PanInfo } from "motion/react";
import { ArrowRight, Code2, ExternalLink, Layers } from "lucide-react";
import { SliderControls } from "@/components/ui/SliderControls";
import { SliderProgress } from "@/components/ui/SliderProgress";
import { SPRING_TACTILE } from "@/lib/motion";
import { useIsMobile } from "@/lib/useIsMobile";

export interface LiquidGlassSlide {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  techStack: string[];
  statusLabel: string;
  accentTone: "amber" | "gold" | "mocha";
  liveUrl?: string;
  githubUrl?: string;
}

interface LiquidGlassCarouselProps {
  items: LiquidGlassSlide[];
  variant?: "compact" | "expanded";
  radialMode?: "none" | "inverted";
  onInspect?: (item: LiquidGlassSlide) => void;
  viewAllHref?: string;
  viewAllLabel?: string;
}

const VISUAL_GRADIENTS: Record<LiquidGlassSlide["accentTone"], string> = {
  amber: "from-[#5B4632] via-[#3A2A1F] to-[#241A14]",
  gold: "from-[#8C5C30] via-[#5B4632] to-[#241A14]",
  mocha: "from-[#3A2A1F] via-[#2D2119] to-[#241A14]",
};

function getWrappedOffset(index: number, activeIndex: number, total: number): number {
  if (total <= 1) return 0;
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export function LiquidGlassCarousel({
  items,
  variant = "compact",
  radialMode = "none",
  onInspect,
  viewAllHref,
  viewAllLabel = "View All Projects",
}: LiquidGlassCarouselProps) {
  const [rawIndex, setRawIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  const total = items.length;
  const activeIndex = total > 0 ? ((rawIndex % total) + total) % total : 0;

  const goTo = useCallback(
    (next: number, fromUser = true) => {
      if (total === 0) return;
      setRawIndex(((next % total) + total) % total);
      if (fromUser) {
        setIsAutoplay(false);
        setUserPaused(true);
      }
    },
    [total]
  );

  const handlePrev = useCallback(
    (fromUser = true) => goTo(activeIndex - 1, fromUser),
    [activeIndex, goTo]
  );
  const handleNext = useCallback(
    (fromUser = true) => goTo(activeIndex + 1, fromUser),
    [activeIndex, goTo]
  );

  // Viewport-aware autoplay for inverted radial dial (matches Our Services)
  useEffect(() => {
    if (
      radialMode !== "inverted" ||
      total <= 1 ||
      !isAutoplay ||
      userPaused ||
      isHovered ||
      !isInView ||
      prefersReducedMotion
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setRawIndex((prev) => (prev + 1) % total);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [
    radialMode,
    total,
    isAutoplay,
    userPaused,
    isHovered,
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

  const handleWheel = (e: React.WheelEvent) => {
    if (
      radialMode === "inverted" &&
      Math.abs(e.deltaX) > Math.abs(e.deltaY) &&
      Math.abs(e.deltaX) > 22
    ) {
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

  if (total === 0) return null;

  const isExpanded = variant === "expanded";
  const isInvertedRadial = radialMode === "inverted";
  const stageHeight = isInvertedRadial
    ? "h-[400px] md:h-[500px] lg:h-[540px]"
    : isExpanded
    ? "h-[410px] md:h-[450px] lg:h-[490px]"
    : "h-[370px] md:h-[400px] lg:h-[430px]";
  const cardWidth = isInvertedRadial
    ? "w-[260px] sm:w-[285px] md:w-[290px] lg:w-[330px]"
    : isExpanded
    ? "w-[82vw] max-w-[340px] md:max-w-none md:w-[480px] lg:w-[600px]"
    : "w-[80vw] max-w-[330px] md:max-w-none md:w-[400px] lg:w-[490px]";
  const cardHeight = isInvertedRadial
    ? "h-[310px] md:h-[340px] lg:h-[360px]"
    : "h-[92%]";
  const stepX = isMobile ? 215 : isExpanded ? 380 : 320;

  const progressItems = items.map((item) => ({
    id: item.id,
    label: item.title,
  }));

  const renderCard = (item: LiquidGlassSlide, isActive: boolean, index: number) => (
    <article
      onClick={() => {
        if (!isActive) goTo(index);
      }}
      className={`group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6 select-none transition-all duration-300 ${
        isActive
          ? "border border-[#F4D9A0]/50 bg-[#2D2119]/78 shadow-[0_28px_70px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,250,240,0.22)] backdrop-blur-xl"
          : "border border-[#F4D9A0]/20 bg-[#241A14]/65 shadow-[0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur-md hover:border-[#F4D9A0]/40 cursor-pointer"
      }`}
    >
      {/* Subtle Liquid Specular Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,250,240,0.12)_0%,rgba(244,217,160,0.03)_38%,transparent_70%)]"
      />

      {/* Sharp Project Visual Preview (No Blur Over Visual) */}
      <div className="relative overflow-hidden rounded-2xl border border-[#F4D9A0]/25">
        <div
          className={`flex ${
            isExpanded ? "h-36 sm:h-44 lg:h-52" : "h-32 sm:h-36 lg:h-40"
          } items-end justify-between bg-gradient-to-br ${
            VISUAL_GRADIENTS[item.accentTone]
          } p-4 sm:p-5 transition-transform duration-500 group-hover:scale-[1.03]`}
        >
          <div>
            <span className="inline-block rounded-full border border-[#F4D9A0]/35 bg-[#241A14]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F4D9A0]">
              {item.category}
            </span>
            <p className="mt-2 text-xs font-medium text-[#FFFAF0]/85">
              {item.statusLabel}
            </p>
          </div>
          <Layers className="h-8 w-8 text-[#F4D9A0]/45" />
        </div>
      </div>

      {/* Card Body */}
      <div className="relative mt-4 flex-1 space-y-2">
        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold leading-snug text-[#FFFAF0] sm:text-xl">
          {item.title}
        </h3>
        <p className="line-clamp-2 text-xs leading-relaxed text-[#E8DCCB] sm:text-sm">
          {item.shortDescription}
        </p>
      </div>

      {/* Footer Tags & Actions */}
      <div className="relative mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F4D9A0]/15 pt-3.5">
        <div className="flex flex-wrap gap-1.5">
          {item.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#F4D9A0]/20 bg-[#241A14]/80 px-2 py-0.5 text-[11px] font-medium text-[#E8DCCB]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {item.liveUrl && (
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#F4D9A0] hover:underline"
            >
              Live <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          {item.githubUrl && (
            <a
              href={item.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#E8DCCB] hover:underline"
            >
              Code <Code2 className="h-3.5 w-3.5" />
            </a>
          )}
          {onInspect ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (!isActive) goTo(index);
                else onInspect(item);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#C8792C] transition-colors hover:text-[#F4D9A0] cursor-pointer"
            >
              {isActive ? "View Details" : "Focus"}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <Link
              href="/projects"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F4D9A0] hover:text-[#C8792C]"
            >
              Explore
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );

  return (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Projects Liquid Glass Carousel"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onWheel={handleWheel}
      tabIndex={0}
      className="focus:outline-none"
    >
      {/* Unified Layered Liquid Glass Carousel (Mobile, Tablet & Desktop) */}
      <div className="relative">
        {isInvertedRadial && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-12 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full border border-dashed border-[#F4D9A0]/20 opacity-65 md:bottom-10 md:h-[760px] md:w-[760px] lg:h-[900px] lg:w-[900px]"
          >
            <div className="absolute inset-6 rounded-full border border-[#F4D9A0]/15 md:inset-8" />
          </div>
        )}

        <motion.div
          drag={total > 1 ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.14}
          onDragEnd={handleDragEnd}
          style={isInvertedRadial ? { perspective: 1200 } : undefined}
          className={`relative mx-auto flex ${stageHeight} w-full max-w-6xl cursor-grab active:cursor-grabbing items-center justify-center ${
            isInvertedRadial ? "overflow-x-clip" : "overflow-hidden"
          }`}
        >
          {items.map((item, index) => {
            const offset = getWrappedOffset(index, activeIndex, total);
            const absOffset = Math.abs(offset);
            const isActive = offset === 0;

            let x = offset * stepX;
            let y = 0;
            let scale = absOffset === 0 ? 1 : absOffset === 1 ? 0.86 : 0.72;
            let opacity = isMobile
              ? absOffset === 0
                ? 1
                : absOffset === 1
                ? 0.55
                : 0
              : absOffset === 0
              ? 1
              : absOffset === 1
              ? 0.62
              : 0.2;
            let rotate = 0;
            let rotateY = 0;

            if (isInvertedRadial) {
              const angleDeg = offset * (isMobile ? 28 : 33);
              const angleRad = (angleDeg * Math.PI) / 180;
              const radiusX = isMobile ? 165 : 435;
              const radiusY = isMobile ? 175 : 390;
              const baseOffset = isMobile ? 28 : 78;

              x = Math.sin(angleRad) * radiusX;
              y = -(1 - Math.cos(angleRad)) * radiusY + baseOffset;
              scale = isMobile
                ? absOffset === 0
                  ? 1
                  : absOffset === 1
                  ? 0.78
                  : 0.56
                : absOffset === 0
                ? 1
                : absOffset === 1
                ? 0.83
                : 0.66;
              opacity = isMobile
                ? absOffset === 0
                  ? 1
                  : absOffset === 1
                  ? 0.74
                  : 0
                : absOffset === 0
                ? 1
                : absOffset === 1
                ? 0.86
                : 0.52;
              rotate = -offset * (isMobile ? 10 : 14);
              rotateY = offset * (isMobile ? 6 : 10);
            }

            const zIndex = 30 - absOffset * 10;

            return (
              <motion.div
                key={item.id}
                initial={
                  isInvertedRadial && !prefersReducedMotion
                    ? { opacity: 0, y: -40, scale: 0.85 }
                    : false
                }
                animate={{ x, y, scale, opacity, rotate, rotateY, zIndex }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { ...SPRING_TACTILE, opacity: { duration: 0.35 } }
                }
                style={{
                  zIndex,
                  transformStyle: isInvertedRadial ? "preserve-3d" : undefined,
                  pointerEvents: opacity === 0 ? "none" : "auto",
                }}
                className={`absolute ${cardHeight} ${cardWidth}`}
              >
                {renderCard(item, isActive, index)}
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Controls + Pagination + Optional View All Link */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <SliderProgress
          items={progressItems}
          activeIndex={activeIndex}
          onSelect={(idx) => goTo(idx, true)}
          announcement={`Project ${activeIndex + 1} of ${total}: ${
            items[activeIndex].title
          }`}
        />

        <div className="flex flex-wrap items-center gap-4">
          {total > 1 && (
            <SliderControls
              onPrev={() => handlePrev(true)}
              onNext={() => handleNext(true)}
              isPlaying={
                isInvertedRadial ? isAutoplay && !userPaused : undefined
              }
              onTogglePlay={isInvertedRadial ? togglePlay : undefined}
              prevLabel="Previous project"
              nextLabel="Next project"
              playLabel="Play project dial"
              pauseLabel="Pause project dial"
            />
          )}
          {viewAllHref && (
            <Link
              href={viewAllHref}
              className="inline-flex items-center gap-2 rounded-full border border-[#F4D9A0]/40 bg-[#3A2A1F] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F4D9A0] transition-colors hover:border-[#C8792C] hover:bg-[#C8792C] hover:text-white"
            >
              {viewAllLabel}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
