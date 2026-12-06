"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { type ServiceItem } from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

interface ServiceRadialCardProps {
  service: ServiceItem;
  isActive: boolean;
  onSelect: () => void;
  onExplore: (service: ServiceItem) => void;
}

export function ServiceRadialCard({
  service,
  isActive,
  onSelect,
  onExplore,
}: ServiceRadialCardProps) {
  return (
    <article
      onClick={() => {
        if (!isActive) onSelect();
      }}
      className={`group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-7 transition-all duration-300 select-none ${
        isActive
          ? "service-card-active-gradient border border-[#F4D9A0]/65 shadow-[0_28px_70px_rgba(18,12,8,0.45),inset_0_1px_0_rgba(244,217,160,0.35)]"
          : "glass-espresso hover:border-[#F4D9A0]/45 cursor-pointer"
      }`}
    >
      {/* Top Row: Large Minimal Icon + Number */}
      <div>
        <div className="flex items-start justify-between gap-4">
          <div
            className={`flex h-14 w-14 items-center justify-center rounded-2xl border transition-colors duration-300 ${
              isActive
                ? "border-[#F4D9A0]/50 bg-[#241A14]/35 text-[#F4D9A0]"
                : "border-[#F4D9A0]/20 bg-[#241A14]/60 text-[#C8792C]"
            }`}
          >
            <ServiceIcon name={service.icon} className="h-7 w-7" />
          </div>

          <div className="text-right">
            <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-[0.16em] text-[#F4D9A0]">
              {service.number}
            </span>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E8DCCB]/75">
              {service.accentLabel}
            </p>
          </div>
        </div>

        {/* Title & Short Description */}
        <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-bold leading-snug text-[#F8F3EA] sm:text-[1.35rem]">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#E8DCCB]">
          {service.summary}
        </p>
      </div>

      {/* Bottom CTA */}
      <div className="mt-6 border-t border-[#F4D9A0]/20 pt-4">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (!isActive) {
              onSelect();
            } else {
              onExplore(service);
            }
          }}
          className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] transition-all cursor-pointer ${
            isActive
              ? "text-[#F4D9A0] hover:gap-3"
              : "text-[#E8DCCB]/75 group-hover:text-[#F4D9A0]"
          }`}
        >
          <span>{isActive ? "Explore Service" : "Select Service"}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>
    </article>
  );
}
