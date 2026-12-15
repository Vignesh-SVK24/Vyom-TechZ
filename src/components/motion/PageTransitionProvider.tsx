"use client";

import React, {
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import vyomLogoImg from "../../../public/images/vyom-logo.jpg";

type TransitionPhase = "idle" | "entering" | "holding" | "exiting";

const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const;

function PageTransitionInner() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const prefersReducedMotion = useReducedMotion() ?? false;

  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const isTransitioningRef = useRef(false);
  const pendingRouteRef = useRef<string | null>(null);
  const timersRef = useRef<number[]>([]);

  const currentFullUrl = `${pathname}${
    searchParams?.toString() ? `?${searchParams.toString()}` : ""
  }`;
  const currentUrlRef = useRef(currentFullUrl);
  useEffect(() => {
    currentUrlRef.current = currentFullUrl;
  }, [currentFullUrl]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const scheduleTimer = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const finishExit = useCallback(() => {
    setPhase("exiting");
    scheduleTimer(() => {
      setPhase("idle");
      isTransitioningRef.current = false;
      pendingRouteRef.current = null;
    }, 460);
  }, [scheduleTimer]);

  // Complete exit once the destination route has rendered behind the curtain
  useEffect(() => {
    if (
      phase === "holding" &&
      pendingRouteRef.current !== null &&
      currentFullUrl === pendingRouteRef.current
    ) {
      const t = window.setTimeout(() => {
        finishExit();
      }, 180);
      return () => window.clearTimeout(t);
    }
  }, [phase, currentFullUrl, finishExit]);

  // Capture-phase interceptor for all internal Next.js <Link> / <a> clicks
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (prefersReducedMotion) return;
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;
      if (
        anchor.getAttribute("target") === "_blank" ||
        anchor.hasAttribute("download") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("javascript:") ||
        href.startsWith("#")
      ) {
        return;
      }

      let resolved: URL;
      try {
        resolved = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }

      if (resolved.origin !== window.location.origin) return;

      // Normalize basePath (e.g. /Vyom-TechZ on GitHub Pages) for App Router comparison & push
      let normalizedPath = resolved.pathname;
      if (
        normalizedPath.startsWith("/Vyom-TechZ") &&
        !pathname.startsWith("/Vyom-TechZ")
      ) {
        normalizedPath = normalizedPath.slice("/Vyom-TechZ".length) || "/";
      }

      const targetPathAndQuery = `${normalizedPath}${resolved.search}`;
      // Skip same-page hash scrolling
      if (targetPathAndQuery === currentUrlRef.current) return;

      // Prevent duplicate transitions on rapid repeated clicks
      if (isTransitioningRef.current) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      e.preventDefault();
      e.stopPropagation();

      isTransitioningRef.current = true;
      pendingRouteRef.current = `${targetPathAndQuery}`;
      clearAllTimers();
      setPhase("entering");

      // Stage 1 -> Stage 3: Switch route once curtain covers the viewport
      scheduleTimer(() => {
        setPhase("holding");
        try {
          router.push(`${targetPathAndQuery}${resolved.hash}`);
        } catch {
          // Restore interface safely if navigation fails
          finishExit();
        }
      }, 380);

      // Fail-safe ceiling so the curtain can never get stuck
      scheduleTimer(() => {
        if (isTransitioningRef.current) {
          finishExit();
        }
      }, 1450);
    };

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
    };
  }, [prefersReducedMotion, pathname, router, clearAllTimers, scheduleTimer, finishExit]);

  // Browser back / forward upward reveal
  useEffect(() => {
    const handlePopState = () => {
      if (prefersReducedMotion || isTransitioningRef.current) return;
      isTransitioningRef.current = true;
      pendingRouteRef.current = null;
      clearAllTimers();
      setPhase("holding");
      scheduleTimer(() => {
        finishExit();
      }, 220);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [prefersReducedMotion, clearAllTimers, scheduleTimer, finishExit]);

  // Cleanup all timers on unmount
  useEffect(() => clearAllTimers, [clearAllTimers]);

  const isVisible = phase !== "idle";

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="vyom-page-curtain"
          aria-hidden="true"
          initial={{ y: "100%" }}
          animate={{
            y: phase === "exiting" ? "-100%" : "0%",
          }}
          transition={{
            duration: phase === "exiting" ? 0.45 : 0.38,
            ease: CURTAIN_EASE,
          }}
          style={{
            background:
              "linear-gradient(165deg, #241A14 0%, #2D2119 68%, #5B4632 100%)",
          }}
          className="fixed inset-0 z-[95] flex flex-col items-center justify-center overflow-hidden select-none"
        >
          {/* Narrow Golden Amber Top & Bottom Edge Highlights */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C8792C] to-transparent opacity-80" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#F4D9A0]/50 to-transparent" />

          {/* Restrained Champagne Gold Light Sweep */}
          <motion.div
            initial={{ x: "-120%", opacity: 0 }}
            animate={{ x: "120%", opacity: [0, 0.35, 0] }}
            transition={{ duration: 0.75, delay: 0.12, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#F4D9A0]/15 to-transparent"
          />

          {/* Centered Brand Logo (Exact Supplied Asset, Original Proportions Preserved) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: phase === "exiting" ? 0.4 : 1,
              scale: phase === "exiting" ? 0.96 : 1,
            }}
            transition={{ duration: 0.26, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-4 px-6"
          >
            <div className="relative h-24 w-24 sm:h-28 sm:w-28 overflow-hidden rounded-2xl border border-[#F4D9A0]/45 bg-[#FFFAF0] p-1.5 shadow-[0_0_45px_rgba(244,217,160,0.22)]">
              <Image
                src={vyomLogoImg}
                alt="VYOM TECHNOLOGIEZ"
                fill
                sizes="112px"
                className="object-contain"
                priority
              />
            </div>

            <span className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#F4D9A0]/90">
              Imagine Beyond Limits.
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function PageTransitionProvider() {
  return (
    <Suspense fallback={null}>
      <PageTransitionInner />
    </Suspense>
  );
}
