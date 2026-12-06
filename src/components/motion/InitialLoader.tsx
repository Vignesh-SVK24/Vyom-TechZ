"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { VyomLogo } from "@/components/brand/VyomLogo";
import { MOTION_EASE } from "@/lib/motion";

export function InitialLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let showTimer: number | undefined;
    let hideTimer: number | undefined;

    try {
      const seen = sessionStorage.getItem("vyom-intro-seen");
      if (!seen) {
        showTimer = window.setTimeout(() => {
          setVisible(true);
        }, 0);
        hideTimer = window.setTimeout(() => {
          setVisible(false);
          sessionStorage.setItem("vyom-intro-seen", "1");
        }, 850);
      }
    } catch {
      // Ignore sessionStorage restrictions
    }

    return () => {
      if (showTimer) window.clearTimeout(showTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="vyom-initial-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.5, ease: MOTION_EASE }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#241A14] text-white"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: MOTION_EASE }}
            className="flex flex-col items-center gap-4"
          >
            <VyomLogo />
            <p className="text-xs tracking-[0.28em] uppercase text-[#F4D9A0]/80">
              Imagine Beyond Limits.
            </p>
            <div className="h-0.5 w-32 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.75, ease: MOTION_EASE }}
                className="h-full w-full bg-gradient-to-r from-[#C8792C] to-[#F4D9A0]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
