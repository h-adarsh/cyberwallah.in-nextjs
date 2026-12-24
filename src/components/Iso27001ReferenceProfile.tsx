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
import type { SecurityStandard } from "@/data/standards";
import { CALLOUT_TONES, EYEBROW_PILL, SURFACES } from "@/lib/ui-tokens";

type DisclosureLevel = "beginner" | "intermediate" | "professional" | "all";

const LEVEL_OPTIONS: Array<{
  id: DisclosureLevel;
  label: string;
  hint: string;
}> = [
  {
    id: "beginner",
    label: "Level 1 · Beginner",
    hint: "Simple explanation, purpose, applicability & real-world story",
  },
  {
    id: "intermediate",
    label: "Level 2 · Intermediate",
    hint: "Clauses 4–10, 93 Annex A controls & 10-step ISMS lifecycle",
  },
  {
    id: "professional",
    label: "Level 3 · Professional",
    hint: "Stage 1/2 audits, formal vs illustrative evidence & references",
  },
  {
    id: "all",
    label: "All Levels",
    hint: "View all 12 sections at once",
  },
];

const CLAUSE_GROUPS = [
  {
    code: "Clause 4",
    title: "Context of the Organization",
    summary:
      "Define internal/external issues, interested parties, and the exact boundary (scope) of your ISMS.",
  },
  {
    code: "Clause 5",
    title: "Leadership",
    summary:
      "Top management establishes the information security policy, assigns roles, and demonstrates commitment.",
  },
  {
    code: "Clause 6",
    title: "Planning",
    summary:
      "Perform risk assessment, define risk treatment plans, produce the Statement of Applicability (SoA), and set security objectives.",
  },
  {
    code: "Clause 7",
    title: "Support",
    summary:
      "Provide people, competence, security awareness, communication, and controlled documented information.",
  },
  {
    code: "Clause 8",
    title: "Operation",
    summary:
      "Execute planned security processes, perform periodic risk assessments, and carry out risk treatment.",
  },
  {
    code: "Clause 9",
    title: "Performance Evaluation",
    summary:
      "Monitor and measure controls, conduct independent internal ISMS audits, and hold management reviews.",
  },
  {
    code: "Clause 10",
    title: "Improvement",
    summary:
      "Investigate nonconformities, take corrective actions, and continually improve the ISMS.",
  },
];

const ANNEX_A_THEMES = [
  {
    id: "organizational",
    title: "Organizational Controls",
    count: "37 Controls (A.5)",
    examples:
      "Information security policies, supplier security, threat intelligence, cloud service security, incident management.",
  },
  {
    id: "people",
    title: "People Controls",
    count: "8 Controls (A.6)",
    examples:
      "Pre-employment screening, terms of employment, security awareness training, remote working, disciplinary process.",
  },
  {
    id: "physical",
    title: "Physical Controls",
    count: "14 Controls (A.7)",
    examples:
      "Physical perimeters, office entry badges, equipment maintenance, clear desk/screen, secure media disposal.",
  },
  {
    id: "technological",
    title: "Technological Controls",
    count: "34 Controls (A.8)",
    examples:
      "Endpoint protection, privileged access, MFA, cryptography, logging, vulnerability management, secure coding.",
  },
];

const ISMS_LIFECYCLE_STEPS = [
  { step: "1", title: "Define ISMS Scope", detail: "Choose which teams, apps, offices, and cloud accounts are covered." },
  { step: "2", title: "Identify Assets & Risks", detail: "Inventory data, systems, and owners; spot threats and weaknesses." },
  { step: "3", title: "Risk Assessment", detail: "Score likelihood and impact to prioritize what matters most." },
  { step: "4", title: "Risk Treatment", detail: "Decide to mitigate, transfer, avoid, or formally accept each risk." },
  { step: "5", title: "Select Controls & SoA", detail: "Map the 93 Annex A controls and document inclusions/exclusions." },
  { step: "6", title: "Implement & Operate", detail: "Roll out policies, MFA, backups, vendor checks, and training." },
  { step: "7", title: "Monitor & Measure", detail: "Track metrics, logs, and control health continuously." },
  { step: "8", title: "Internal Audit", detail: "Verify independently that controls actually work in practice." },
  { step: "9", title: "Management Review", detail: "Leadership reviews audit results, risks, and resources." },
  { step: "10", title: "Certification & Improve", detail: "Pass Stage 1 & Stage 2 external audits and keep improving." },
];

export default function Iso27001ReferenceProfile({
  standard,
}: {
  standard: SecurityStandard;
}) {
  const [level, setLevel] = useState<DisclosureLevel>("beginner");
  const [expandedClause, setExpandedClause] = useState<string | null>("Clause 4");

  const showBeginner = level === "beginner" || level === "all";
  const showIntermediate = level === "intermediate" || level === "all";
  const showProfessional = level === "professional" || level === "all";

  return (
    <div className="space-y-8">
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
                className={`flex min-h-[44px] flex-col items-start rounded-xl border p-3.5 text-left transition ${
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

      {/* LEVEL 1 — BEGINNER */}
      {showBeginner && (
        <div className="space-y-6">
          {/* 1. Overview */}
          <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
            <h2 className="font-sans text-xl font-bold text-white">
              1. Overview
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: "Official Name", value: "ISO/IEC 27001:2022" },
                { label: "Common Abbreviation", value: "ISO 27001" },
                { label: "Issuing Authority", value: "ISO & IEC (JTC 1/SC 27)" },
                { label: "Latest Verified Edition", value: "2022 Edition (93 Annex A Controls)" },
                { label: "Classification", value: "Certifiable International Standard" },
                { label: "Jurisdiction & Industry", value: "Global · All Industries" },
              ].map((item) => (
                <div key={item.label} className={`${SURFACES.nestedCard} p-3.5`}>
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
                href="https://www.iso.org/standard/27001"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 font-sans text-xs font-semibold text-cyan-300 hover:text-white"
              >
                <span>Official ISO/IEC 27001 Standard Page</span>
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
              ISO/IEC 27001 is an international rulebook that teaches a company how to build a
              repeatable system for keeping sensitive information safe—called an{" "}
              <strong className="font-semibold text-white">
                Information Security Management System (ISMS)
              </strong>
              .
            </p>
            <div className={`${CALLOUT_TONES.cyan} p-4`}>
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
                Everyday Analogy
              </p>
              <p className="mt-1.5 font-sans text-sm leading-relaxed text-slate-100">
                Buying a single lock for your front door is a security tool. Having a routine where
                you lock every door at night, check who has spare keys, test the smoke alarms, and
                know who to call if a window breaks is a <em>management system</em>. ISO 27001 is
                that complete routine—and an independent inspector can certify that you actually
                follow it.
              </p>
            </div>
          </section>

          {/* 3. Why Does It Exist? */}
          <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
            <h2 className="font-sans text-xl font-bold text-white">
              3. Why Does It Exist?
            </h2>
            <p className="font-sans text-sm leading-relaxed text-slate-200">
              Before ISO 27001, every company handled security differently, and buyers had no
              reliable way to tell whether a vendor actually protected customer data. ISO 27001
              solves this by giving organizations a structured way to protect the three pillars of
              information security—<strong className="text-white">Confidentiality</strong>,{" "}
              <strong className="text-white">Integrity</strong>, and{" "}
              <strong className="text-white">Availability</strong> (the CIA Triad).
            </p>
            <Link
              href="/basics/security/cia-triad"
              className="inline-flex min-h-[40px] items-center gap-1.5 font-sans text-xs font-semibold text-cyan-300 hover:text-white"
            >
              <span>Learn the CIA Triad in Security Basics</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </section>

          {/* 4. Who Does It Apply To? */}
          <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
            <h2 className="flex items-center gap-2 font-sans text-xl font-bold text-white">
              <Building2 className="h-5 w-5 text-cyan-300" aria-hidden="true" />
              <span>4. Who Does It Apply To?</span>
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className={`${SURFACES.nestedCard} p-4`}>
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Voluntary &amp; Commercial Adoption
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-slate-200">
                  ISO/IEC 27001 is a <strong className="text-white">voluntary</strong> standard—no
                  general law forces every company to get certified. However, enterprise B2B
                  customers, banks, and government procurement teams routinely require it in vendor
                  contracts.
                </p>
              </div>
              <div className={`${SURFACES.nestedCard} p-4`}>
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-indigo-300">
                  Who Uses It Most
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-slate-200">
                  SaaS startups, cloud providers, IT/outsourcing firms, fintechs, healthcare vendors,
                  and global enterprises across India, the EU, the US, and APAC.
                </p>
              </div>
            </div>
          </section>

          {/* 7. Real-World Example */}
          <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
            <h2 className="font-sans text-xl font-bold text-white">
              7. Real-World Example
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Situation",
                  text: "A 45-person B2B SaaS startup in Bengaluru wants to sign a major European bank as a customer.",
                },
                {
                  title: "Problem & Requirement",
                  text: "The bank's procurement team blocks onboarding because the startup has ad-hoc security practices and no independent assurance.",
                },
                {
                  title: "Approach & Outcome",
                  text: "The startup scopes its cloud platform under ISO/IEC 27001:2022, completes risk treatment, passes Stage 1 & 2 audits, and closes the enterprise deal.",
                },
              ].map((item) => (
                <div key={item.title} className={`${SURFACES.nestedCard} p-4`}>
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

          {/* 10. Consequences & Business Impact */}
          <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
            <h2 className="flex items-center gap-2 font-sans text-xl font-bold text-white">
              <AlertTriangle className="h-5 w-5 text-amber-300" aria-hidden="true" />
              <span>10. Consequences and Business Impact</span>
            </h2>
            <p className="font-sans text-sm leading-relaxed text-slate-200">
              Because ISO/IEC 27001 is a voluntary standard rather than a government statute, failing
              an audit does <strong className="text-white">not</strong> trigger statutory
              government fines by itself. Instead, the impact is commercial and operational:
              suspended or revoked certification, breached enterprise customer contracts, lost B2B
              deals, and unmitigated breach exposure.
            </p>
          </section>
        </div>
      )}

      {/* LEVEL 2 — INTERMEDIATE */}
      {showIntermediate && (
        <div className="space-y-6">
          {/* 5. Core Principles and Requirements */}
          <section className={`${SURFACES.primaryCard} space-y-5 p-5 sm:p-6`}>
            <div>
              <h2 className="font-sans text-xl font-bold text-white">
                5. Core Principles &amp; Requirements (Clauses 4–10 + 93 Controls)
              </h2>
              <p className="mt-1 font-sans text-sm text-slate-300">
                ISO/IEC 27001:2022 has two parts: mandatory management clauses (4–10) and 93 reference
                controls in Annex A grouped into 4 themes.
              </p>
            </div>

            <div className="space-y-2">
              {CLAUSE_GROUPS.map((clause) => {
                const open = expandedClause === clause.code;
                return (
                  <div key={clause.code} className={`${SURFACES.nestedCard} overflow-hidden`}>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setExpandedClause(open ? null : clause.code)}
                      className="flex min-h-[44px] w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-white/[0.03]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-semibold text-cyan-300">
                          {clause.code}
                        </span>
                        <span className="font-sans text-sm font-semibold text-white">
                          {clause.title}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-400 transition-transform ${
                          open ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {open && (
                      <div className="border-t border-white/[0.06] px-4 py-3 font-sans text-xs leading-relaxed text-slate-300 sm:text-sm">
                        {clause.summary}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {ANNEX_A_THEMES.map((theme) => (
                <div key={theme.id} className={`${SURFACES.nestedCard} p-4`}>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-sans text-sm font-semibold text-white">
                      {theme.title}
                    </h3>
                    <span className="font-mono text-[11px] font-semibold text-cyan-300">
                      {theme.count}
                    </span>
                  </div>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-slate-300">
                    {theme.examples}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 6. How Does It Work? (ISMS Lifecycle Workflow) */}
          <section className={`${SURFACES.primaryCard} space-y-5 p-5 sm:p-6`}>
            <h2 className="flex items-center gap-2 font-sans text-xl font-bold text-white">
              <Workflow className="h-5 w-5 text-cyan-300" aria-hidden="true" />
              <span>6. How Does It Work? (10-Step ISMS Lifecycle)</span>
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {ISMS_LIFECYCLE_STEPS.map((item) => (
                <div key={item.step} className={`${SURFACES.nestedCard} p-3.5`}>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-cyan-400/35 bg-cyan-500/15 font-mono text-xs font-bold text-cyan-200">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-sans text-xs font-semibold text-white sm:text-sm">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-sans text-[11px] leading-relaxed text-slate-300">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* LEVEL 3 — PROFESSIONAL */}
      {showProfessional && (
        <div className="space-y-6">
          {/* 8. Audit and Assessment */}
          <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
            <h2 className="flex items-center gap-2 font-sans text-xl font-bold text-white">
              <Award className="h-5 w-5 text-cyan-300" aria-hidden="true" />
              <span>8. Audit and Assessment</span>
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className={`${SURFACES.nestedCard} p-4`}>
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Who Audits &amp; How Certification Works
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-slate-200">
                  Audits are performed by independent, accredited Certification Bodies (such as BSI,
                  TÜV, SGS, DNV, or NABCB-accredited firms). Certification follows{" "}
                  <strong className="text-white">Stage 1</strong> (documentation &amp; design
                  review) and <strong className="text-white">Stage 2</strong> (sampling operational
                  evidence), followed by annual surveillance audits and a 3-year recertification
                  cycle.
                </p>
              </div>
              <div className={`${SURFACES.nestedCard} p-4`}>
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-indigo-300">
                  What Auditors Evaluate
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-slate-200">
                  Auditors check whether your ISMS scope matches reality, whether your risk
                  assessment drives your Statement of Applicability (SoA), and whether staff
                  actually follow documented controls—not just whether policies exist.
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
              <div className={`${SURFACES.nestedCard} p-4`}>
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Formally Required ISMS Documents &amp; Records
                </p>
                <ul className="mt-2.5 space-y-1.5 font-sans text-xs leading-relaxed text-slate-200 sm:text-sm">
                  <li>• ISMS Scope (Clause 4.3) &amp; Information Security Policy (Clause 5.2)</li>
                  <li>• Risk assessment &amp; treatment process + results (Clauses 6.1.2, 6.1.3, 8.2, 8.3)</li>
                  <li>• Statement of Applicability (SoA) covering all 93 Annex A controls</li>
                  <li>• Competence, monitoring, internal audit &amp; management review records (Clauses 7.2, 9.1–9.3, 10.2)</li>
                </ul>
              </div>
              <div className={`${SURFACES.nestedCard} p-4`}>
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Illustrative Operational Evidence
                </p>
                <ul className="mt-2.5 space-y-1.5 font-sans text-xs leading-relaxed text-slate-300 sm:text-sm">
                  <li>• Quarterly user access reviews &amp; MFA enforcement screenshots</li>
                  <li>• Vulnerability scan reports &amp; patch SLA tickets</li>
                  <li>• Security awareness training completion logs</li>
                  <li>• Incident response drill notes &amp; vendor security reviews</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 12. Official References */}
          <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
            <h2 className="font-sans text-xl font-bold text-white">
              12. Official References &amp; Further Reading
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href="https://www.iso.org/standard/27001"
                target="_blank"
                rel="noopener noreferrer"
                className={`${SURFACES.nestedCard} flex items-center justify-between gap-2 p-4 transition hover:border-cyan-400/50`}
              >
                <div>
                  <p className="font-sans text-sm font-semibold text-white">
                    ISO/IEC 27001:2022 Official Page
                  </p>
                  <p className="font-sans text-xs text-slate-400">
                    International Organization for Standardization (iso.org)
                  </p>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
              </a>
              <Link
                href="/standards?left=iso-27001&right=soc-2#compare"
                className={`${SURFACES.nestedCard} flex items-center justify-between gap-2 p-4 transition hover:border-cyan-400/50`}
              >
                <div>
                  <p className="font-sans text-sm font-semibold text-white">
                    Compare ISO/IEC 27001 vs SOC 2
                  </p>
                  <p className="font-sans text-xs text-slate-400">
                    See how certification differs from CPA attestation
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      )}

      {/* 11. Interactive Implementation Checklist (always accessible via #checklist) */}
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
