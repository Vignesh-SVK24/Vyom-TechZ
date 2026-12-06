"use client";

import React from "react";
import { motion } from "motion/react";
import { MOTION_EASE } from "@/lib/motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  strong?: boolean;
}

export function GlassCard({
  children,
  className = "",
  hoverable = false,
  strong = false,
}: GlassCardProps) {
  const baseClass = strong ? "glass-panel-strong" : "glass-panel";

  if (!hoverable) {
    return (
      <div className={`${baseClass} rounded-2xl ${className}`}>{children}</div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -5, transition: { duration: 0.28, ease: MOTION_EASE } }}
      className={`${baseClass} group relative rounded-2xl transition-shadow duration-300 hover:shadow-[0_24px_60px_var(--glow-amber)] ${className}`}
    >
      {children}
    </motion.div>
  );
}
