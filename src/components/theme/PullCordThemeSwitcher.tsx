"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { SPRING_CORD } from "@/lib/motion";

export function PullCordThemeSwitcher() {
  const { theme, toggleTheme, mounted } = useTheme();
  const [isPulling, setIsPulling] = useState(false);
  const triggeredRef = useRef(false);

  const pullY = useMotionValue(0);
  const smoothY = useSpring(pullY, SPRING_CORD);
  const cordHeight = useTransform(smoothY, [0, 44], [26, 70]);

  const handleDrag = (_: unknown, info: { offset: { y: number } }) => {
    const clamped = Math.max(0, Math.min(44, info.offset.y));
    pullY.set(clamped);
    if (clamped >= 26 && !triggeredRef.current) {
      triggeredRef.current = true;
      toggleTheme();
    }
  };

  const handleDragEnd = () => {
    setIsPulling(false);
    triggeredRef.current = false;
    pullY.set(0);
  };

  const handleClick = () => {
    if (isPulling) return;
    pullY.set(24);
    toggleTheme();
    window.setTimeout(() => pullY.set(0), 160);
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* Ceiling / Navbar anchor grommet */}
      <div
        aria-hidden="true"
        className="h-1.5 w-3 rounded-full bg-[var(--border-strong)]"
      />

      {/* Elastic Cord */}
      <motion.div
        style={{ height: cordHeight }}
        className="w-[2px] bg-gradient-to-b from-[#5B4632] via-[#C8792C] to-[#F4D9A0]"
      />

      {/* Draggable & Keyboard-Accessible Switch Fob */}
      <motion.button
        type="button"
        drag="y"
        dragConstraints={{ top: 0, bottom: 44 }}
        dragElastic={0.18}
        onDragStart={() => {
          setIsPulling(true);
          triggeredRef.current = false;
        }}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        onClick={handleClick}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme (pull or press)`}
        title={`Pull or click to switch to ${theme === "dark" ? "Light" : "Dark"} mode`}
        className="group relative -mt-0.5 flex h-8 w-8 cursor-grab active:cursor-grabbing items-center justify-center rounded-full border border-[#F4D9A0]/50 bg-gradient-to-b from-[#5B4632] to-[#241A14] text-[#F4D9A0] shadow-[0_6px_18px_rgba(200,121,44,0.35)] transition-shadow hover:shadow-[0_0_20px_rgba(244,217,160,0.45)]"
      >
        {mounted ? (
          theme === "dark" ? (
            <Moon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12" />
          ) : (
            <Sun className="h-3.5 w-3.5 text-[#F4D9A0] transition-transform duration-300 group-hover:rotate-45" />
          )
        ) : (
          <span className="h-2.5 w-2.5 rounded-full bg-[#F4D9A0]/60" />
        )}
      </motion.button>
    </div>
  );
}
