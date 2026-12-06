import React from "react";
import { ArrowLeft } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] items-center justify-center px-4 py-16">
      <GlassCard strong className="max-w-lg p-8 text-center sm:p-10 space-y-5">
        <span className="text-xs font-bold uppercase tracking-[0.26em] text-[var(--accent-gold)]">
          404 • PAGE NOT FOUND
        </span>
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Beyond the Map.
        </h1>
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="pt-2">
          <GlowButton href="/" variant="primary">
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </GlowButton>
        </div>
      </GlassCard>
    </div>
  );
}
