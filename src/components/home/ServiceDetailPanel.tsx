"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2, Layers, X } from "lucide-react";
import { type ServiceItem } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { GlowButton } from "@/components/ui/GlowButton";
import { MOTION_EASE } from "@/lib/motion";

interface ServiceDetailPanelProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export function ServiceDetailPanel({
  service,
  onClose,
}: ServiceDetailPanelProps) {
  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [service, onClose]);

  const relatedProjects = service
    ? PROJECTS.filter((p) => p.category === service.relatedProjectCategory)
    : [];

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-detail-title"
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.32, ease: MOTION_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-strong relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#F4D9A0]/40 p-6 sm:p-9"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close service details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-glass)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[#C8792C] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-4 pr-10">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#F4D9A0]/40 bg-gradient-to-br from-[#C8792C]/25 to-transparent text-[#C8792C] dark:text-[#F4D9A0]">
                <ServiceIcon name={service.icon} className="h-7 w-7" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                  {service.number} • {service.accentLabel}
                </span>
                <h2
                  id="service-detail-title"
                  className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
                >
                  {service.title}
                </h2>
              </div>
            </div>

            {/* Description */}
            <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)]">
              {service.description}
            </p>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              <strong className="text-[var(--text-primary)]">Ideal for:</strong>{" "}
              {service.idealFor}
            </p>

            {/* Capabilities */}
            <div className="mt-6 rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-primary)]/55 p-5">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                Key Capabilities
              </h3>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {service.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2 text-sm text-[var(--text-primary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8792C]" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Related Blueprints (if available) */}
            {relatedProjects.length > 0 && (
              <div className="mt-6 space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                  Related Studio Blueprint
                </h3>
                {relatedProjects.map((proj) => (
                  <Link
                    key={proj.id}
                    href="/projects"
                    onClick={onClose}
                    className="flex items-center justify-between rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-elevated)] p-4 transition-colors hover:border-[#C8792C]"
                  >
                    <div className="flex items-center gap-3">
                      <Layers className="h-4 w-4 text-[#C8792C]" />
                      <div>
                        <p className="text-sm font-semibold text-[var(--text-primary)]">
                          {proj.title}
                        </p>
                        <p className="text-xs text-[var(--text-muted)]">
                          {proj.status} • {proj.techStack.slice(0, 3).join(", ")}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />
                  </Link>
                ))}
              </div>
            )}

            {/* Actions */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-5">
              <Link
                href={`/services#${service.slug}`}
                onClick={onClose}
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                View on Services Page
              </Link>
              <GlowButton
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                variant="primary"
                onClick={onClose}
              >
                Start an Inquiry
                <ArrowRight className="h-4 w-4" />
              </GlowButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
