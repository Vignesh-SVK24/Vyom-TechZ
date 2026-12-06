"use client";

import React from "react";
import { motion } from "motion/react";
import { MOTION_EASE, fadeUpVariants } from "@/lib/motion";

interface WordRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
}

export function WordReveal({
  text,
  className = "",
  as: Tag = "h2",
  delay = 0,
}: WordRevealProps) {
  const words = text.split(" ");

  return (
    <Tag className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            initial={{ y: "105%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: 0.72,
              delay: delay + index * 0.055,
              ease: MOTION_EASE,
            }}
            className="inline-block"
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function RevealBlock({
  children,
  className = "",
  delay = 0,
}: RevealBlockProps) {
  return (
    <motion.div
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      custom={delay}
      className={className}
    >
      {children}
    </motion.div>
  );
}
