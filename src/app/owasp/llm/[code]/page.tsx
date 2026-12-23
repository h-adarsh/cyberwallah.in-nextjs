import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { JsonLdScript, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import {
  AlertTriangle,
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
import { PrevNextNav } from "@/components/ui/Button";
import { DetailPageHeader } from "@/components/ui/DetailPageHeader";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";
import { getTermBySlug } from "@/data/glossary";
import {
  OWASP_LLM_2025_RISKS,
  getOwaspLlmRiskBySlug,
} from "@/data/owasp-llm-2025";
import { CALLOUT_TONES, PAGE_CONTAINER, SURFACES } from "@/lib/ui-tokens";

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

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "OWASP", url: "https://cyberwallah.in/owasp" },
    {
      name: "LLM & GenAI Top 10 (2025)",
      url: "https://cyberwallah.in/owasp/llm",
    },
    {
      name: `${risk.code}: ${risk.title}`,
      url: `https://cyberwallah.in/owasp/llm/${risk.slug}`,
    },
  ]);

  return (
    <div className="space-y-10">
      <JsonLdScript data={breadcrumbJsonLd} />
      <DetailPageHeader
        breadcrumbs={[
          { label: "OWASP", href: "/owasp" },
          { label: "LLM & GenAI Top 10 (2025)", href: "/owasp/llm" },
          { label: `${risk.code}: ${risk.title}` },
        ]}
        copyUrl={`https://cyberwallah.in/owasp/llm/${risk.slug}`}
        metaLeft={
          <>
            <span className="inline-flex items-center rounded-md border border-rose-500/35 bg-rose-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-white">
              {risk.code} · Rank #{risk.rank} (2025)
            </span>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-sans text-xs font-medium text-cyan-300">
              Prevalence: {risk.prevalence}
            </span>
          </>
        }
        title={`${risk.code}: ${risk.title}`}
      >
        <div className={`${CALLOUT_TONES.cyan} max-w-4xl p-5 sm:p-6`}>
          <p className="font-sans text-xs font-semibold tracking-[0.06em] text-cyan-300 uppercase">
            In Plain English
          </p>
          <p className="mt-2 text-base leading-[1.7] text-slate-100 sm:text-lg">
            <FormattedText text={risk.whatIsIt} />
          </p>
        </div>

        {risk.courseNote && (
          <div className={`${CALLOUT_TONES.amber} p-4 text-sm leading-[1.68] text-slate-100 sm:p-5 sm:text-[15px]`}>
            <strong className="font-sans font-semibold text-amber-300 uppercase">Edition Note: </strong>
            {risk.courseNote}
          </div>
        )}

        {risk.criticalNote && (
          <div className={`${CALLOUT_TONES.rose} p-4 text-sm leading-[1.68] text-slate-100 sm:p-5 sm:text-[15px]`}>
            <strong className="font-sans font-semibold text-rose-300 uppercase">Key Concept: </strong>
            {risk.criticalNote}
          </div>
        )}

        {/* In One Line | Main Fix */}
        <div className="grid gap-4 lg:grid-cols-2">
          <div className={`${SURFACES.primaryCard} p-5 sm:p-6`}>
            <p className="font-sans text-xs font-semibold tracking-[0.06em] text-cyan-300 uppercase">
              In One Line
            </p>
            <p className="mt-2 text-[15px] leading-[1.68] text-slate-200 sm:text-base">
              {risk.oneLine}
            </p>
          </div>
          <div className={`${SURFACES.primaryCard} p-5 sm:p-6`}>
            <p className="font-sans text-xs font-semibold tracking-[0.06em] text-emerald-300 uppercase">
              Main Fix
            </p>
            <p className="mt-2 text-[15px] leading-[1.68] text-slate-200 sm:text-base">
              {risk.mainFix}
            </p>
          </div>
        </div>
      </DetailPageHeader>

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
            className="font-sans text-xs font-semibold tracking-wider text-cyan-300 uppercase"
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
                <p className="font-sans text-xs font-semibold tracking-wider text-[#59d499] uppercase">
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
              <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold tracking-wider text-[#22d3ee] uppercase">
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
                  <p className="font-sans text-xs font-semibold text-[#ff3d8b] uppercase">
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
              <strong className="font-sans text-[#22d3ee]">Example: </strong>
              {risk.deepDiveSection.example}
            </div>
          )}

          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4 sm:p-5">
              <p className="font-sans text-xs font-semibold tracking-wider text-amber-300 uppercase">Impact</p>
              <ul className="mt-2 space-y-2 text-sm leading-[1.65] text-[#e6e6e6] sm:text-[15px]">
                {risk.deepDiveSection.impacts.map((imp) => (
                  <li key={imp}>• {imp}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4 sm:p-5">
              <p className="font-sans text-xs font-semibold tracking-wider text-[#59d499] uppercase">Prevent</p>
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
                    <span className="ray-badge border border-[#ff3d8b]/40 bg-[#ff3d8b]/10 px-2.5 py-0.5 font-sans text-xs font-medium text-[#ff3d8b]">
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
                      <span className="rounded-[5px] border border-[#2f3031] bg-[#111214] px-2.5 py-0.5 font-sans">
                        Reported: {sc.reported}
                      </span>
                    )}
                    {sc.severityLabel && (
                      <span className="rounded-[5px] border border-amber-400/35 bg-amber-400/10 px-2.5 py-0.5 font-sans font-medium text-amber-300">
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
                    <strong className="font-sans text-[#ff3d8b]">Key Lesson: </strong>
                    <FormattedText text={sc.keyLesson} />
                  </div>
                )}

                {sc.fix && (
                  <div className="rounded-[8px] border border-[#59d499]/30 bg-[#59d499]/10 p-3.5 text-sm leading-[1.65] text-[#e6e6e6]">
                    <strong className="font-sans text-[#59d499]">Fix: </strong>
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
                <p className={`text-xs text-[#ff3d8b] ${term.owaspRef ? "font-mono" : "font-sans font-semibold"}`}>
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

      <PrevNextNav
        ariaLabel="OWASP LLM Top 10 risk navigation"
        prev={
          prev
            ? {
                href: `/owasp/llm/${prev.slug}`,
                kicker: "Previous Risk",
                title: `${prev.code}: ${prev.title}`,
              }
            : null
        }
        next={
          next
            ? {
                href: `/owasp/llm/${next.slug}`,
                kicker: "Next Risk",
                title: `${next.code}: ${next.title}`,
              }
            : null
        }
      />
    </div>
  );
}

export default function OwaspLlmRiskPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  return (
    <div className={PAGE_CONTAINER.detail}>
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
