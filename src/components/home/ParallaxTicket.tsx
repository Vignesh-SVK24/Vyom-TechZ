"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { SITE_CONFIG } from "@/data/site";
import vyomEmblemImg from "../../../public/images/vyom-emblem.jpg";

export function ParallaxTicket() {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 220,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: 1000 }} className="w-full max-w-md mx-auto">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="glass-panel-strong relative overflow-hidden rounded-3xl border border-[#F4D9A0]/35 p-6 sm:p-7 shadow-[0_24px_60px_var(--glow-amber)]"
      >
        {/* Ticket Side Notches */}
        <div
          aria-hidden="true"
          className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-[var(--bg-primary)] border-r border-[var(--border-strong)]"
        />
        <div
          aria-hidden="true"
          className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-[var(--bg-primary)] border-l border-[var(--border-strong)]"
        />

        {/* Top Ticket Header */}
        <div className="flex items-center justify-between border-b border-dashed border-[var(--border-strong)] pb-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[var(--accent-gold)]">
              STUDIO PASS
            </p>
            <p className="mt-1 font-[family-name:var(--font-display)] text-base font-bold text-[var(--text-primary)]">
              {SITE_CONFIG.name}
            </p>
          </div>
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-[#F4D9A0]/45 bg-[#F8F3EA] shadow-sm">
            <Image
              src={vyomEmblemImg}
              alt="VYOM TECHNOLOGIEZ emblem"
              fill
              sizes="44px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Center Philosophy */}
        <div className="py-6">
          <p className="font-[family-name:var(--font-script)] text-2xl font-bold text-[#C8792C] dark:text-[#F4D9A0]">
            {SITE_CONFIG.tagline}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            &ldquo;{SITE_CONFIG.philosophy}&rdquo;
          </p>
        </div>

        {/* Bottom Ticket Stub */}
        <div className="flex items-center justify-between border-t border-dashed border-[var(--border-strong)] pt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
          <span>COIMBATORE, IN</span>
          <span>DIGITAL • AI • 3D</span>
        </div>
      </motion.div>
    </div>
  );
}
