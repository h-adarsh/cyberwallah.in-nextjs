import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  Brain,
} from "lucide-react";
import { BreadcrumbBar } from "@/components/ui/BreadcrumbBar";
import { JsonLdScript, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import {
  LLM_BACKGROUND,
  OWASP_LLM_2025_RISKS,
  OWASP_LLM_TIMELINE,
} from "@/data/owasp-llm-2025";
import { EYEBROW_PILL, PAGE_CONTAINER, SURFACES } from "@/lib/ui-tokens";

export const metadata: Metadata = {
  title: "OWASP Top 10 for LLM Applications (2025 Edition) — Guide & Deep Dives",
  description:
    "Latest OWASP Top 10 for LLM & GenAI Applications (2025): AI/LLM background, clickable vulnerability table (LLM01–LLM10), attack scenarios, and prevention guides.",
};

export default function OwaspLlmTop10Page() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "OWASP", url: "https://cyberwallah.in/owasp" },
    {
      name: "LLM & GenAI Top 10 (2025)",
      url: "https://cyberwallah.in/owasp/llm",
    },
  ]);

  return (
    <div className={`${PAGE_CONTAINER.hub} space-y-12`}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <div>
        <BreadcrumbBar
          items={[
            { label: "OWASP", href: "/owasp" },
            { label: "LLM & GenAI Top 10 (2025)" },
          ]}
        />

        {/* Hero */}
        <header className="space-y-6">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className={EYEBROW_PILL.cyan}>
                <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                OWASP Top 10 for LLM Applications
              </span>
              <span className="inline-flex items-center rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-sans text-[11px] font-semibold text-emerald-300">
                Latest Official Release · 2025 Edition
              </span>
            </div>

            <h1 className="mt-4 font-sans text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
              OWASP Top 10 for LLM &amp; GenAI Applications
            </h1>

            <p className="mt-4 text-base leading-[1.7] text-slate-300 sm:text-lg">
              Plain-English study guide on LLM and Generative AI security. Start with the
              2-minute GenAI/LLM background and explore all ten vulnerabilities in the
              clickable <strong className="font-medium text-white">LLM01–LLM10</strong>{" "}
              index below.
            </p>
          </div>

          {/* Summary Snapshot */}
          <div className="grid gap-3.5 sm:grid-cols-3">
            <div className={`${SURFACES.primaryCard} p-4 sm:p-5`}>
              <p className="font-sans text-xs font-semibold text-cyan-300 uppercase">Current Edition</p>
              <p className="mt-1 font-sans text-xl font-bold text-white">
                {OWASP_LLM_TIMELINE.edition2025Released}
              </p>
              <p className="mt-0.5 text-xs text-slate-400">Canonical GenAI Top 10</p>
            </div>
            <div className={`${SURFACES.primaryCard} p-4 sm:p-5`}>
              <p className="font-sans text-xs font-semibold text-rose-300 uppercase">Coverage Scope</p>
              <p className="mt-1 text-base font-medium text-white">
                Prompts, Data, Outputs, RAG &amp; Plugins
              </p>
              <p className="mt-0.5 text-xs text-slate-400">10 clickable deep-dive guides</p>
            </div>
            <div className={`${SURFACES.primaryCard} p-4 sm:p-5`}>
              <p className="font-sans text-xs font-semibold text-emerald-300 uppercase">Core Rule</p>
              <p className="mt-1 text-sm leading-[1.65] text-slate-200">
                Architect controls around the model so when fooled, nothing critical breaks.
              </p>
            </div>
          </div>
        </header>
      </div>

      {/* Foundations: Background in 2 Minutes */}
      <section aria-labelledby="llm-bg-heading" className="space-y-5">
        <div>
          <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold tracking-[0.08em] text-cyan-300 uppercase">
            <Brain className="h-4 w-4" aria-hidden="true" />
            Foundations
          </span>
          <h2
            id="llm-bg-heading"
            className="mt-1 font-sans text-2xl font-semibold tracking-tight text-white sm:text-3xl"
          >
            Background in 2 Minutes
          </h2>
        </div>

        {/* AI, GenAI, NLP */}
        <div className="grid gap-4 md:grid-cols-3">
          {LLM_BACKGROUND.coreConcepts.map((c) => (
            <article key={c.title} className={`${SURFACES.primaryCard} p-5 sm:p-6`}>
              <h3 className="font-sans text-lg font-medium text-white">{c.title}</h3>
              <p className="mt-2.5 text-[15px] leading-[1.68] text-slate-300">{c.body}</p>
            </article>
          ))}
        </div>

        {/* LLMs + Prompts Pipeline + Limitations */}
        <div className="grid gap-4 lg:grid-cols-12">
          <div className={`${SURFACES.primaryCard} space-y-4 p-6 sm:p-7 lg:col-span-6`}>
            <h3 className="flex items-center gap-2 font-sans text-lg font-medium text-white sm:text-xl">
              <Bot className="h-5 w-5 text-rose-400" aria-hidden="true" />
              <span>LLMs &amp; How Prompts Work</span>
            </h3>
            <p className="text-[15px] leading-[1.7] text-slate-200">
              {LLM_BACKGROUND.llmOverview.definition}
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className={`${SURFACES.nestedCard} p-4`}>
                <p className="font-sans text-xs font-semibold tracking-[0.06em] text-cyan-300 uppercase">
                  Modern Examples
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {LLM_BACKGROUND.llmOverview.modernExamples.join(" · ")}
                </p>
              </div>
              <div className={`${SURFACES.nestedCard} p-4`}>
                <p className="font-sans text-xs font-semibold tracking-[0.06em] text-slate-400 uppercase">
                  Earlier Milestones
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {LLM_BACKGROUND.llmOverview.olderExamples.join(" · ")}
                </p>
              </div>
            </div>

            <div className={`${SURFACES.nestedCard} p-4 sm:p-5`}>
              <p className="font-sans text-xs font-semibold tracking-[0.06em] text-rose-300 uppercase">
                How a Model Processes a Prompt (5 Steps)
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{LLM_BACKGROUND.promptDefinition}</p>
              <ol className="mt-3 grid gap-2 sm:grid-cols-5">
                {LLM_BACKGROUND.promptSteps.map((step, idx) => (
                  <li
                    key={step}
                    className="rounded-lg border border-white/10 bg-[#070b14] p-3 text-xs leading-snug text-slate-200 sm:text-sm"
                  >
                    <span className="block font-sans text-xs font-semibold tabular-nums text-cyan-300">
                      0{idx + 1}
                    </span>
                    <span className="mt-1 block leading-snug">{step}</span>
                  </li>
                ))}
              </ol>
              <ul className={`mt-3 space-y-1.5 border-t ${SURFACES.divider} pt-3 text-sm leading-relaxed text-slate-300`}>
                {LLM_BACKGROUND.promptCapabilities.map((cap) => (
                  <li key={cap}>• {cap}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className={`${SURFACES.primaryCard} space-y-4 p-6 sm:p-7 lg:col-span-6`}>
            <h3 className="flex items-center gap-2 font-sans text-lg font-medium text-white sm:text-xl">
              <AlertTriangle className="h-5 w-5 text-amber-300" aria-hidden="true" />
              <span>LLM Limitations (Root Causes of Risk)</span>
            </h3>
            <ul className="space-y-3">
              {LLM_BACKGROUND.limitations.map((lim) => (
                <li
                  key={lim.name}
                  className={`${SURFACES.nestedCard} p-4`}
                >
                  <p className="text-[15px] font-medium text-white">{lim.name}</p>
                  <p className="mt-1 text-sm leading-[1.65] text-slate-300">
                    {lim.detail}
                  </p>
                </li>
              ))}
            </ul>
            <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/[0.06] p-4 text-sm leading-[1.68] text-slate-200">
              <strong className="text-cyan-300">Scope Boundary:</strong> The OWASP LLM
              Top 10 covers the model as part of an application (prompts, data, outputs,
              integrations, RAG). Once an autonomous model orchestrates tools &amp; persistent
              memory independently, OWASP assigns it to the separate{" "}
              <strong className="text-white">Top 10 for Agentic Applications</strong>.
            </div>
          </div>
        </div>
      </section>

      {/* Clickable Top 10 List */}
      <section aria-labelledby="llm-2025-table-heading" className="space-y-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-sans text-xs font-semibold tracking-[0.08em] text-rose-400 uppercase">
              Clickable Vulnerability Index (2025 Edition)
            </span>
            <h2
              id="llm-2025-table-heading"
              className="mt-1 font-sans text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              OWASP Top 10 for LLM Applications at a Glance
            </h2>
          </div>
          <p className="text-sm text-slate-400">
            Click any <strong className="text-white">LLM01–LLM10</strong> entry to open its dedicated deep-dive page.
          </p>
        </div>

        <div className={`${SURFACES.primaryCard} overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-[15px]">
              <thead>
                <tr className={`border-b ${SURFACES.divider} bg-[#080c15] font-sans text-xs font-semibold tracking-[0.06em] text-slate-400 uppercase`}>
                  <th className="px-4 py-3.5">#</th>
                  <th className="px-4 py-3.5">Risk &amp; Prevalence</th>
                  <th className="px-4 py-3.5">In One Line</th>
                  <th className="px-4 py-3.5">Main Fix</th>
                  <th className="px-4 py-3.5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {OWASP_LLM_2025_RISKS.map((risk) => (
                  <tr
                    key={risk.code}
                    className="transition-colors hover:bg-white/[0.025]"
                  >
                    <td className="px-4 py-4 align-top">
                      <Link
                        href={`/owasp/llm/${risk.slug}`}
                        className="inline-flex min-h-[40px] min-w-[66px] items-center justify-center rounded-lg border border-rose-500/35 bg-rose-500/10 px-2.5 py-1.5 font-mono text-xs font-semibold text-white transition-colors hover:border-cyan-400/50"
                      >
                        {risk.code}
                      </Link>
                    </td>
                    <td className="min-w-[240px] px-4 py-4 align-top">
                      <Link
                        href={`/owasp/llm/${risk.slug}`}
                        className="font-sans text-base font-medium text-white transition-colors hover:text-cyan-300 sm:text-lg"
                      >
                        {risk.title}
                      </Link>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-sans text-xs text-cyan-300">
                          Prevalence: {risk.prevalence}
                        </span>
                      </div>
                    </td>
                    <td className="min-w-[250px] px-4 py-4 align-top text-sm leading-[1.68] text-slate-200 sm:text-[15px]">
                      {risk.oneLine}
                    </td>
                    <td className="min-w-[250px] px-4 py-4 align-top text-sm leading-[1.68] text-slate-300 sm:text-[15px]">
                      {risk.mainFix}
                    </td>
                    <td className="px-4 py-4 text-right align-top whitespace-nowrap">
                      <Link
                        href={`/owasp/llm/${risk.slug}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 font-sans text-xs font-medium text-slate-100 transition-colors hover:border-white/25 hover:bg-white/[0.08] sm:text-sm"
                      >
                        <span>Open {risk.code}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={`border-t ${SURFACES.divider} bg-[#080c15] px-4 py-3 text-sm text-slate-400`}>
            Official reference:{" "}
            <a
              href="https://genai.owasp.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-300 hover:underline"
            >
              genai.owasp.org
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
