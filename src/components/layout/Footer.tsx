"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, MapPin, Mail } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { VyomLogo } from "@/components/brand/VyomLogo";
import { CopyButton } from "@/components/ui/CopyButton";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeSocials = SITE_CONFIG.socials.filter((s) => Boolean(s.href));

  return (
    <footer className="section-footer relative border-t border-[#5B4632]/60">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <VyomLogo />
            <p className="font-[family-name:var(--font-display)] text-lg font-medium text-[#F8F3EA]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#E8DCCB]/75">
              {SITE_CONFIG.philosophy}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5B4632] bg-[#3A2A1F] px-3 py-1.5 text-xs text-[#E8DCCB]">
                <MapPin className="h-3.5 w-3.5 text-[#F4D9A0]" />
                {SITE_CONFIG.location}
              </span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F4D9A0]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#E8DCCB]/85 transition-colors hover:text-[#F4D9A0]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F4D9A0]">
              Capabilities
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-sm text-[#E8DCCB]/85 transition-colors hover:text-[#F4D9A0]"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Connect Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F4D9A0]">
              Connect
            </h3>
            <div className="rounded-2xl border border-[#5B4632] bg-[#2D2119] p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs text-[#E8DCCB]/75">
                <Mail className="h-3.5 w-3.5 text-[#C8792C]" />
                <span>Inquiries &amp; Collaborations</span>
              </div>
              <p className="text-sm font-medium text-[#F8F3EA] break-all">
                {SITE_CONFIG.contact.email}
              </p>
              <div className="flex items-center gap-2">
                <CopyButton
                  value={SITE_CONFIG.contact.email}
                  label="Copy email"
                />
                <Link
                  href="/contact"
                  className="rounded-full bg-[#C8792C]/20 px-3 py-1.5 text-xs font-medium text-[#F4D9A0] transition-colors hover:bg-[#C8792C] hover:text-white"
                >
                  Contact Form
                </Link>
              </div>
            </div>

            {activeSocials.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {activeSocials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#5B4632] px-3 py-1 text-xs text-[#E8DCCB] hover:border-[#F4D9A0]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#E8DCCB]/65">
                Official social channels can be configured in{" "}
                <code className="text-[#F4D9A0]">site.ts</code>.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#5B4632]/70 pt-8 sm:flex-row">
          <p className="text-xs text-[#E8DCCB]/70">
            &copy; 2026 {SITE_CONFIG.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-full border border-[#5B4632] bg-[#3A2A1F] px-4 py-2 text-xs font-medium text-[#F4D9A0] transition-all hover:-translate-y-0.5 hover:border-[#F4D9A0] cursor-pointer"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
