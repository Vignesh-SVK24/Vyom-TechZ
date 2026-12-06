import type { Transition, Variants } from "motion/react";

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_TRANSITION: Transition = {
  duration: 0.65,
  ease: MOTION_EASE,
};

export const SPRING_TACTILE: Transition = {
  type: "spring",
  stiffness: 340,
  damping: 26,
  mass: 0.9,
};

export const SPRING_CORD: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 16,
  mass: 1.1,
};

export const maskRiseVariants: Variants = {
  hidden: {
    y: "105%",
    opacity: 0,
  },
  visible: (delay = 0) => ({
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.85,
      delay,
      ease: MOTION_EASE,
    },
  }),
};

export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: MOTION_EASE,
    },
  }),
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};
