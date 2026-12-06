"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { GlowButton } from "@/components/ui/GlowButton";
import { CopyButton } from "@/components/ui/CopyButton";
import { MOTION_EASE, maskRiseVariants } from "@/lib/motion";

const CONTACT_SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  "Other",
];

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  website: string;
}

export function ContactContent() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<ContactFormState>(() => ({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: searchParams.get("service") || CONTACT_SERVICE_OPTIONS[0],
    budget: "",
    timeline: "",
    message: "",
    website: "",
  }));

  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormState, string>>
  >({});
  const [shakeKey, setShakeKey] = useState(0);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "delivered" | "unconfigured" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const validateField = (
    field: keyof ContactFormState,
    value: string
  ): string | undefined => {
    switch (field) {
      case "name":
        return value.trim().length < 2 ? "Please enter your full name." : undefined;
      case "email":
        return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          ? "Please enter a valid email address."
          : undefined;
      case "phone":
        return value.trim().length < 7
          ? "Please enter a valid phone number."
          : undefined;
      case "message":
        return value.trim().length < 10
          ? "Please describe your project (at least 10 characters)."
          : undefined;
      default:
        return undefined;
    }
  };

  const handleChange = (field: keyof ContactFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {
      name: validateField("name", form.name),
      email: validateField("email", form.email),
      phone: validateField("phone", form.phone),
      message: validateField("message", form.message),
    };

    if (Object.values(nextErrors).some(Boolean)) {
      setErrors(nextErrors);
      setShakeKey((k) => k + 1);
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.status === 404 || res.status === 405) {
        setStatus("unconfigured");
        setStatusMessage(
          "Static hosting mode: please send your inquiry directly via your email client below."
        );
        return;
      }

      const data = await res.json();

      if (res.ok && data.delivered) {
        setStatus("delivered");
        setStatusMessage(
          "Thank you! Your inquiry has been received by our team."
        );
      } else if (data.unconfigured) {
        setStatus("unconfigured");
        setStatusMessage(
          data.message ||
            "Direct email/webhook delivery is not yet configured on this server."
        );
      } else {
        setStatus("error");
        setStatusMessage(data.error || "Unable to send inquiry right now.");
      }
    } catch {
      setStatus("error");
      setStatusMessage("Network error. Please use the direct email option below.");
    }
  };

  const mailtoHref = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    `Project Inquiry: ${form.service} — ${form.name || "New Client"}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nCompany: ${
      form.company || "N/A"
    }\nService: ${form.service}\nBudget: ${form.budget || "N/A"}\nTimeline: ${
      form.timeline || "N/A"
    }\n\nProject Description:\n${form.message}`
  )}`;

  const activeSocials = SITE_CONFIG.socials.filter((s) => Boolean(s.href));

  return (
    <div>
      {/* SECTION 01 & 03 — SPLIT-SCREEN CONTACT HERO + GLASSMORPHISM INQUIRY FORM */}
      <section className="section-hero relative overflow-hidden px-4 pb-20 pt-28 sm:px-6 sm:pb-24 sm:pt-36 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-12">
          {/* Left: Heading & Contact Summary */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <motion.span
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: MOTION_EASE }}
              className="inline-block text-xs font-bold uppercase tracking-[0.26em] text-[#F4D9A0]"
            >
              GET IN TOUCH
            </motion.span>

            <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-[#F8F3EA] sm:text-5xl leading-[1.04]">
              <span className="block overflow-hidden">
                <motion.span
                  variants={maskRiseVariants}
                  initial="hidden"
                  animate="visible"
                  custom={0.1}
                  className="inline-block"
                >
                  Let&apos;s Turn Your Idea Into{" "}
                  <span className="text-[#F4D9A0]">Reality.</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26, ease: MOTION_EASE }}
              className="text-base leading-relaxed text-[#E8DCCB] sm:text-lg"
            >
              Have a project in mind or exploring a new possibility? We&apos;d
              love to understand your vision and help you take the next step.
            </motion.p>

            <div className="space-y-4 border-t border-[#F4D9A0]/20 pt-6">
              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-[#F4D9A0]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8DCCB]/75">
                    Email
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F8F3EA]">
                    {SITE_CONFIG.contact.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#F4D9A0]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8DCCB]/75">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F8F3EA]">
                    {SITE_CONFIG.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Premium Glassmorphism Inquiry Form */}
          <div id="inquiry-form" className="scroll-mt-28 lg:col-span-7">
            <motion.div
              key={shakeKey}
              animate={shakeKey > 0 ? { x: [0, -8, 8, -5, 5, 0] } : undefined}
              transition={{ duration: 0.4 }}
              className="rounded-3xl border border-[#F4D9A0]/35 bg-[#241A14]/75 p-7 shadow-[0_28px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-9"
            >
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#F8F3EA]">
                Project Inquiry
              </h2>
              <p className="mt-1 text-xs text-[#E8DCCB]/75">
                Fields marked with * are required.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => handleChange("website", e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E8DCCB]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#F4D9A0]/20 bg-[#3A2A1F]/70 px-4 py-3 text-sm text-[#F8F3EA] placeholder:text-[#E8DCCB]/50 focus:border-[#C8792C] focus:outline-none"
                      placeholder="Your full name"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E8DCCB]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#F4D9A0]/20 bg-[#3A2A1F]/70 px-4 py-3 text-sm text-[#F8F3EA] placeholder:text-[#E8DCCB]/50 focus:border-[#C8792C] focus:outline-none"
                      placeholder="you@company.com"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E8DCCB]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#F4D9A0]/20 bg-[#3A2A1F]/70 px-4 py-3 text-sm text-[#F8F3EA] placeholder:text-[#E8DCCB]/50 focus:border-[#C8792C] focus:outline-none"
                      placeholder="+91 ..."
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E8DCCB]"
                    >
                      Company / Organization (Optional)
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => handleChange("company", e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#F4D9A0]/20 bg-[#3A2A1F]/70 px-4 py-3 text-sm text-[#F8F3EA] placeholder:text-[#E8DCCB]/50 focus:border-[#C8792C] focus:outline-none"
                      placeholder="Organization name"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div className="sm:col-span-1">
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E8DCCB]"
                    >
                      Service *
                    </label>
                    <select
                      id="contact-service"
                      value={form.service}
                      onChange={(e) => handleChange("service", e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#F4D9A0]/20 bg-[#2D2119] px-3 py-3 text-sm text-[#F8F3EA] focus:border-[#C8792C] focus:outline-none"
                    >
                      {CONTACT_SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E8DCCB]"
                    >
                      Budget (Optional)
                    </label>
                    <input
                      id="contact-budget"
                      type="text"
                      value={form.budget}
                      onChange={(e) => handleChange("budget", e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#F4D9A0]/20 bg-[#3A2A1F]/70 px-4 py-3 text-sm text-[#F8F3EA] placeholder:text-[#E8DCCB]/50 focus:border-[#C8792C] focus:outline-none"
                      placeholder="e.g. Flexible"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-timeline"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E8DCCB]"
                    >
                      Timeline (Optional)
                    </label>
                    <input
                      id="contact-timeline"
                      type="text"
                      value={form.timeline}
                      onChange={(e) => handleChange("timeline", e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#F4D9A0]/20 bg-[#3A2A1F]/70 px-4 py-3 text-sm text-[#F8F3EA] placeholder:text-[#E8DCCB]/50 focus:border-[#C8792C] focus:outline-none"
                      placeholder="e.g. 4–6 weeks"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E8DCCB]"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#F4D9A0]/20 bg-[#3A2A1F]/70 px-4 py-3 text-sm text-[#F8F3EA] placeholder:text-[#E8DCCB]/50 focus:border-[#C8792C] focus:outline-none"
                    placeholder="Tell us about your project, goals, or requirements..."
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                {status === "delivered" && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/15 p-4 text-sm text-emerald-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {status === "unconfigured" && (
                  <div className="space-y-3 rounded-xl border border-[#F4D9A0]/35 bg-[#C8792C]/15 p-4 text-sm text-[#F8F3EA]">
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F4D9A0]" />
                      <span>{statusMessage}</span>
                    </div>
                    <div className="pl-6">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#C8792C] px-4 py-1.5 text-xs font-semibold text-white"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Send via Email Client
                      </a>
                    </div>
                  </div>
                )}

                {status === "error" && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/15 p-4 text-sm text-rose-300">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                <GlowButton
                  type="submit"
                  variant="primary"
                  disabled={status === "submitting"}
                >
                  {status === "submitting" ? "Sending..." : "Send Inquiry"}
                  <Send className="h-4 w-4" />
                </GlowButton>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — CONTACT INFORMATION */}
      <section className="section-about border-t border-[var(--sec-border)] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-[var(--sec-border)] bg-[var(--sec-surface)]/55 p-7 space-y-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C8792C]/15 text-[#C8792C] dark:text-[#F4D9A0]">
              <Mail className="h-5 w-5" />
            </div>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--sec-text)]">
              Email Us
            </h3>
            <p className="text-sm font-medium text-[var(--sec-text-secondary)] break-all">
              {SITE_CONFIG.contact.email}
            </p>
            <CopyButton value={SITE_CONFIG.contact.email} label="Copy email" />
          </div>

          <div className="rounded-3xl border border-[var(--sec-border)] bg-[var(--sec-surface)]/55 p-7 space-y-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C8792C]/15 text-[#C8792C] dark:text-[#F4D9A0]">
              <Phone className="h-5 w-5" />
            </div>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--sec-text)]">
              Phone &amp; Socials
            </h3>
            <p className="text-sm text-[var(--sec-text-secondary)]">
              {SITE_CONFIG.contact.phone ||
                "Direct phone and social links will appear here once finalized."}
            </p>
            {activeSocials.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {activeSocials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[var(--sec-border)] px-3 py-1 text-xs"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-[var(--sec-border)] bg-[var(--sec-surface)]/55 p-7 space-y-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C8792C]/15 text-[#C8792C] dark:text-[#F4D9A0]">
              <MapPin className="h-5 w-5" />
            </div>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--sec-text)]">
              Studio Location
            </h3>
            <p className="text-sm font-medium text-[var(--sec-text-secondary)]">
              {SITE_CONFIG.location}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 04 — LOCATION */}
      <section className="section-careers border-t border-[var(--sec-border)] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.26em] text-[var(--sec-accent)]">
              COIMBATORE STUDIO
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--sec-text)]">
              Find Us in Coimbatore.
            </h2>
            <p className="text-base text-[var(--sec-text-secondary)]">
              {SITE_CONFIG.location} — Collaborating locally and globally.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--sec-border)] bg-[var(--sec-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--sec-text)]">
            <MapPin className="h-4 w-4 text-[#C8792C]" />
            Coimbatore, Tamil Nadu, India
          </span>
        </div>
      </section>

      {/* SECTION 05 — FINAL CTA */}
      <section className="section-contact border-t border-[var(--sec-border)] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="cta-brand-gradient rounded-3xl border border-[#F4D9A0]/35 px-6 py-14 text-center shadow-[0_24px_60px_rgba(36,26,20,0.25)] sm:px-12 sm:py-16">
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#F4D9A0]">
              VYOM TECHNOLOGIEZ
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold text-[#F8F3EA] sm:text-4xl">
              Every Great Project Starts With a Conversation.
            </h2>
            <div className="mt-7">
              <GlowButton
                href="#inquiry-form"
                variant="secondary"
                className="!border-[#F4D9A0] !bg-[#F4D9A0] !text-[#241A14] hover:!bg-[#F8F3EA]"
              >
                Send Your Inquiry
                <ArrowRight className="h-4 w-4" />
              </GlowButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
