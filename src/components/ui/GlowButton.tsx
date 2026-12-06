"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { SPRING_TACTILE } from "@/lib/motion";

interface BaseProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  ariaLabel?: string;
}

type ButtonProps = BaseProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
};

type LinkProps = BaseProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
};

const VARIANT_CLASSES: Record<NonNullable<BaseProps["variant"]>, string> = {
  primary:
    "bg-gradient-to-r from-[#C8792C] via-[#d98c3f] to-[#C8792C] text-white shadow-[0_10px_30px_rgba(200,121,44,0.35)] hover:shadow-[0_14px_38px_rgba(200,121,44,0.52)] border border-[#F4D9A0]/30",
  secondary:
    "glass-panel text-[var(--text-primary)] hover:border-[var(--accent-amber)] hover:shadow-[0_12px_32px_var(--glow-amber)]",
  ghost:
    "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]",
};

export function GlowButton(props: ButtonProps | LinkProps) {
  const {
    children,
    variant = "primary",
    className = "",
    ariaLabel,
  } = props;

  const sharedClasses = `relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8792C] disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`;

  if (props.href !== undefined) {
    if (props.external) {
      return (
        <motion.a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={SPRING_TACTILE}
          className={sharedClasses}
          onClick={props.onClick}
        >
          {children}
        </motion.a>
      );
    }

    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        transition={SPRING_TACTILE}
        className="inline-flex"
      >
        <Link
          href={props.href}
          aria-label={ariaLabel}
          className={sharedClasses}
          onClick={props.onClick}
        >
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={props.type ?? "button"}
      disabled={props.disabled}
      onClick={props.onClick}
      aria-label={ariaLabel}
      whileHover={props.disabled ? undefined : { scale: 1.02 }}
      whileTap={props.disabled ? undefined : { scale: 0.97 }}
      transition={SPRING_TACTILE}
      className={sharedClasses}
    >
      {children}
    </motion.button>
  );
}
