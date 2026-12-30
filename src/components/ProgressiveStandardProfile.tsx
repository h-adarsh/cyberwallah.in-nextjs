"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  ChevronDown,
  ClipboardCheck,
  ExternalLink,
  FileText,
  Layers,
  Workflow,
} from "lucide-react";
import StandardChecklist from "@/components/StandardChecklist";
import { PrimaryCtaLink } from "@/components/ui/Button";
import type { SecurityStandard } from "@/data/standards";
import type { DisclosureLevel, StandardProfileData } from "@/data/standard-profiles";
import { CALLOUT_TONES, EYEBROW_PILL, SURFACES } from "@/lib/ui-tokens";

const LEVEL_OPTIONS: Array<{
  id: DisclosureLevel;
  label: string;
  hint: string;
}> = [
  {
    id: "beginner",
    label: "Level 1 · Beginner",
    hint: "Overview, simple analogy, purpose & who it applies to",
  },
  {
    id: "intermediate",
    label: "Level 2 · Intermediate",
    hint: "Core requirements, tailored workflow & real-world scenario",
  },
  {
    id: "professional",
    label: "Level 3 · Professional",
    hint: "Audit model, formal vs. illustrative evidence, impact & references",
  },
  {
    id: "all",
    label: "All Levels",
    hint: "View all 12 sections at once",
  },
];

export default function ProgressiveStandardProfile({
  standard,
  profile,
}: {
  standard: SecurityStandard;
  profile: StandardProfileData;
}) {
  const [level, setLevel] = useState<DisclosureLevel>("beginner");
  const [expandedCode, setExpandedCode] = useState<string | null>(
    profile.coreRequirements.accordions[0]?.code ?? null
  );

  const showBeginner = level === "beginner" || level === "all";
  const showIntermediate = level === "intermediate" || level === "all";
  const showProfessional = level === "professional" || level === "all";

  return (
    <div className="space-y-8">
      {/* Upfront Clarification Notice (e.g., ISO 14001 EMS vs Cybersecurity) */}
      {profile.upfrontNotice && (
        <div className={`${CALLOUT_TONES.amber} flex items-start gap-3 p-4 sm:p-5`}>
          <AlertTriangle
            className="mt-0.5 h-5 w-5 shrink-0 text-amber-300"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="font-sans text-sm font-semibold text-amber-200">
              {profile.upfrontNotice.title}
            </p>
            <p className="mt-1 font-sans text-xs leading-relaxed text-amber-100/90 sm:text-sm">
              {profile.upfrontNotice.body}
            </p>
          </div>
        </div>
      )}

      {/* Progressive Disclosure Level Selector */}
      <section
        aria-label="Reading depth selector"
        className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className={EYEBROW_PILL.cyan}>
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Progressive Disclosure
            </span>
            <h2 className="mt-2 font-sans text-lg font-semibold text-white">
              Choose Your Depth Level
            </h2>
          </div>
          <p className="font-sans text-xs text-slate-400">
            Start with Level 1 for plain English, or switch to Intermediate / Professional.
          </p>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {LEVEL_OPTIONS.map((opt) => {
            const active = level === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setLevel(opt.id)}
                className={`flex min-h-[44px] min-w-0 flex-col items-start rounded-xl border p-3.5 text-left transition ${
                  active
                    ? "border-cyan-400/60 bg-cyan-500/15 text-white"
                    : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                <span className="font-sans text-xs font-semibold">{opt.label}</span>
                <span className="mt-1 font-sans text-[11px] leading-snug text-slate-400">
                  {opt.hint}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* LEVEL 1 — BEGINNER (Sections 1–4) */}
      {showBeginner && (
        <div className="space-y-6">
          {/* 1. Overview */}
          <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
            <h2 className="font-sans text-xl font-bold text-white">1. Overview</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: "Official Name", value: profile.overview.officialName },
                { label: "Common Abbreviation", value: profile.overview.abbreviation },
                { label: "Issuing Authority", value: profile.overview.issuingAuthority },
                { label: "Latest Verified Edition", value: profile.overview.latestEdition },
                { label: "Classification", value: profile.overview.classification },
                {
                  label: "Jurisdiction & Industry",
                  value: profile.overview.jurisdictionAndIndustry,
                },
              ].map((item) => (
                <div key={item.label} className={`${SURFACES.nestedCard} min-w-0 p-3.5`}>
                  <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-1 font-sans text-sm font-medium text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
            <div className="pt-1">
              <a
                href={profile.overview.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 font-sans text-xs font-semibold text-cyan-300 hover:text-white"
              >
                <span>{profile.overview.officialLinkLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* 2. Understand It in Simple Words */}
          <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
            <h2 className="flex items-center gap-2 font-sans text-xl font-bold text-white">
              <BookOpen className="h-5 w-5 text-cyan-300" aria-hidden="true" />
              <span>2. Understand It in Simple Words</span>
            </h2>
            <p className="font-sans text-sm leading-relaxed text-slate-200 sm:text-base">
              {profile.simpleWords.summary}
            </p>
            {profile.simpleWords.extraParagraph && (
              <p className="font-sans text-sm leading-relaxed text-slate-300">
                {profile.simpleWords.extraParagraph}
              </p>
            )}
            <div className={`${CALLOUT_TONES.cyan} p-4`}>
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
                {profile.simpleWords.analogyTitle}
              </p>
              <p className="mt-1.5 font-sans text-sm leading-relaxed text-slate-100">
                {profile.simpleWords.analogyBody}
              </p>
            </div>
          </section>

          {/* 3. Why Does It Exist? */}
          <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
            <h2 className="font-sans text-xl font-bold text-white">
              3. Why Does It Exist?
            </h2>
            <p className="font-sans text-sm leading-relaxed text-slate-200">
              {profile.whyItExists.body}
            </p>
            {profile.whyItExists.crossLink && (
              <Link
                href={profile.whyItExists.crossLink.href}
                className="inline-flex min-h-[40px] items-center gap-1.5 font-sans text-xs font-semibold text-cyan-300 hover:text-white"
              >
                <span>{profile.whyItExists.crossLink.label}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </section>

          {/* 4. Who Does It Apply To? */}
          <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
            <h2 className="flex items-center gap-2 font-sans text-xl font-bold text-white">
              <Building2 className="h-5 w-5 text-cyan-300" aria-hidden="true" />
              <span>4. Who Does It Apply To?</span>
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className={`${SURFACES.nestedCard} min-w-0 p-4`}>
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  {profile.whoDoesItApplyTo.leftTitle}
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-slate-200">
                  {profile.whoDoesItApplyTo.leftBody}
                </p>
              </div>
              <div className={`${SURFACES.nestedCard} min-w-0 p-4`}>
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-indigo-300">
                  {profile.whoDoesItApplyTo.rightTitle}
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-slate-200">
                  {profile.whoDoesItApplyTo.rightBody}
                </p>
              </div>
            </div>
            {profile.whoDoesItApplyTo.cautionNote && (
              <div className={`${CALLOUT_TONES.amber} flex items-start gap-2.5 p-3.5`}>
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                  aria-hidden="true"
                />
                <p className="font-sans text-xs leading-relaxed text-amber-100">
                  {profile.whoDoesItApplyTo.cautionNote}
                </p>
              </div>
            )}
          </section>
        </div>
      )}

      {/* LEVEL 2 — INTERMEDIATE (Sections 5–7) */}
      {showIntermediate && (
        <div className="space-y-6">
          {/* 5. Core Principles and Requirements */}
          <section className={`${SURFACES.primaryCard} space-y-5 p-5 sm:p-6`}>
            <div>
              <h2 className="font-sans text-xl font-bold text-white">
                {profile.coreRequirements.heading}
              </h2>
              <p className="mt-1 font-sans text-sm text-slate-300">
                {profile.coreRequirements.intro}
              </p>
            </div>

            {profile.coreRequirements.accordions.length > 0 && (
              <div className="space-y-2">
                {profile.coreRequirements.accordions.map((item) => {
                  const open = expandedCode === item.code;
                  return (
                    <div key={item.code} className={`${SURFACES.nestedCard} overflow-hidden`}>
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setExpandedCode(open ? null : item.code)}
                        className="flex min-h-[44px] w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-white/[0.03]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="shrink-0 font-mono text-xs font-semibold text-cyan-300">
                            {item.code}
                          </span>
                          <span className="font-sans text-sm font-semibold text-white">
                            {item.title}
                          </span>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                            open ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {open && (
                        <div className="border-t border-white/[0.06] px-4 py-3 font-sans text-xs leading-relaxed text-slate-300 sm:text-sm">
                          {item.summary}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {profile.coreRequirements.cards.map((card) => (
                <div key={card.id} className={`${SURFACES.nestedCard} min-w-0 p-4`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-sans text-sm font-semibold text-white">
                      {card.title}
                    </h3>
                    {card.badge && (
                      <span className="font-sans text-[11px] font-semibold text-cyan-300">
                        {card.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-slate-300">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 6. How Does It Work? (Tailored Workflow) */}
          <section className={`${SURFACES.primaryCard} space-y-5 p-5 sm:p-6`}>
            <div>
              <h2 className="flex items-center gap-2 font-sans text-xl font-bold text-white">
                <Workflow className="h-5 w-5 text-cyan-300" aria-hidden="true" />
                <span>{profile.howItWorks.heading}</span>
              </h2>
              <p className="mt-1 font-sans text-sm text-slate-300">
                {profile.howItWorks.intro}
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {profile.howItWorks.steps.map((item) => (
                <div key={item.step} className={`${SURFACES.nestedCard} min-w-0 p-4`}>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-cyan-400/35 bg-cyan-500/15 font-mono text-xs font-bold text-cyan-200">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-sans text-sm font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-slate-300">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 7. Real-World Example */}
          <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
            <h2 className="font-sans text-xl font-bold text-white">
              7. Real-World Example
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {profile.realWorldExample.cards.map((item) => (
                <div key={item.title} className={`${SURFACES.nestedCard} min-w-0 p-4`}>
                  <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    {item.title}
                  </p>
                  <p className="mt-1.5 font-sans text-xs leading-relaxed text-slate-200 sm:text-sm">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* LEVEL 3 — PROFESSIONAL (Sections 8–10, 12) */}
      {showProfessional && (
        <div className="space-y-6">
          {/* 8. Audit and Assessment */}
          <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
            <h2 className="flex items-center gap-2 font-sans text-xl font-bold text-white">
              <Award className="h-5 w-5 text-cyan-300" aria-hidden="true" />
              <span>8. Audit and Assessment</span>
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className={`${SURFACES.nestedCard} min-w-0 p-4`}>
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  {profile.auditAndAssessment.leftTitle}
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-slate-200">
                  {profile.auditAndAssessment.leftBody}
                </p>
              </div>
              <div className={`${SURFACES.nestedCard} min-w-0 p-4`}>
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-indigo-300">
                  {profile.auditAndAssessment.rightTitle}
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-slate-200">
                  {profile.auditAndAssessment.rightBody}
                </p>
              </div>
            </div>
          </section>

          {/* 9. Documentation and Evidence */}
          <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
            <h2 className="flex items-center gap-2 font-sans text-xl font-bold text-white">
              <FileText className="h-5 w-5 text-cyan-300" aria-hidden="true" />
              <span>9. Documentation and Evidence</span>
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className={`${SURFACES.nestedCard} min-w-0 p-4`}>
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  {profile.documentationAndEvidence.requiredTitle}
                </p>
                <ul className="mt-2.5 space-y-1.5 font-sans text-xs leading-relaxed text-slate-200 sm:text-sm">
                  {profile.documentationAndEvidence.requiredItems.map((line) => (
                    <li key={line}>• {line}</li>
                  ))}
                </ul>
              </div>
              <div className={`${SURFACES.nestedCard} min-w-0 p-4`}>
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-300">
                  {profile.documentationAndEvidence.illustrativeTitle}
                </p>
                <ul className="mt-2.5 space-y-1.5 font-sans text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {profile.documentationAndEvidence.illustrativeItems.map((line) => (
                    <li key={line}>• {line}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 10. Consequences & Business Impact */}
          <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
            <h2 className="flex items-center gap-2 font-sans text-xl font-bold text-white">
              <AlertTriangle className="h-5 w-5 text-amber-300" aria-hidden="true" />
              <span>10. Consequences and Business Impact</span>
            </h2>
            <p className="font-sans text-sm leading-relaxed text-slate-200">
              {profile.consequencesAndImpact.body}
            </p>
          </section>

          {/* 12. Official References */}
          <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
            <h2 className="font-sans text-xl font-bold text-white">
              12. Official References &amp; Further Reading
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {profile.officialReferences.links.map((refLink) =>
                refLink.external ? (
                  <a
                    key={refLink.href}
                    href={refLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${SURFACES.nestedCard} flex min-w-0 items-center justify-between gap-2 p-4 transition hover:border-cyan-400/50`}
                  >
                    <div className="min-w-0">
                      <p className="font-sans text-sm font-semibold text-white">
                        {refLink.title}
                      </p>
                      <p className="font-sans text-xs text-slate-400">
                        {refLink.subtitle}
                      </p>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-cyan-300"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <Link
                    key={refLink.href}
                    href={refLink.href}
                    className={`${SURFACES.nestedCard} flex min-w-0 items-center justify-between gap-2 p-4 transition hover:border-cyan-400/50`}
                  >
                    <div className="min-w-0">
                      <p className="font-sans text-sm font-semibold text-white">
                        {refLink.title}
                      </p>
                      <p className="font-sans text-xs text-slate-400">
                        {refLink.subtitle}
                      </p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-cyan-300"
                      aria-hidden="true"
                    />
                  </Link>
                )
              )}
            </div>
            {profile.officialReferences.attributionNote && (
              <p className={`border-t ${SURFACES.divider} pt-3 font-sans text-xs leading-relaxed text-slate-400`}>
                {profile.officialReferences.attributionNote}
              </p>
            )}
          </section>
        </div>
      )}

      {/* Visual Companion Track (e.g., DPDPA 6 Modules) */}
      {profile.companionTrack && (
        <section
          aria-labelledby="companion-track-heading"
          className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                {profile.companionTrack.eyebrow}
              </p>
              <h2
                id="companion-track-heading"
                className="mt-1 flex items-center gap-2 font-sans text-lg font-semibold text-white"
              >
                <BookOpen className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>{profile.companionTrack.heading}</span>
              </h2>
            </div>
            <PrimaryCtaLink
              href={profile.companionTrack.ctaHref}
              accent="amber"
              className="shrink-0"
            >
              {profile.companionTrack.ctaLabel}
            </PrimaryCtaLink>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {profile.companionTrack.items.map((mod) => (
              <Link
                key={mod.href}
                href={mod.href}
                className={`${SURFACES.nestedCard} group min-h-[44px] min-w-0 p-3.5 transition hover:border-cyan-400/50`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-wide text-cyan-300">
                    {mod.badge}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-cyan-300"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1 font-sans text-sm font-medium text-white transition group-hover:text-cyan-300">
                  {mod.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 11. Interactive Implementation Checklist (always accessible via #checklist) */}
      <div className="scroll-mt-24 space-y-3">
        <div className="flex items-center gap-2">
          <ClipboardCheck className="h-5 w-5 text-cyan-300" aria-hidden="true" />
          <h2 className="font-sans text-xl font-bold text-white">
            11. Interactive Implementation Checklist
          </h2>
        </div>
        <StandardChecklist
          standardSlug={standard.slug}
          standardName={standard.shortName}
          standardCode={standard.code}
          latestVersion={standard.latestVersion}
          items={standard.readinessChecklist}
        />
      </div>
    </div>
  );
}
