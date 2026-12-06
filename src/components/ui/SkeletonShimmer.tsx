import React from "react";

interface SkeletonShimmerProps {
  className?: string;
}

export function SkeletonShimmer({ className = "h-48 w-full rounded-2xl" }: SkeletonShimmerProps) {
  return (
    <div
      aria-hidden="true"
      className={`skeleton-shimmer bg-[var(--bg-secondary)]/70 ${className}`}
    />
  );
}
