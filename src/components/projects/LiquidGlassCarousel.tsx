"use client";

import React, { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type PanInfo } from "motion/react";
import { ArrowRight, Code2, ExternalLink, Layers } from "lucide-react";
import { SliderControls } from "@/components/ui/SliderControls";
import { SliderProgress } from "@/components/ui/SliderProgress";
import { SPRING_TACTILE } from "@/lib/motion";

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
  onInspect,
  viewAllHref,
  viewAllLabel = "View All Projects",
}: LiquidGlassCarouselProps) {
  const [rawIndex, setRawIndex] = useState(0);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const total = items.length;
  const activeIndex = total > 0 ? ((rawIndex % total) + total) % total : 0;

  const goTo = useCallback(
    (next: number) => {
      if (total === 0) return;
      setRawIndex(((next % total) + total) % total);
    },
    [total]
  );

  const handlePrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const handleNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -50 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    }
  };

  const scrollMobileTo = (index: number) => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const child = track.children[index] as HTMLElement | undefined;
    if (child) {
      const left = child.offsetLeft - (track.clientWidth - child.offsetWidth) / 2;
      track.scrollTo({
        left: Math.max(0, left),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

  if (total === 0) return null;

  const isExpanded = variant === "expanded";
  const stageHeight = isExpanded
    ? "h-[450px] lg:h-[490px]"
    : "h-[400px] lg:h-[430px]";
  const cardWidth = isExpanded
    ? "w-[480px] lg:w-[600px]"
    : "w-[400px] lg:w-[490px]";
  const stepX = isExpanded ? 380 : 320;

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
            isExpanded ? "h-44 sm:h-52" : "h-36 sm:h-40"
          } items-end justify-between bg-gradient-to-br ${
            VISUAL_GRADIENTS[item.accentTone]
          } p-5 transition-transform duration-500 group-hover:scale-[1.03]`}
        >
          <div>
            <span className="inline-block rounded-full border border-[#F4D9A0]/35 bg-[#241A14]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F4D9A0]">
              {item.category}
            </span>
            <p className="mt-2 text-xs font-medium text-[#FFFAF0]/85">
              {item.statusLabel}
            </p>
          </div>
          <Layers className="h-9 w-9 text-[#F4D9A0]/45" />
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
      role="region"
      aria-roledescription="carousel"
      aria-label="Projects Liquid Glass Carousel"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="focus:outline-none"
    >
      {/* Desktop & Tablet Horizontal Layered Carousel */}
      <div className="hidden md:block">
        <motion.div
          drag={total > 1 ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.14}
          onDragEnd={handleDragEnd}
          className={`relative mx-auto flex ${stageHeight} w-full max-w-6xl cursor-grab active:cursor-grabbing items-center justify-center overflow-hidden`}
        >
          {items.map((item, index) => {
            const offset = getWrappedOffset(index, activeIndex, total);
            const absOffset = Math.abs(offset);
            const isActive = offset === 0;

            const x = offset * stepX;
            const scale =
              absOffset === 0 ? 1 : absOffset === 1 ? 0.86 : 0.72;
            const opacity =
              absOffset === 0 ? 1 : absOffset === 1 ? 0.62 : 0.2;
            const zIndex = 30 - absOffset * 10;

            return (
              <motion.div
                key={item.id}
                animate={{ x, scale, opacity, zIndex }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { ...SPRING_TACTILE, opacity: { duration: 0.3 } }
                }
                style={{ zIndex }}
                className={`absolute h-[92%] ${cardWidth}`}
              >
                {renderCard(item, isActive, index)}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Controls + Pagination + Optional View All Link */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <SliderProgress
            items={progressItems}
            activeIndex={activeIndex}
            onSelect={goTo}
            announcement={`Project ${activeIndex + 1} of ${total}: ${
              items[activeIndex].title
            }`}
          />

          <div className="flex items-center gap-4">
            {total > 1 && (
              <SliderControls
                onPrev={handlePrev}
                onNext={handleNext}
                prevLabel="Previous project"
                nextLabel="Next project"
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

      {/* Mobile Horizontal Scroll-Snap Carousel */}
      <div className="md:hidden">
        <div
          ref={mobileTrackRef}
          onScroll={() => {
            const track = mobileTrackRef.current;
            if (!track) return;
            const center = track.scrollLeft + track.clientWidth / 2;
            let closest = 0;
            let minDist = Infinity;
            Array.from(track.children).forEach((child, idx) => {
              const el = child as HTMLElement;
              const elCenter = el.offsetLeft + el.offsetWidth / 2;
              const dist = Math.abs(center - elCenter);
              if (dist < minDist) {
                minDist = dist;
                closest = idx;
              }
            });
            if (closest !== activeIndex) setRawIndex(closest);
          }}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="w-[84vw] max-w-[350px] shrink-0 snap-center min-h-[370px]"
            >
              {renderCard(item, idx === activeIndex, idx)}
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <SliderProgress
            items={progressItems}
            activeIndex={activeIndex}
            onSelect={(idx) => {
              goTo(idx);
              scrollMobileTo(idx);
            }}
          />
          {total > 1 && (
            <SliderControls
              onPrev={() => {
                const prev = (activeIndex - 1 + total) % total;
                goTo(prev);
                scrollMobileTo(prev);
              }}
              onNext={() => {
                const next = (activeIndex + 1) % total;
                goTo(next);
                scrollMobileTo(next);
              }}
              prevLabel="Previous project"
              nextLabel="Next project"
            />
          )}
        </div>

        {viewAllHref && (
          <div className="mt-5">
            <Link
              href={viewAllHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#F4D9A0]/40 bg-[#3A2A1F] px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#F4D9A0]"
            >
              {viewAllLabel}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
