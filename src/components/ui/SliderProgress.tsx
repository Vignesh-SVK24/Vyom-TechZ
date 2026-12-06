"use client";

import React from "react";

interface SliderProgressItem {
  id: string;
  label: string;
}

interface SliderProgressProps {
  items: SliderProgressItem[];
  activeIndex: number;
  onSelect: (index: number) => void;
  announcement?: string;
  showCounter?: boolean;
  className?: string;
}

export function SliderProgress({
  items,
  activeIndex,
  onSelect,
  announcement,
  showCounter = true,
  className = "",
}: SliderProgressProps) {
  const formatNum = (n: number) => String(n).padStart(2, "0");

  return (
    <div className={`flex flex-wrap items-center gap-4 ${className}`}>
      {showCounter && (
        <span className="font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.2em] text-[var(--sec-accent)]">
          {formatNum(activeIndex + 1)}{" "}
          <span className="text-[var(--sec-text-muted)]">
            / {formatNum(items.length)}
          </span>
        </span>
      )}

      <div
        role="tablist"
        aria-label="Slide indicators"
        className="flex items-center gap-2"
      >
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to ${item.label}`}
              onClick={() => onSelect(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? "w-8 bg-[#C8792C] shadow-[0_0_12px_rgba(200,121,44,0.5)]"
                  : "w-2.5 bg-[var(--border-strong)] hover:bg-[var(--accent-gold)]"
              }`}
            />
          );
        })}
      </div>

      {/* Screen-reader live announcement */}
      <span className="sr-only" aria-live="polite">
        {announcement ??
          `Showing ${activeIndex + 1} of ${items.length}: ${
            items[activeIndex]?.label ?? ""
          }`}
      </span>
    </div>
  );
}
