import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bot,
  Brain,
  Cpu,
} from "lucide-react";
import {
  LLM_BACKGROUND,
  OWASP_LLM_2025_RISKS,
  OWASP_LLM_TIMELINE,
} from "@/data/owasp-llm-2025";

export const metadata: Metadata = {
  title: "OWASP Top 10 for LLM Applications (2025 Edition) — Guide & Deep Dives",
  description:
    "Latest OWASP Top 10 for LLM & GenAI Applications (2025): AI/LLM background, clickable vulnerability table (LLM01–LLM10), attack scenarios, and prevention guides.",
};

export default function OwaspLlmTop10Page() {
  return (
    <div className="mx-auto w-full space-y-12 px-4 pt-24 pb-16 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6a6b6c]"
      >
        <Link
          href="/owasp"
          className="inline-flex items-center gap-1 text-[#9c9c9d] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>OWASP Command Hub</span>
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-white">LLM &amp; GenAI Top 10 (2025)</span>
      </nav>

      {/* Hero */}
      <header className="space-y-6">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="ray-badge inline-flex items-center gap-2 border border-[#2f3031] px-2.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9c9c9d]">
              <Cpu className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />
              OWASP Top 10 for LLM Applications
            </span>
            <span className="ray-badge border border-[#59d499]/35 bg-[#59d499]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#59d499]">
              Latest Official Release · 2025 Edition
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-normal tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
            OWASP Top 10 for LLM &amp; GenAI Applications
          </h1>

          <p className="mt-4 text-base leading-[1.7] text-[#d4d4d8] sm:text-lg">
            Plain-English study guide on LLM and Generative AI security. Start with the
            2-minute GenAI/LLM background and explore all ten vulnerabilities in the
            clickable <strong className="font-medium text-white">LLM01–LLM10</strong>{" "}
            index below.
          </p>
        </div>

        {/* Summary Snapshot */}
        <div className="grid gap-3.5 sm:grid-cols-3">
          <div className="ray-card-edge p-4 sm:p-5">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#22d3ee]">Current Edition</p>
            <p className="mt-1 font-mono text-xl font-semibold text-white">
              {OWASP_LLM_TIMELINE.edition2025Released}
            </p>
            <p className="mt-0.5 text-xs text-[#9c9c9d]">Canonical GenAI Top 10</p>
          </div>
          <div className="ray-card-edge p-4 sm:p-5">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#ff3d8b]">Coverage Scope</p>
            <p className="mt-1 text-base font-medium text-white">
              Prompts, Data, Outputs, RAG &amp; Plugins
            </p>
            <p className="mt-0.5 text-xs text-[#9c9c9d]">10 clickable deep-dive guides</p>
          </div>
          <div className="ray-card-edge p-4 sm:p-5">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#59d499]">Core Rule</p>
            <p className="mt-1 text-sm leading-[1.65] text-[#e6e6e6]">
              Architect controls around the model so when fooled, nothing critical breaks.
            </p>
          </div>
        </div>
      </header>

      {/* Foundations: Background in 2 Minutes */}
      <section aria-labelledby="llm-bg-heading" className="space-y-5">
        <div>
          <span className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#22d3ee]">
            <Brain className="h-4 w-4" aria-hidden="true" />
            Foundations
          </span>
          <h2
            id="llm-bg-heading"
            className="mt-1 text-2xl font-medium tracking-tight text-white sm:text-3xl"
          >
            Background in 2 Minutes
          </h2>
        </div>

        {/* AI, GenAI, NLP */}
        <div className="grid gap-4 md:grid-cols-3">
          {LLM_BACKGROUND.coreConcepts.map((c) => (
            <article key={c.title} className="ray-card p-5 sm:p-6">
              <h3 className="text-lg font-medium text-white">{c.title}</h3>
              <p className="mt-2.5 text-[15px] leading-[1.68] text-[#d4d4d8]">{c.body}</p>
            </article>
          ))}
        </div>

        {/* LLMs + Prompts Pipeline + Limitations */}
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="ray-card space-y-4 p-6 sm:p-7 lg:col-span-6">
            <h3 className="flex items-center gap-2 text-lg font-medium text-white sm:text-xl">
              <Bot className="h-5 w-5 text-[#ff3d8b]" aria-hidden="true" />
              <span>LLMs &amp; How Prompts Work</span>
            </h3>
            <p className="text-[15px] leading-[1.7] text-[#e6e6e6]">
              {LLM_BACKGROUND.llmOverview.definition}
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4">
                <p className="font-mono text-xs tracking-[0.06em] text-[#22d3ee] uppercase">
                  Modern Examples
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#e6e6e6]">
                  {LLM_BACKGROUND.llmOverview.modernExamples.join(" · ")}
                </p>
              </div>
              <div className="rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4">
                <p className="font-mono text-xs tracking-[0.06em] text-[#9c9c9d] uppercase">
                  Earlier Milestones
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#d4d4d8]">
                  {LLM_BACKGROUND.llmOverview.olderExamples.join(" · ")}
                </p>
              </div>
            </div>

            <div className="rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4 sm:p-5">
              <p className="font-mono text-xs font-medium tracking-[0.06em] text-[#ff3d8b] uppercase">
                How a Model Processes a Prompt (5 Steps)
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#d4d4d8]">{LLM_BACKGROUND.promptDefinition}</p>
              <ol className="mt-3 grid gap-2 sm:grid-cols-5">
                {LLM_BACKGROUND.promptSteps.map((step, idx) => (
                  <li
                    key={step}
                    className="rounded-[8px] border border-[#2f3031] bg-[#111214] p-3 text-xs leading-snug text-[#e6e6e6] sm:text-sm"
                  >
                    <span className="block font-mono text-xs text-[#22d3ee]">
                      0{idx + 1}
                    </span>
                    <span className="mt-1 block leading-snug">{step}</span>
                  </li>
                ))}
              </ol>
              <ul className="mt-3 space-y-1.5 border-t border-[#1b1c1e] pt-3 text-sm leading-relaxed text-[#d4d4d8]">
                {LLM_BACKGROUND.promptCapabilities.map((cap) => (
                  <li key={cap}>• {cap}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="ray-card space-y-4 p-6 sm:p-7 lg:col-span-6">
            <h3 className="flex items-center gap-2 text-lg font-medium text-white sm:text-xl">
              <AlertTriangle className="h-5 w-5 text-amber-300" aria-hidden="true" />
              <span>LLM Limitations (Root Causes of Risk)</span>
            </h3>
            <ul className="space-y-3">
              {LLM_BACKGROUND.limitations.map((lim) => (
                <li
                  key={lim.name}
                  className="rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4"
                >
                  <p className="text-[15px] font-medium text-white">{lim.name}</p>
                  <p className="mt-1 text-sm leading-[1.65] text-[#d4d4d8]">
                    {lim.detail}
                  </p>
                </li>
              ))}
            </ul>
            <div className="rounded-[10px] border border-[#2f3031] bg-[#111214] p-4 text-sm leading-[1.68] text-[#e6e6e6]">
              <strong className="text-[#22d3ee]">Scope Boundary:</strong> The OWASP LLM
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
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#ff3d8b]">
              Clickable Vulnerability Index (2025 Edition)
            </span>
            <h2
              id="llm-2025-table-heading"
              className="mt-1 text-2xl font-medium tracking-tight text-white sm:text-3xl"
            >
              OWASP Top 10 for LLM Applications at a Glance
            </h2>
          </div>
          <p className="text-sm text-[#9c9c9d]">
            Click any <strong className="text-white">LLM01–LLM10</strong> entry to open its dedicated deep-dive page.
          </p>
        </div>

        <div className="ray-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-[#1b1c1e] bg-[#0b0c0e] font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9c9c9d]">
                  <th className="px-4 py-3.5">#</th>
                  <th className="px-4 py-3.5">Risk &amp; Prevalence</th>
                  <th className="px-4 py-3.5">In One Line</th>
                  <th className="px-4 py-3.5">Main Fix</th>
                  <th className="px-4 py-3.5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1b1c1e]">
                {OWASP_LLM_2025_RISKS.map((risk) => (
                  <tr
                    key={risk.code}
                    className="transition-colors hover:bg-[#111214]/80"
                  >
                    <td className="px-4 py-4 align-top">
                      <Link
                        href={`/owasp/llm/${risk.slug}`}
                        className="inline-flex min-w-[66px] items-center justify-center rounded-[6px] border border-[#ff3d8b]/45 bg-[#2a1220]/85 px-2.5 py-1.5 font-mono text-xs font-semibold text-white transition-colors hover:border-[#22d3ee]"
                      >
                        {risk.code}
                      </Link>
                    </td>
                    <td className="min-w-[240px] px-4 py-4 align-top">
                      <Link
                        href={`/owasp/llm/${risk.slug}`}
                        className="text-base font-medium text-white transition-colors hover:text-[#22d3ee] sm:text-lg"
                      >
                        {risk.title}
                      </Link>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center rounded-[5px] border border-[#2f3031] bg-[#111214] px-2 py-0.5 font-mono text-xs text-[#22d3ee]">
                          Prevalence: {risk.prevalence}
                        </span>
                      </div>
                    </td>
                    <td className="min-w-[250px] px-4 py-4 align-top text-sm leading-[1.68] text-[#e6e6e6] sm:text-[15px]">
                      {risk.oneLine}
                    </td>
                    <td className="min-w-[250px] px-4 py-4 align-top text-sm leading-[1.68] text-[#d4d4d8] sm:text-[15px]">
                      {risk.mainFix}
                    </td>
                    <td className="px-4 py-4 text-right align-top whitespace-nowrap">
                      <Link
                        href={`/owasp/llm/${risk.slug}`}
                        className="ray-btn-mist inline-flex min-h-[36px] items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium sm:text-sm"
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
          <div className="border-t border-[#1b1c1e] bg-[#0b0c0e] px-4 py-3 text-sm text-[#9c9c9d]">
            Official reference:{" "}
            <a
              href="https://genai.owasp.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#22d3ee] hover:underline"
            >
              genai.owasp.org
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
