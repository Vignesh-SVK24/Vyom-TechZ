"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  FileCheck2,
  Layers,
  Mail,
  Send,
  Sparkles,
  Upload,
  Users,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import {
  CAREER_POSITIONS,
  EXPERIENCE_LEVELS,
  JOB_LISTINGS,
  WHY_JOIN_ITEMS,
} from "@/data/careers";
import { GlowButton } from "@/components/ui/GlowButton";
import { CopyButton } from "@/components/ui/CopyButton";
import { RevealBlock, WordReveal } from "@/components/motion/TextReveal";
import { MOTION_EASE, maskRiseVariants } from "@/lib/motion";

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTS = [".pdf", ".doc", ".docx"];

const WHY_ICONS = [Sparkles, BookOpen, Users, Layers] as const;

interface CareerFormState {
  name: string;
  email: string;
  phone: string;
  position: string;
  skills: string;
  experience: string;
  portfolio: string;
  linkedin: string;
  note: string;
  website: string;
}

export function CareersContent() {
  const [form, setForm] = useState<CareerFormState>({
    name: "",
    email: "",
    phone: "",
    position: CAREER_POSITIONS[0],
    skills: "",
    experience: EXPERIENCE_LEVELS[0],
    portfolio: "",
    linkedin: "",
    note: "",
    website: "",
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string>("");
  const [errors, setErrors] = useState<
    Partial<Record<keyof CareerFormState, string>>
  >({});
  const [shakeKey, setShakeKey] = useState(0);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "delivered" | "unconfigured" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setFileError("");
    if (!file) {
      setResumeFile(null);
      return;
    }
    const lower = file.name.toLowerCase();
    if (!ALLOWED_EXTS.some((ext) => lower.endsWith(ext))) {
      setFileError("Please upload a PDF, DOC, or DOCX file.");
      setResumeFile(null);
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setFileError("File size must be 5 MB or smaller.");
      setResumeFile(null);
      return;
    }
    setResumeFile(file);
  };

  const validate = () => {
    const next: Partial<Record<keyof CareerFormState, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (form.phone.trim().length < 7) {
      next.phone = "Please enter a valid phone number.";
    }
    if (form.skills.trim().length < 2) {
      next.skills = "Please list your relevant skills.";
    }
    if (form.note.trim().length < 10) {
      next.note = "Please share a short introduction (at least 10 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0 && !fileError;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setShakeKey((k) => k + 1);
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    try {
      const payload = new FormData();
      payload.append("name", form.name);
      payload.append("email", form.email);
      payload.append("phone", form.phone);
      payload.append("position", form.position);
      payload.append("skills", form.skills);
      payload.append("experience", form.experience);
      payload.append("portfolio", form.portfolio);
      payload.append("linkedin", form.linkedin);
      payload.append("note", form.note);
      payload.append("website", form.website);
      if (resumeFile) {
        payload.append("resume", resumeFile);
      }

      const res = await fetch("/api/careers", {
        method: "POST",
        body: payload,
      });

      if (res.status === 404 || res.status === 405) {
        setStatus("unconfigured");
        setStatusMessage(
          "Static hosting mode: please send your profile and resume directly via your email client below."
        );
        return;
      }

      const data = await res.json();

      if (res.ok && data.delivered) {
        setStatus("delivered");
        setStatusMessage(
          "Your profile has been received by our team. Thank you!"
        );
      } else if (data.unconfigured) {
        setStatus("unconfigured");
        setStatusMessage(
          data.message ||
            "Direct intake is not yet configured on this server. Please email your resume directly."
        );
      } else {
        setStatus("error");
        setStatusMessage(data.error || "Unable to submit right now.");
      }
    } catch {
      setStatus("error");
      setStatusMessage(
        "Network error while submitting. Please use the direct email option below."
      );
    }
  };

  const mailtoHref = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    `Career Profile: ${form.position} — ${form.name || "Applicant"}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nPosition: ${
      form.position
    }\nExperience: ${form.experience}\nSkills: ${form.skills}\nPortfolio: ${
      form.portfolio || "N/A"
    }\nLinkedIn: ${form.linkedin || "N/A"}\n\n${form.note}`
  )}`;

  return (
    <div>
      {/* SECTION 01 — CAREERS HERO */}
      <section className="section-hero relative overflow-hidden px-4 pb-20 pt-28 sm:px-6 sm:pb-24 sm:pt-36 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <motion.span
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: MOTION_EASE }}
            className="inline-block text-xs font-bold uppercase tracking-[0.26em] text-[#F4D9A0]"
          >
            CAREERS AT VYOM
          </motion.span>

          <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-[#F8F3EA] sm:text-5xl lg:text-6xl leading-[1.04]">
            <span className="block overflow-hidden">
              <motion.span
                variants={maskRiseVariants}
                initial="hidden"
                animate="visible"
                custom={0.1}
                className="inline-block"
              >
                Build What&apos;s Next{" "}
                <span className="text-[#F4D9A0]">With Us.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26, ease: MOTION_EASE }}
            className="max-w-2xl text-base leading-relaxed text-[#E8DCCB] sm:text-lg"
          >
            Be part of a journey driven by curiosity, creativity, and
            technology. Explore opportunities to learn, contribute, and create
            meaningful digital experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36, ease: MOTION_EASE }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <GlowButton href="#opportunities" variant="primary">
              Explore Opportunities
              <ArrowDown className="h-4 w-4" />
            </GlowButton>
            <GlowButton
              href="#apply-form"
              variant="secondary"
              className="!border-[#F4D9A0]/40 !bg-[#241A14]/70 !text-[#F8F3EA] hover:!border-[#F4D9A0]"
            >
              Send Your Profile
              <ArrowRight className="h-4 w-4" />
            </GlowButton>
          </motion.div>
        </div>
      </section>

      {/* SECTION 02 — WHY JOIN US? */}
      <section className="section-about border-t border-[var(--sec-border)] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="max-w-2xl space-y-3">
            <RevealBlock>
              <span className="text-xs font-bold uppercase tracking-[0.26em] text-[var(--sec-accent)]">
                WHY JOIN US
              </span>
            </RevealBlock>
            <WordReveal
              text="More Than Just a Workplace."
              as="h2"
              className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--sec-text)] sm:text-4xl"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_JOIN_ITEMS.map((item, idx) => {
              const Icon = WHY_ICONS[idx];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: MOTION_EASE,
                  }}
                  className="rounded-3xl border border-[var(--sec-border)] bg-[var(--sec-surface)]/55 p-6 space-y-4 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--sec-border)] bg-[var(--sec-bg)] text-[#C8792C] dark:text-[#F4D9A0]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--sec-text)]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--sec-text-secondary)]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03 — OPPORTUNITIES */}
      <section
        id="opportunities"
        className="section-careers scroll-mt-24 border-t border-[var(--sec-border)] px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.26em] text-[var(--sec-accent)]">
                OPPORTUNITIES
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--sec-text)]">
                Open Positions
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--sec-border)] bg-[var(--sec-surface)] px-4 py-1.5 text-xs font-semibold text-[var(--sec-text-secondary)]">
              <Briefcase className="h-3.5 w-3.5 text-[#C8792C]" />
              {JOB_LISTINGS.length} Active
            </span>
          </div>

          {JOB_LISTINGS.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {JOB_LISTINGS.map((job) => (
                <div
                  key={job.id}
                  className="rounded-3xl border border-[var(--sec-border)] bg-[var(--sec-surface)] p-7 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--sec-accent)]">
                      {job.department}
                    </span>
                    <span className="text-xs text-[var(--sec-text-muted)]">
                      {job.arrangement} • {job.type}
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--sec-text)]">
                    {job.title}
                  </h3>
                  <p className="text-sm text-[var(--sec-text-secondary)]">
                    {job.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {job.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[var(--sec-border)] bg-[var(--sec-bg)] px-2.5 py-1 text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <GlowButton
                    href="#apply-form"
                    variant="primary"
                    onClick={() =>
                      setForm((prev) => ({ ...prev, position: job.title }))
                    }
                  >
                    Apply Now
                  </GlowButton>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-[var(--sec-border)] bg-[var(--sec-surface)] p-8 sm:p-12 text-center space-y-5">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--sec-border)] bg-[var(--sec-bg)] text-[#C8792C] dark:text-[#F4D9A0]">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--sec-text)]">
                No Current Openings
              </h3>
              <p className="mx-auto max-w-xl text-sm leading-relaxed text-[var(--sec-text-secondary)] sm:text-base">
                We don&apos;t have any active positions at the moment, but
                we&apos;re always interested in connecting with passionate
                individuals.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <GlowButton href="#apply-form" variant="primary">
                  Submit Your Profile
                  <ArrowDown className="h-4 w-4" />
                </GlowButton>
                <CopyButton
                  value={SITE_CONFIG.contact.email}
                  label="Copy email"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 04 — APPLICATION FORM */}
      <section
        id="apply-form"
        className="section-about scroll-mt-24 border-t border-[var(--sec-border)] px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 space-y-3 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.26em] text-[var(--sec-accent)]">
              SUBMIT YOUR PROFILE
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--sec-text)] sm:text-4xl">
              Share Your Skills &amp; Interest.
            </h2>
          </div>

          <motion.div
            key={shakeKey}
            animate={shakeKey > 0 ? { x: [0, -8, 8, -5, 5, 0] } : undefined}
            transition={{ duration: 0.4 }}
            className="rounded-3xl border border-[var(--sec-border)] bg-[#FFFFFF] p-7 shadow-[0_20px_50px_rgba(36,26,20,0.08)] sm:p-10 dark:bg-[#3A2A1F]"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="career-name"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--sec-text-secondary)]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="career-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    className="mt-2 w-full rounded-xl border border-[var(--sec-border)] bg-[var(--sec-bg)] px-4 py-3 text-sm text-[var(--sec-text)] focus:border-[#C8792C] focus:outline-none"
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-500">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="career-email"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--sec-text-secondary)]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="career-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    className="mt-2 w-full rounded-xl border border-[var(--sec-border)] bg-[var(--sec-bg)] px-4 py-3 text-sm text-[var(--sec-text)] focus:border-[#C8792C] focus:outline-none"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-500">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="career-phone"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--sec-text-secondary)]"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="career-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => {
                      setForm({ ...form, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    className="mt-2 w-full rounded-xl border border-[var(--sec-border)] bg-[var(--sec-bg)] px-4 py-3 text-sm text-[var(--sec-text)] focus:border-[#C8792C] focus:outline-none"
                    placeholder="+91 ..."
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-rose-500">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="career-position"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--sec-text-secondary)]"
                  >
                    Position Interested In *
                  </label>
                  <select
                    id="career-position"
                    value={form.position}
                    onChange={(e) =>
                      setForm({ ...form, position: e.target.value })
                    }
                    className="mt-2 w-full rounded-xl border border-[var(--sec-border)] bg-[var(--sec-bg)] px-4 py-3 text-sm text-[var(--sec-text)] focus:border-[#C8792C] focus:outline-none"
                  >
                    {CAREER_POSITIONS.map((pos) => (
                      <option key={pos} value={pos}>
                        {pos}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="career-skills"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--sec-text-secondary)]"
                  >
                    Relevant Skills *
                  </label>
                  <input
                    id="career-skills"
                    type="text"
                    required
                    value={form.skills}
                    onChange={(e) => {
                      setForm({ ...form, skills: e.target.value });
                      if (errors.skills) setErrors({ ...errors, skills: undefined });
                    }}
                    className="mt-2 w-full rounded-xl border border-[var(--sec-border)] bg-[var(--sec-bg)] px-4 py-3 text-sm text-[var(--sec-text)] focus:border-[#C8792C] focus:outline-none"
                    placeholder="e.g. React, TypeScript, UI/UX, AI"
                  />
                  {errors.skills && (
                    <p className="mt-1.5 text-xs text-rose-500">{errors.skills}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="career-experience"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--sec-text-secondary)]"
                  >
                    Experience Level
                  </label>
                  <select
                    id="career-experience"
                    value={form.experience}
                    onChange={(e) =>
                      setForm({ ...form, experience: e.target.value })
                    }
                    className="mt-2 w-full rounded-xl border border-[var(--sec-border)] bg-[var(--sec-bg)] px-4 py-3 text-sm text-[var(--sec-text)] focus:border-[#C8792C] focus:outline-none"
                  >
                    {EXPERIENCE_LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="career-portfolio"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--sec-text-secondary)]"
                  >
                    Portfolio URL (Optional)
                  </label>
                  <input
                    id="career-portfolio"
                    type="url"
                    value={form.portfolio}
                    onChange={(e) =>
                      setForm({ ...form, portfolio: e.target.value })
                    }
                    className="mt-2 w-full rounded-xl border border-[var(--sec-border)] bg-[var(--sec-bg)] px-4 py-3 text-sm text-[var(--sec-text)] focus:border-[#C8792C] focus:outline-none"
                    placeholder="https://..."
                  />
                </div>

                <div>
                  <label
                    htmlFor="career-linkedin"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--sec-text-secondary)]"
                  >
                    LinkedIn URL (Optional)
                  </label>
                  <input
                    id="career-linkedin"
                    type="url"
                    value={form.linkedin}
                    onChange={(e) =>
                      setForm({ ...form, linkedin: e.target.value })
                    }
                    className="mt-2 w-full rounded-xl border border-[var(--sec-border)] bg-[var(--sec-bg)] px-4 py-3 text-sm text-[var(--sec-text)] focus:border-[#C8792C] focus:outline-none"
                    placeholder="https://linkedin.com/in/..."
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="career-resume"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--sec-text-secondary)]"
                >
                  Resume Upload (PDF, DOC, DOCX • Max 5 MB)
                </label>
                <label
                  htmlFor="career-resume"
                  className="mt-2 flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-[#C8792C]/45 bg-[var(--sec-bg)] px-4 py-3.5 text-xs text-[var(--sec-text-secondary)] transition-colors hover:border-[#C8792C]"
                >
                  <span className="flex items-center gap-2 truncate">
                    {resumeFile ? (
                      <>
                        <FileCheck2 className="h-4 w-4 text-emerald-600" />
                        <span className="font-medium text-[var(--sec-text)]">
                          {resumeFile.name} (
                          {(resumeFile.size / (1024 * 1024)).toFixed(2)} MB)
                        </span>
                      </>
                    ) : (
                      "Choose PDF, DOC, or DOCX file"
                    )}
                  </span>
                  <Upload className="h-4 w-4 shrink-0 text-[#C8792C]" />
                </label>
                <input
                  id="career-resume"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                />
                {fileError && (
                  <p className="mt-1.5 text-xs text-rose-500">{fileError}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="career-note"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--sec-text-secondary)]"
                >
                  Additional Message *
                </label>
                <textarea
                  id="career-note"
                  rows={4}
                  required
                  value={form.note}
                  onChange={(e) => {
                    setForm({ ...form, note: e.target.value });
                    if (errors.note) setErrors({ ...errors, note: undefined });
                  }}
                  className="mt-2 w-full rounded-xl border border-[var(--sec-border)] bg-[var(--sec-bg)] px-4 py-3 text-sm text-[var(--sec-text)] focus:border-[#C8792C] focus:outline-none"
                  placeholder="Tell us what excites you about technology and what you'd love to build..."
                />
                {errors.note && (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.note}</p>
                )}
              </div>

              {status === "delivered" && (
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {status === "unconfigured" && (
                <div className="space-y-3 rounded-xl border border-[#C8792C]/40 bg-[#C8792C]/10 p-4 text-sm text-[var(--sec-text)]">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C8792C]" />
                    <span>{statusMessage}</span>
                  </div>
                  <div className="pl-6">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#C8792C] px-4 py-1.5 text-xs font-semibold text-white"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Send Profile via Email Client
                    </a>
                  </div>
                </div>
              )}

              {status === "error" && (
                <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-600 dark:text-rose-300">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              <GlowButton
                type="submit"
                variant="primary"
                disabled={status === "submitting"}
              >
                {status === "submitting" ? "Submitting..." : "Submit Profile"}
                <Send className="h-4 w-4" />
              </GlowButton>
            </form>
          </motion.div>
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
              Your Next Opportunity Could Start Here.
            </h2>
            <div className="mt-7">
              <GlowButton
                href="#apply-form"
                variant="secondary"
                className="!border-[#F4D9A0] !bg-[#F4D9A0] !text-[#241A14] hover:!bg-[#F8F3EA]"
              >
                Send Your Profile
                <ArrowRight className="h-4 w-4" />
              </GlowButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
