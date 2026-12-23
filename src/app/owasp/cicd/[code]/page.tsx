import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { FormattedText } from "@/components/FormattedText";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";
import { getTermBySlug } from "@/data/glossary";
import { OWASP_CICD_RISKS, getOwaspCicdRiskBySlug } from "@/data/owasp-cicd";

export const dynamicParams = false;

export function generateStaticParams() {
  return OWASP_CICD_RISKS.map((risk) => ({ code: risk.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code } = await params;
  const risk = getOwaspCicdRiskBySlug(code);
  if (!risk) {
    return { title: "OWASP CI/CD Risk Not Found" };
  }
  return {
    title: `${risk.code}: ${risk.title} — OWASP CI/CD Top 10`,
    description: `${risk.code} (${risk.title}): ${risk.oneLine}`,
  };
}

export default async function OwaspCicdRiskDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const risk = getOwaspCicdRiskBySlug(code);
  if (!risk) {
    notFound();
  }

  const currentIdx = OWASP_CICD_RISKS.findIndex((item) => item.slug === risk.slug);
  const prev = currentIdx > 0 ? OWASP_CICD_RISKS[currentIdx - 1] : null;
  const next =
    currentIdx < OWASP_CICD_RISKS.length - 1
      ? OWASP_CICD_RISKS[currentIdx + 1]
      : null;

  const relatedGlossaryTerms = risk.relatedGlossarySlugs
    .map((slug) => getTermBySlug(slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div className="mx-auto w-full max-w-5xl space-y-10 px-4 pt-8 pb-20 sm:px-6 lg:px-8">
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
          href="/owasp/cicd"
          className="inline-flex items-center gap-1 text-[#9c9c9d] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>CI/CD Security Risks Top 10</span>
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-white">
          {risk.code}: {risk.title}
        </span>
      </nav>

      {/* Header + Summary */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-[6px] border border-[#ff3d8b]/45 bg-[#2a1220]/85 px-2.5 py-1 font-mono text-xs font-semibold text-white">
            {risk.code} · Rank #{risk.rank}
          </span>
          <span className="ray-badge border border-[#2f3031] px-3 py-1 font-mono text-xs font-medium text-[#22d3ee]">
            Severity: {risk.severity}
          </span>
          <span className="ray-badge border border-[#59d499]/35 bg-[#59d499]/10 px-3 py-1 font-mono text-xs font-medium text-[#59d499]">
            OWASP CI/CD Top 10
          </span>
        </div>

        <h1 className="text-3xl font-normal tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
          {risk.code}: {risk.title}
        </h1>

        <div className="ray-card-edge max-w-4xl p-5 sm:p-6">
          <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[#22d3ee] uppercase">
            Definition &amp; Context
          </p>
          <p className="mt-2 text-base leading-[1.7] text-[#e6e6e6] sm:text-lg">
            {risk.definition}
          </p>
          <p className="mt-3 text-sm leading-[1.7] text-[#c4c4c7] sm:text-base">
            {risk.description}
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="ray-card p-5 sm:p-6">
            <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[#22d3ee] uppercase">
              In One Line
            </p>
            <p className="mt-2 text-[15px] leading-[1.68] text-[#e6e6e6] sm:text-base">
              <FormattedText text={risk.oneLine} />
            </p>
          </div>
          <div className="ray-card p-5 sm:p-6">
            <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[#59d499] uppercase">
              Main Fix
            </p>
            <p className="mt-2 text-[15px] leading-[1.68] text-[#e6e6e6] sm:text-base">
              <FormattedText text={risk.mainFix} />
            </p>
          </div>
        </div>
      </header>

      {/* Attack Vectors & Real-World Incidents */}
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="ray-card-edge p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-medium text-white">
            <AlertTriangle className="h-4 w-4 text-[#ff3d8b]" aria-hidden="true" />
            <span>Common Attack Vectors</span>
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-[#e6e6e6] sm:text-[15px]">
            {risk.attackVectors.map((vector) => (
              <li
                key={vector}
                className="rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] px-3.5 py-2.5 leading-relaxed"
              >
                <FormattedText text={vector} />
              </li>
            ))}
          </ul>
        </div>

        <div className="ray-card-edge p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-medium text-white">
            <Flame className="h-4 w-4 text-[#ff3d8b]" aria-hidden="true" />
            <span>Real-World Incidents &amp; Precedents</span>
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-[#e6e6e6] sm:text-[15px]">
            {risk.realWorldIncidents.map((incident) => (
              <li
                key={incident}
                className="rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] px-3.5 py-2.5 leading-relaxed"
              >
                <FormattedText text={incident} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Impact & Recommendations */}
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="ray-card-edge p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-medium text-white">
            <ShieldAlert className="h-4 w-4 text-[#ff3d8b]" aria-hidden="true" />
            <span>Potential Impact</span>
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-[#e6e6e6] sm:text-[15px]">
            {risk.impact.map((item) => (
              <li
                key={item}
                className="rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] px-3.5 py-2.5 leading-relaxed"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="ray-card-edge p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-medium text-white">
            <ShieldCheck className="h-4 w-4 text-[#59d499]" aria-hidden="true" />
            <span>Recommended Controls</span>
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-[#e6e6e6] sm:text-[15px]">
            {risk.recommendations.map((rec) => (
              <li
                key={rec}
                className="flex items-start gap-2.5 rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] px-3.5 py-2.5 leading-relaxed"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#59d499]"
                  aria-hidden="true"
                />
                <span>
                  <FormattedText text={rec} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Connected Dictionary Concepts */}
      {relatedGlossaryTerms.length > 0 && (
        <section className="ray-card-edge space-y-4 p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-medium text-white">
            <BookOpen className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
            <span>Connected Dictionary Concepts</span>
          </h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {relatedGlossaryTerms.map((term) => (
              <Link
                key={term.slug}
                href={getDictionaryTermHref(term.slug)}
                className="group rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] p-3.5 transition hover:border-[#22d3ee]/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-white transition group-hover:text-[#67e8f9]">
                    {term.term}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-[#808285] transition group-hover:translate-x-0.5 group-hover:text-[#67e8f9]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-[#9c9c9d]">
                  {term.plainEnglish}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Prev / Next Navigation */}
      <nav
        aria-label="Other CI/CD risks"
        className="flex flex-col gap-3 border-t border-[#1b1c1e] pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        {prev ? (
          <Link
            href={`/owasp/cicd/${prev.slug}`}
            className="ray-card-edge inline-flex items-center gap-2.5 px-4 py-3 text-sm text-[#d4d4d8] transition hover:border-[#36393f] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
            <span>
              <span className="block text-[10px] uppercase tracking-wider text-[#808285]">
                Previous Risk
              </span>
              <span className="font-medium text-white">
                {prev.code}: {prev.title}
              </span>
            </span>
          </Link>
        ) : (
          <Link
            href="/owasp/cicd"
            className="ray-card-edge inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#d4d4d8] transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to CI/CD Top 10</span>
          </Link>
        )}

        {next && (
          <Link
            href={`/owasp/cicd/${next.slug}`}
            className="ray-card-edge inline-flex items-center justify-between gap-2.5 px-4 py-3 text-right text-sm text-[#d4d4d8] transition hover:border-[#36393f] hover:text-white sm:justify-end"
          >
            <span>
              <span className="block text-[10px] uppercase tracking-wider text-[#808285]">
                Next Risk
              </span>
              <span className="font-medium text-white">
                {next.code}: {next.title}
              </span>
            </span>
            <ArrowRight className="h-4 w-4 text-[#59d499]" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </div>
  );
}
