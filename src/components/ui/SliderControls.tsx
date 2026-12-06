"use client";

import React from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { motion } from "motion/react";
import { SPRING_TACTILE } from "@/lib/motion";

interface SliderControlsProps {
  onPrev: () => void;
  onNext: () => void;
  isPlaying?: boolean;
  onTogglePlay?: () => void;
  prevLabel?: string;
  nextLabel?: string;
  playLabel?: string;
  pauseLabel?: string;
  className?: string;
}

export function SliderControls({
  onPrev,
  onNext,
  isPlaying,
  onTogglePlay,
  prevLabel = "Previous slide",
  nextLabel = "Next slide",
  playLabel = "Resume autoplay",
  pauseLabel = "Pause autoplay",
  className = "",
}: SliderControlsProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <motion.button
        type="button"
        onClick={onPrev}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        transition={SPRING_TACTILE}
        aria-label={prevLabel}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--sec-border)] bg-[var(--sec-surface)] text-[var(--sec-text)] transition-colors hover:border-[#C8792C] hover:shadow-[0_6px_20px_var(--glow-amber)] cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
      </motion.button>

      {onTogglePlay !== undefined && isPlaying !== undefined && (
        <motion.button
          type="button"
          onClick={onTogglePlay}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={SPRING_TACTILE}
          aria-label={isPlaying ? pauseLabel : playLabel}
          aria-pressed={isPlaying}
          title={isPlaying ? pauseLabel : playLabel}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--sec-border)] bg-[var(--sec-surface)] text-[var(--sec-accent)] transition-colors hover:border-[#C8792C] hover:shadow-[0_6px_20px_var(--glow-amber)] cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="h-4 w-4 translate-x-0.5" />
          )}
        </motion.button>
      )}

      <motion.button
        type="button"
        onClick={onNext}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        transition={SPRING_TACTILE}
        aria-label={nextLabel}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--sec-border)] bg-[var(--sec-surface)] text-[var(--sec-text)] transition-colors hover:border-[#C8792C] hover:shadow-[0_6px_20px_var(--glow-amber)] cursor-pointer"
      >
        <ArrowRight className="h-4 w-4" />
      </motion.button>
    </div>
  );
}
