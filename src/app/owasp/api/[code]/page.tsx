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
  Code2,
  Flame,
  ShieldCheck,
  Target,
} from "lucide-react";
import { FormattedText } from "@/components/FormattedText";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";
import { getTermBySlug } from "@/data/glossary";
import {
  OWASP_API_2023_RISKS,
  getOwaspApiRiskBySlug,
} from "@/data/owasp-api-2023";

export const dynamicParams = false;

export function generateStaticParams() {
  return OWASP_API_2023_RISKS.map((risk) => ({ code: risk.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code } = await params;
  const risk = getOwaspApiRiskBySlug(code);
  if (!risk) {
    return { title: "OWASP API Risk Not Found" };
  }
  return {
    title: `${risk.code}: ${risk.title} — OWASP API Security Top 10`,
    description: `${risk.code} (${risk.title}): ${risk.oneLine}`,
  };
}

async function OwaspApiRiskBody({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const risk = getOwaspApiRiskBySlug(code);

  if (!risk) {
    notFound();
  }

  const currentIdx = OWASP_API_2023_RISKS.findIndex(
    (item) => item.slug === risk.slug,
  );
  const prev = currentIdx > 0 ? OWASP_API_2023_RISKS[currentIdx - 1] : null;
  const next =
    currentIdx < OWASP_API_2023_RISKS.length - 1
      ? OWASP_API_2023_RISKS[currentIdx + 1]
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
          href="/owasp/api"
          className="inline-flex items-center gap-1 text-[#9c9c9d] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>API Security Top 10 (2023)</span>
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-white">
          {risk.code}: {risk.title}
        </span>
      </nav>

      {/* Header + OWASP Risk Rating Strip */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-[6px] border border-[#ff3d8b]/45 bg-[#2a1220]/85 px-2.5 py-1 font-mono text-xs font-semibold text-white">
            {risk.code} · Rank #{risk.rank} (2023)
          </span>
          <span className="ray-badge border border-[#2f3031] px-3 py-1 font-mono text-xs font-medium text-[#ff3d8b]">
            Exploitability: {risk.riskRating.exploitability}
          </span>
          <span className="ray-badge border border-[#2f3031] px-3 py-1 font-mono text-xs font-medium text-[#e6e6e6]">
            Prevalence: {risk.riskRating.prevalence}
          </span>
          <span className="ray-badge border border-[#2f3031] px-3 py-1 font-mono text-xs font-medium text-[#d4d4d8]">
            Detectability: {risk.riskRating.detectability}
          </span>
          <span className="ray-badge border border-[#2f3031] px-3 py-1 font-mono text-xs font-medium text-[#22d3ee]">
            Technical Impact: {risk.riskRating.technicalImpact}
          </span>
        </div>

        <h1 className="text-3xl font-normal tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
          {risk.code}: {risk.title}
        </h1>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="ray-card-edge p-5 sm:p-6">
            <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[#22d3ee] uppercase">
              In Plain English
            </p>
            <p className="mt-2 text-base leading-[1.7] text-[#e6e6e6] sm:text-lg">
              <FormattedText text={risk.oneLine} />
            </p>
          </div>
          <div className="ray-card-edge p-5 sm:p-6">
            <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[#59d499] uppercase">
              Main Fix
            </p>
            <p className="mt-2 text-base leading-[1.7] text-[#e6e6e6] sm:text-lg">
              <FormattedText text={risk.mainFix} />
            </p>
          </div>
        </div>

        {/* OWASP Risk Rating Narrative Trio */}
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="ray-card p-5 sm:p-6">
            <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[#ff3d8b] uppercase">
              Threat Agents &amp; Vectors
            </p>
            <p className="mt-2 text-[15px] leading-[1.68] text-[#e6e6e6]">
              <FormattedText text={risk.threatAgentsNote} />
            </p>
          </div>
          <div className="ray-card p-5 sm:p-6">
            <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[#22d3ee] uppercase">
              Security Weakness
            </p>
            <p className="mt-2 text-[15px] leading-[1.68] text-[#e6e6e6]">
              <FormattedText text={risk.weaknessNote} />
            </p>
          </div>
          <div className="ray-card p-5 sm:p-6">
            <p className="font-mono text-xs font-semibold tracking-[0.06em] text-amber-300 uppercase">
              Technical &amp; Business Impact
            </p>
            <p className="mt-2 text-[15px] leading-[1.68] text-[#e6e6e6]">
              <FormattedText text={risk.technicalImpactNote} />
            </p>
          </div>
        </div>
      </header>

      {/* Main Study Breakdown: Is API Vulnerable | How to Prevent */}
      <section aria-labelledby="api-vuln-prevent-heading" className="grid gap-4 lg:grid-cols-2">
        <article className="ray-card p-5 sm:p-6">
          <h2
            id="api-vuln-prevent-heading"
            className="flex items-center gap-2 text-lg font-medium text-white"
          >
            <Target className="h-4 w-4 text-[#ff3d8b]" aria-hidden="true" />
            <span>Is the API Vulnerable?</span>
          </h2>
          <ul className="mt-4 space-y-2.5 text-[15px] leading-[1.68] text-[#e6e6e6]">
            {risk.isVulnerableChecklist.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-3.5"
              >
                <AlertTriangle
                  className="mt-1 h-4 w-4 shrink-0 text-amber-300"
                  aria-hidden="true"
                />
                <span>
                  <FormattedText text={item} />
                </span>
              </li>
            ))}
          </ul>
        </article>

        <article className="ray-card p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-lg font-medium text-white">
            <ShieldCheck className="h-4 w-4 text-[#59d499]" aria-hidden="true" />
            <span>How To Prevent It</span>
          </h2>
          <ul className="mt-4 space-y-2.5 text-[15px] leading-[1.68] text-[#e6e6e6]">
            {risk.howToPrevent.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-3.5"
              >
                <CheckCircle2
                  className="mt-1 h-4 w-4 shrink-0 text-[#59d499]"
                  aria-hidden="true"
                />
                <span>
                  <FormattedText text={item} />
                </span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      {/* Attack Scenarios */}
      <section aria-labelledby="api-scenarios-heading" className="space-y-4">
        <h2
          id="api-scenarios-heading"
          className="flex items-center gap-2 text-xl font-medium text-white sm:text-2xl"
        >
          <Flame className="h-5 w-5 text-[#ff3d8b]" aria-hidden="true" />
          <span>Real-World Attack Scenarios</span>
        </h2>

        <div className="grid gap-4 lg:grid-cols-2">
          {risk.attackScenarios.map((sc) => (
            <article key={sc.title} className="ray-card min-w-0 space-y-3 p-5 sm:p-6">
              <h3 className="text-lg font-medium text-white">
                {sc.title}
              </h3>
              <p className="text-[15px] leading-[1.7] text-[#d4d4d8]">
                <FormattedText text={sc.description} />
              </p>
              {sc.codeBlock && (
                <pre className="overflow-x-auto rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] p-3.5 font-mono text-xs leading-relaxed text-[#22d3ee] sm:text-[13px]">
                  <code>{sc.codeBlock}</code>
                </pre>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* CWEs */}
      <section aria-labelledby="api-cwe-heading" className="ray-card-edge p-5 sm:p-6">
        <h2
          id="api-cwe-heading"
          className="flex items-center gap-2 text-base font-medium text-white"
        >
          <Code2 className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
          <span>Mapped CWEs</span>
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {risk.cwes.map((cwe) => (
            <span
              key={cwe}
              className="rounded-[6px] border border-[#1b1c1e] bg-[#0b0c0e] px-3 py-1.5 font-mono text-xs text-[#e6e6e6] sm:text-sm"
            >
              {cwe}
            </span>
          ))}
        </div>
      </section>

      {/* Related Dictionary Terms */}
      {relatedGlossaryTerms.length > 0 && (
        <section aria-labelledby="api-related-heading" className="space-y-3">
          <h2
            id="api-related-heading"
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
        aria-label="OWASP API Top 10 risk navigation"
        className="grid gap-4 border-t border-[#1b1c1e] pt-6 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            href={`/owasp/api/${prev.slug}`}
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
            href={`/owasp/api/${next.slug}`}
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

export default function OwaspApiRiskPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 pt-8 pb-20 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <div className="ray-card p-6 text-sm text-[#9c9c9d]">
            Loading OWASP API Security Top 10 risk briefing...
          </div>
        }
      >
        <OwaspApiRiskBody params={params} />
      </Suspense>
    </div>
  );
}
