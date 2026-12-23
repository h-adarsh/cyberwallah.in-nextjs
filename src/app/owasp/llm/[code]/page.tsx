import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  Flame,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { FormattedText } from "@/components/FormattedText";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";
import { getTermBySlug } from "@/data/glossary";
import {
  OWASP_LLM_2025_RISKS,
  getOwaspLlmRiskBySlug,
} from "@/data/owasp-llm-2025";

export const dynamicParams = false;

export function generateStaticParams() {
  return OWASP_LLM_2025_RISKS.map((risk) => ({ code: risk.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code } = await params;
  const risk = getOwaspLlmRiskBySlug(code);
  if (!risk) {
    return { title: "OWASP LLM Risk Not Found" };
  }
  return {
    title: `${risk.code}: ${risk.title} — OWASP LLM Top 10 (2025)`,
    description: `${risk.code} (${risk.title}): Rank #${risk.rank}, Prevalence: ${risk.prevalence}. ${risk.oneLine}`,
  };
}

async function OwaspLlmRiskBody({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const risk = getOwaspLlmRiskBySlug(code);

  if (!risk) {
    notFound();
  }

  const currentIdx = OWASP_LLM_2025_RISKS.findIndex(
    (item) => item.slug === risk.slug,
  );
  const prev = currentIdx > 0 ? OWASP_LLM_2025_RISKS[currentIdx - 1] : null;
  const next =
    currentIdx < OWASP_LLM_2025_RISKS.length - 1
      ? OWASP_LLM_2025_RISKS[currentIdx + 1]
      : null;

  const relatedGlossaryTerms = risk.relatedGlossarySlugs
    .map((slug) => getTermBySlug(slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div className="space-y-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6a6b6c]"
      >
        <Link
          href="/owasp"
          className="text-[#9c9c9d] transition-colors hover:text-white"
        >
          OWASP Hub
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href="/owasp/llm"
          className="inline-flex items-center gap-1 text-[#9c9c9d] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>LLM &amp; GenAI Top 10 (2025)</span>
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-white">
          {risk.code}: {risk.title}
        </span>
      </nav>

      {/* Header + Badges */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-[6px] border border-[#ff3d8b]/45 bg-[#2a1220]/85 px-2.5 py-1 font-mono text-xs font-semibold text-white">
            {risk.code} · Rank #{risk.rank} (2025)
          </span>
          <span className="ray-badge border border-[#2f3031] px-3 py-1 font-mono text-xs font-medium text-[#22d3ee]">
            Prevalence: {risk.prevalence}
          </span>
        </div>

        <h1 className="text-3xl font-normal tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
          {risk.code}: {risk.title}
        </h1>

        <div className="ray-card-edge max-w-4xl p-5 sm:p-6">
          <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[#22d3ee] uppercase">
            In Plain English
          </p>
          <p className="mt-2 text-base leading-[1.7] text-[#e6e6e6] sm:text-lg">
            <FormattedText text={risk.whatIsIt} />
          </p>
        </div>

        {risk.courseNote && (
          <div className="ray-card-edge border-amber-400/35 p-4 text-sm leading-[1.68] text-[#e6e6e6] sm:p-5 sm:text-[15px]">
            <strong className="font-mono text-amber-300 uppercase">Edition Note: </strong>
            {risk.courseNote}
          </div>
        )}

        {risk.criticalNote && (
          <div className="ray-card-edge border-[#ff3d8b]/40 p-4 text-sm leading-[1.68] text-[#e6e6e6] sm:p-5 sm:text-[15px]">
            <strong className="font-mono text-[#ff3d8b] uppercase">Key Concept: </strong>
            {risk.criticalNote}
          </div>
        )}

        {/* In One Line | Main Fix */}
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="ray-card p-5 sm:p-6">
            <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[#22d3ee] uppercase">
              In One Line
            </p>
            <p className="mt-2 text-[15px] leading-[1.68] text-[#e6e6e6] sm:text-base">
              {risk.oneLine}
            </p>
          </div>
          <div className="ray-card p-5 sm:p-6">
            <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[#59d499] uppercase">
              Main Fix
            </p>
            <p className="mt-2 text-[15px] leading-[1.68] text-[#e6e6e6] sm:text-base">
              {risk.mainFix}
            </p>
          </div>
        </div>
      </header>

      {/* Structured Highlights (Types / Stages / Root Causes / Conditions / Core Concepts) */}
      {risk.highlights && (
        <section aria-labelledby="llm-highlights-heading" className="space-y-3">
          <h2
            id="llm-highlights-heading"
            className="flex items-center gap-2 text-lg font-medium text-white sm:text-xl"
          >
            <Cpu className="h-5 w-5 text-[#22d3ee]" aria-hidden="true" />
            <span>{risk.highlights.title}</span>
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {risk.highlights.items.map((item) => (
              <div key={item.name} className="ray-card-edge p-4 sm:p-5">
                <p className="text-[15px] font-medium text-white">{item.name}</p>
                <p className="mt-1.5 text-sm leading-[1.65] text-[#d4d4d8] sm:text-[15px]">
                  <FormattedText text={item.detail} />
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Examples (when provided) */}
      {risk.examples && risk.examples.length > 0 && (
        <section aria-labelledby="llm-examples-heading" className="ray-card-edge p-5 sm:p-6">
          <h2
            id="llm-examples-heading"
            className="font-mono text-xs font-semibold tracking-[0.06em] text-[#22d3ee] uppercase"
          >
            Real-World Example
          </h2>
          <ul className="mt-2.5 space-y-2.5 text-[15px] leading-[1.68] text-[#e6e6e6]">
            {risk.examples.map((ex) => (
              <li key={ex}>
                <FormattedText text={ex} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 3-Column Study Grid: Common Risks | Impact | Prevention */}
      <section aria-labelledby="llm-breakdown-heading" className="space-y-4">
        <h2
          id="llm-breakdown-heading"
          className="text-xl font-medium text-white sm:text-2xl"
        >
          Risks, Real-World Impact &amp; Prevention
        </h2>

        <div className="grid gap-4 lg:grid-cols-3">
          {/* Common Risks */}
          <article className="ray-card p-5 sm:p-6">
            <h3 className="flex items-center gap-2 text-lg font-medium text-white">
              <Target className="h-4 w-4 text-[#ff3d8b]" aria-hidden="true" />
              <span>{risk.commonRisksTitle}</span>
            </h3>
            <ul className="mt-4 space-y-3">
              {risk.commonRisks.map((item) => (
                <li
                  key={item.name}
                  className="rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-3.5"
                >
                  <p className="text-[15px] font-medium text-white">{item.name}</p>
                  <p className="mt-1.5 text-sm leading-[1.65] text-[#d4d4d8]">
                    <FormattedText text={item.detail} />
                  </p>
                </li>
              ))}
            </ul>
          </article>

          {/* Impacts */}
          <article className="ray-card p-5 sm:p-6">
            <h3 className="flex items-center gap-2 text-lg font-medium text-white">
              <AlertTriangle className="h-4 w-4 text-amber-300" aria-hidden="true" />
              <span>Security &amp; Business Impact</span>
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-[1.65] text-[#e6e6e6] sm:text-[15px]">
              {risk.impacts.map((imp) => (
                <li
                  key={imp}
                  className="flex items-start gap-2.5 rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-3.5"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300"
                    aria-hidden="true"
                  />
                  <span>
                    <FormattedText text={imp} />
                  </span>
                </li>
              ))}
            </ul>
          </article>

          {/* Prevention */}
          <article className="ray-card p-5 sm:p-6">
            <h3 className="flex items-center gap-2 text-lg font-medium text-white">
              <ShieldCheck className="h-4 w-4 text-[#59d499]" aria-hidden="true" />
              <span>How to Prevent It</span>
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-[1.65] text-[#e6e6e6] sm:text-[15px]">
              {risk.prevention.map((prevItem) => (
                <li
                  key={prevItem}
                  className="flex items-start gap-2.5 rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-3.5"
                >
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-[#59d499]"
                    aria-hidden="true"
                  />
                  <span>
                    <FormattedText text={prevItem} />
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Categorized Defense Groups (e.g., LLM02 Sanitization / Access / Privacy) */}
        {risk.preventionGroups && risk.preventionGroups.length > 0 && (
          <div className="grid gap-4 lg:grid-cols-3">
            {risk.preventionGroups.map((grp) => (
              <div key={grp.group} className="ray-card-edge p-4 sm:p-5">
                <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[#59d499] uppercase">
                  {grp.group}
                </p>
                <ul className="mt-2.5 space-y-2 text-sm leading-[1.65] text-[#e6e6e6] sm:text-[15px]">
                  {grp.items.map((item) => (
                    <li key={item}>
                      • <FormattedText text={item} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Multi-Step Deep Dive Flow (e.g., Indirect Prompt Injection 3-Step Flow) */}
      {risk.deepDiveSection && (
        <section aria-labelledby="llm-deepdive-heading" className="ray-card space-y-5 p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1b1c1e] pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.08em] text-[#22d3ee] uppercase">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {risk.deepDiveSection.subtitle}
              </span>
              <h2
                id="llm-deepdive-heading"
                className="mt-1 text-xl font-medium text-white sm:text-2xl"
              >
                {risk.deepDiveSection.title}
              </h2>
            </div>
          </div>

          <p className="text-[15px] leading-[1.7] text-[#e6e6e6] sm:text-base">
            {risk.deepDiveSection.whatIsIt}
          </p>

          {risk.deepDiveSection.steps && (
            <div className="grid gap-4 lg:grid-cols-3">
              {risk.deepDiveSection.steps.map((st) => (
                <div
                  key={st.step}
                  className="rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4 sm:p-5"
                >
                  <p className="font-mono text-xs font-semibold text-[#ff3d8b] uppercase">
                    {st.step}
                  </p>
                  <p className="mt-1 text-[15px] font-medium text-white">{st.title}</p>
                  <ul className="mt-2 space-y-2 text-sm leading-[1.65] text-[#d4d4d8]">
                    {st.detail.map((line) => (
                      <li key={line}>• {line}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {risk.deepDiveSection.example && (
            <div className="rounded-[10px] border border-[#2f3031] bg-[#111214] p-4 text-sm leading-[1.68] text-[#e6e6e6] sm:text-[15px]">
              <strong className="font-mono text-[#22d3ee]">Example: </strong>
              {risk.deepDiveSection.example}
            </div>
          )}

          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4 sm:p-5">
              <p className="font-mono text-xs font-semibold text-amber-300 uppercase">Impact</p>
              <ul className="mt-2 space-y-2 text-sm leading-[1.65] text-[#e6e6e6] sm:text-[15px]">
                {risk.deepDiveSection.impacts.map((imp) => (
                  <li key={imp}>• {imp}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4 sm:p-5">
              <p className="font-mono text-xs font-semibold text-[#59d499] uppercase">Prevent</p>
              <ul className="mt-2 space-y-2 text-sm leading-[1.65] text-[#e6e6e6] sm:text-[15px]">
                {risk.deepDiveSection.prevention.map((fix) => (
                  <li key={fix}>• {fix}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Attack Scenarios & Real-World Incidents */}
      {risk.attackScenarios && risk.attackScenarios.length > 0 && (
        <section aria-labelledby="llm-scenarios-heading" className="space-y-4">
          <h2
            id="llm-scenarios-heading"
            className="flex items-center gap-2 text-xl font-medium text-white sm:text-2xl"
          >
            <Flame className="h-5 w-5 text-[#ff3d8b]" aria-hidden="true" />
            <span>Real-World Incidents &amp; Attack Scenarios</span>
          </h2>

          <div className="grid gap-4 lg:grid-cols-2">
            {risk.attackScenarios.map((sc) => (
              <article key={sc.title} className="ray-card min-w-0 space-y-3 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-medium text-white">
                    {sc.title}
                  </h3>
                  {sc.badge && (
                    <span className="ray-badge border border-[#ff3d8b]/40 bg-[#ff3d8b]/10 px-2.5 py-0.5 font-mono text-xs text-[#ff3d8b]">
                      {sc.badge}
                    </span>
                  )}
                </div>

                {(sc.companyOrTarget || sc.reported || sc.severityLabel) && (
                  <div className="flex flex-wrap gap-2 text-xs text-[#d4d4d8]">
                    {sc.companyOrTarget && (
                      <span className="rounded-[5px] border border-[#2f3031] bg-[#111214] px-2.5 py-0.5">
                        Target: {sc.companyOrTarget}
                      </span>
                    )}
                    {sc.reported && (
                      <span className="rounded-[5px] border border-[#2f3031] bg-[#111214] px-2.5 py-0.5 font-mono">
                        Reported: {sc.reported}
                      </span>
                    )}
                    {sc.severityLabel && (
                      <span className="rounded-[5px] border border-amber-400/35 bg-amber-400/10 px-2.5 py-0.5 font-mono text-amber-300">
                        {sc.severityLabel}
                      </span>
                    )}
                  </div>
                )}

                <ul className="space-y-2 text-sm leading-[1.65] text-[#e6e6e6] sm:text-[15px]">
                  {sc.whatHappened.map((line) => (
                    <li key={line}>
                      • <FormattedText text={line} />
                    </li>
                  ))}
                </ul>

                {sc.codeBlock && (
                  <pre className="overflow-x-auto rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] p-3.5 font-mono text-xs leading-relaxed text-[#22d3ee] sm:text-[13px]">
                    <code>{sc.codeBlock}</code>
                  </pre>
                )}

                {sc.keyLesson && (
                  <div className="rounded-[8px] border border-[#2f3031] bg-[#111214] p-3.5 text-sm leading-[1.65] text-[#e6e6e6]">
                    <strong className="font-mono text-[#ff3d8b]">Key Lesson: </strong>
                    <FormattedText text={sc.keyLesson} />
                  </div>
                )}

                {sc.fix && (
                  <div className="rounded-[8px] border border-[#59d499]/30 bg-[#59d499]/10 p-3.5 text-sm leading-[1.65] text-[#e6e6e6]">
                    <strong className="font-mono text-[#59d499]">Fix: </strong>
                    <FormattedText text={sc.fix} />
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Related Frameworks & Taxonomies (MITRE ATLAS / ASVS / CWE) */}
      {risk.frameworks && risk.frameworks.length > 0 && (
        <section aria-labelledby="llm-frameworks-heading" className="ray-card-edge p-5 sm:p-6">
          <h2
            id="llm-frameworks-heading"
            className="flex items-center gap-2 text-base font-medium text-white"
          >
            <Layers className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
            <span>Related Frameworks &amp; Taxonomies</span>
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {risk.frameworks.map((fw) => (
              <span
                key={fw}
                className="rounded-[6px] border border-[#1b1c1e] bg-[#0b0c0e] px-3 py-1.5 font-mono text-xs text-[#e6e6e6] sm:text-sm"
              >
                {fw}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Related Dictionary Terms */}
      {relatedGlossaryTerms.length > 0 && (
        <section aria-labelledby="llm-related-heading" className="space-y-3">
          <h2
            id="llm-related-heading"
            className="flex items-center gap-2 text-xl font-medium text-white"
          >
            <BookOpen className="h-5 w-5 text-[#22d3ee]" aria-hidden="true" />
            <span>Study Related Cyberwallah Dictionary Entries</span>
          </h2>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedGlossaryTerms.map((term) => (
              <Link
                key={term.slug}
                href={getDictionaryTermHref(term.slug)}
                className="ray-card-edge block p-4 transition-colors hover:border-[#22d3ee]/50 sm:p-5"
              >
                <p className="font-mono text-xs text-[#ff3d8b]">
                  {term.owaspRef ?? term.category}
                </p>
                <p className="mt-1.5 text-base font-medium text-white">{term.term}</p>
                <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#d4d4d8]">
                  <FormattedText text={term.plainEnglish} />
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Prev / Next Navigation */}
      <nav
        aria-label="OWASP LLM Top 10 risk navigation"
        className="grid gap-4 border-t border-[#1b1c1e] pt-6 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            href={`/owasp/llm/${prev.slug}`}
            className="ray-card flex items-center justify-between p-4 transition-colors hover:border-[#22d3ee] sm:p-5"
          >
            <div>
              <p className="font-mono text-xs text-[#9c9c9d] uppercase">
                Previous Risk
              </p>
              <p className="mt-1 text-base font-medium text-white">
                {prev.code}: {prev.title}
              </p>
            </div>
            <ArrowLeft className="h-4 w-4 text-[#9c9c9d]" aria-hidden="true" />
          </Link>
        ) : (
          <div />
        )}

        {next && (
          <Link
            href={`/owasp/llm/${next.slug}`}
            className="ray-card flex items-center justify-between p-4 transition-colors hover:border-[#22d3ee] sm:p-5"
          >
            <div>
              <p className="font-mono text-xs text-[#9c9c9d] uppercase">
                Next Risk
              </p>
              <p className="mt-1 text-base font-medium text-white">
                {next.code}: {next.title}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </div>
  );
}

export default function OwaspLlmRiskPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 pt-8 pb-20 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <div className="ray-card p-6 text-sm text-[#9c9c9d]">
            Loading OWASP LLM Top 10 risk briefing...
          </div>
        }
      >
        <OwaspLlmRiskBody params={params} />
      </Suspense>
    </div>
  );
}
