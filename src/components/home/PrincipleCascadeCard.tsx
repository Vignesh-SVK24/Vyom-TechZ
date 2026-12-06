"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { type PrincipleItem } from "@/data/principles";
import { MOTION_EASE } from "@/lib/motion";

function PrincipleVisual({
  type,
  isActive,
}: {
  type: PrincipleItem["visualType"];
  isActive: boolean;
}) {
  const strokeMain = isActive ? "#F4D9A0" : "currentColor";
  const strokeAccent = "#C8792C";

  switch (type) {
    case "spark":
      return (
        <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16" aria-hidden="true">
          <circle cx="40" cy="40" r="28" stroke={strokeAccent} strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 4" />
          <path
            d="M40 16L45 35L64 40L45 45L40 64L35 45L16 40L35 35L40 16Z"
            stroke={strokeMain}
            strokeWidth="2"
            fill={strokeAccent}
            fillOpacity="0.18"
          />
          <circle cx="40" cy="40" r="4" fill={strokeMain} />
        </svg>
      );
    case "nodes":
      return (
        <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16" aria-hidden="true">
          <line x1="24" y1="26" x2="56" y2="26" stroke={strokeAccent} strokeWidth="1.8" />
          <line x1="24" y1="26" x2="40" y2="56" stroke={strokeMain} strokeWidth="1.8" />
          <line x1="56" y1="26" x2="40" y2="56" stroke={strokeMain} strokeWidth="1.8" />
          <circle cx="24" cy="26" r="7" fill={strokeAccent} fillOpacity="0.22" stroke={strokeMain} strokeWidth="2" />
          <circle cx="56" cy="26" r="7" fill={strokeAccent} fillOpacity="0.22" stroke={strokeMain} strokeWidth="2" />
          <circle cx="40" cy="56" r="8" fill={strokeAccent} fillOpacity="0.32" stroke={strokeMain} strokeWidth="2" />
        </svg>
      );
    case "structure":
      return (
        <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16" aria-hidden="true">
          <rect x="18" y="18" width="22" height="22" rx="5" stroke={strokeMain} strokeWidth="2" />
          <rect x="40" y="40" width="22" height="22" rx="5" stroke={strokeAccent} strokeWidth="2" fill={strokeAccent} fillOpacity="0.18" />
          <rect x="30" y="30" width="20" height="20" rx="5" stroke={strokeMain} strokeWidth="1.8" strokeDasharray="3 3" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16" aria-hidden="true">
          <path
            d="M40 14L60 22V39C60 52 51.5 61.5 40 66C28.5 61.5 20 52 20 39V22L40 14Z"
            stroke={strokeMain}
            strokeWidth="2"
            fill={strokeAccent}
            fillOpacity="0.16"
          />
          <path
            d="M32 40L38 46L50 33"
            stroke={strokeMain}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "orbit":
      return (
        <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16" aria-hidden="true">
          <ellipse cx="40" cy="40" rx="28" ry="12" transform="rotate(-24 40 40)" stroke={strokeMain} strokeWidth="1.8" />
          <ellipse cx="40" cy="40" rx="28" ry="12" transform="rotate(24 40 40)" stroke={strokeAccent} strokeWidth="1.8" />
          <circle cx="40" cy="40" r="6" fill={strokeMain} />
          <circle cx="62" cy="29" r="3.5" fill={strokeAccent} />
        </svg>
      );
  }
}

interface PrincipleCascadeCardProps {
  principle: PrincipleItem;
  isActive: boolean;
  onSelect: () => void;
  reducedMotion: boolean;
}

export function PrincipleCascadeCard({
  principle,
  isActive,
  onSelect,
  reducedMotion,
}: PrincipleCascadeCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 200,
    damping: 22,
  });
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 200,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isActive || reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      onClick={() => {
        if (!isActive) onSelect();
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        isActive && !reducedMotion
          ? { rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }
          : undefined
      }
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl p-7 sm:p-9 select-none transition-shadow duration-500 bg-[#F8F3EA] dark:bg-[#3A2A1F] ${
        isActive
          ? "border-2 border-[#C8792C] dark:border-[#F4D9A0]/70 shadow-[0_28px_65px_rgba(36,26,20,0.18)] dark:shadow-[0_28px_70px_rgba(0,0,0,0.45)]"
          : "border border-[#5B4632]/20 dark:border-[#F4D9A0]/20 shadow-[0_12px_32px_rgba(36,26,20,0.08)] cursor-pointer"
      }`}
    >
      {/* Top Row */}
      <div className="relative flex items-start justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-block rounded-full border border-[#5B4632]/20 bg-[#E8DCCB]/75 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#5B4632] dark:border-[#F4D9A0]/25 dark:bg-[#241A14]/70 dark:text-[#F4D9A0]">
            PRINCIPLE {principle.number}
          </span>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#5B4632] dark:text-[#E8DCCB]">
            {principle.title}
          </h3>
        </div>

        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#5B4632]/15 bg-[#E8DCCB]/60 text-[#5B4632] dark:border-[#F4D9A0]/20 dark:bg-[#241A14]/60 dark:text-[#F4D9A0]">
          <PrincipleVisual type={principle.visualType} isActive={isActive} />
        </div>
      </div>

      {/* Main Headline & Description with Subtle Stagger */}
      <div className="relative mt-6 space-y-3">
        <motion.p
          key={`${principle.id}-headline-${isActive}`}
          initial={
            reducedMotion || !isActive ? false : { opacity: 0, y: 10 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: MOTION_EASE }}
          className="font-[family-name:var(--font-display)] text-2xl font-extrabold leading-tight text-[#241A14] dark:text-[#F8F3EA] sm:text-3xl"
        >
          {principle.headline}
        </motion.p>

        <motion.p
          key={`${principle.id}-desc-${isActive}`}
          initial={
            reducedMotion || !isActive ? false : { opacity: 0, y: 10 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24, ease: MOTION_EASE }}
          className="text-sm leading-relaxed text-[#5B4632] dark:text-[#E8DCCB] sm:text-base"
        >
          {principle.description}
        </motion.p>
      </div>

      {/* Bottom Indicator Strip */}
      <div className="relative mt-6 flex items-center justify-between border-t border-[#5B4632]/15 dark:border-[#F4D9A0]/15 pt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6b5846] dark:text-[#b7a896]">
        <span>VYOM TECHNOLOGIEZ</span>
        <span className={isActive ? "text-[#C8792C] dark:text-[#F4D9A0]" : ""}>
          {principle.number} / 05
        </span>
      </div>
    </motion.article>
  );
}
