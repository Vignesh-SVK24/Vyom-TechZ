import React from "react";
import Image from "next/image";
import vyomLogoImg from "../../../public/images/vyom-logo.jpg";

interface VyomLogoProps {
  compact?: boolean;
  className?: string;
}

export function VyomLogo({ compact = false, className = "" }: VyomLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-[#F4D9A0]/45 bg-[#F8F3EA] shadow-[0_6px_18px_rgba(200,121,44,0.28)]">
        <Image
          src={vyomLogoImg}
          alt="VYOM TECHNOLOGIEZ logo"
          fill
          sizes="40px"
          className="object-cover"
          priority
        />
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-[family-name:var(--font-display)] text-sm font-bold tracking-[0.22em] text-[var(--sec-text)]">
            VYOM
          </span>
          <span className="mt-0.5 text-[9px] font-semibold tracking-[0.34em] text-[var(--sec-accent)]">
            TECHNOLOGIEZ
          </span>
        </div>
      )}
    </div>
  );
}
