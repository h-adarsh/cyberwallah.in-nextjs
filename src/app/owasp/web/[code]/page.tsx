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
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { FormattedText } from "@/components/FormattedText";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";
import { getTermBySlug } from "@/data/glossary";
import {
  OWASP_WEB_2025_RISKS,
  getOwaspWebRiskBySlug,
} from "@/data/owasp-web-2025";

export const dynamicParams = false;

export function generateStaticParams() {
  return OWASP_WEB_2025_RISKS.map((risk) => ({ code: risk.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code } = await params;
  const risk = getOwaspWebRiskBySlug(code);
  if (!risk) {
    return { title: "OWASP Risk Not Found" };
  }
  return {
    title: `${risk.code}: ${risk.title} — OWASP Web Top 10 (2025)`,
    description: `${risk.code} (${risk.title}): Rank #${risk.rank}, Prevalence: ${risk.prevalence}, CWE Count: ${risk.cweCount}. ${risk.oneLine}`,
  };
}

async function OwaspWebRiskBody({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const risk = getOwaspWebRiskBySlug(code);

  if (!risk) {
    notFound();
  }

  const currentIdx = OWASP_WEB_2025_RISKS.findIndex(
    (item) => item.slug === risk.slug,
  );
  const prev = currentIdx > 0 ? OWASP_WEB_2025_RISKS[currentIdx - 1] : null;
  const next =
    currentIdx < OWASP_WEB_2025_RISKS.length - 1
      ? OWASP_WEB_2025_RISKS[currentIdx + 1]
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
          href="/owasp/web"
          className="inline-flex items-center gap-1 text-[#9c9c9d] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Web Application Top 10 (2025)</span>
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-white">
          {risk.code}: {risk.title}
        </span>
      </nav>

      {/* Header + Key Metrics Strip */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-[6px] border border-[#ff3d8b]/45 bg-[#2a1220]/85 px-2.5 py-1 font-mono text-xs font-semibold text-white">
            {risk.code} · Rank #{risk.rank}
          </span>
          <span className="ray-badge border border-[#2f3031] px-3 py-1 font-mono text-xs font-medium text-[#22d3ee]">
            Severity: {risk.severity}
          </span>
          <span className="ray-badge border border-[#2f3031] px-3 py-1 font-mono text-xs font-medium text-[#e6e6e6]">
            Prevalence: {risk.prevalence}
          </span>
          <span className="ray-badge border border-[#2f3031] px-3 py-1 font-mono text-xs font-medium text-[#d4d4d8]">
            CWE Count: {risk.cweCount}
          </span>
          <span className="ray-badge border border-[#59d499]/35 bg-[#59d499]/10 px-3 py-1 font-mono text-xs font-medium text-[#59d499]">
            OWASP Web 2025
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
            {risk.whatIsIt}
          </p>
        </div>

        {/* One-line + Main Fix */}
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

      {/* Mapped CWEs & Famous CVEs */}
      <section aria-labelledby="cwe-cve-heading" className="grid gap-4 lg:grid-cols-2">
        <div className="ray-card-edge p-5 sm:p-6">
          <h2
            id="cwe-cve-heading"
            className="flex items-center gap-2 text-base font-medium text-white"
          >
            <Code2 className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
            <span>Key Mapped CWEs ({risk.cweCount})</span>
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-[#e6e6e6] sm:text-[15px]">
            {risk.notableCwes.map((cwe) => (
              <li
                key={cwe}
                className="rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] px-3.5 py-2.5 font-mono text-xs sm:text-sm"
              >
                {cwe}
              </li>
            ))}
          </ul>
        </div>

        <div className="ray-card-edge p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-medium text-white">
            <ShieldAlert className="h-4 w-4 text-[#ff3d8b]" aria-hidden="true" />
            <span>Real-World CVEs &amp; Patterns</span>
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-[#e6e6e6] sm:text-[15px]">
            {risk.notableCves.map((cve) => (
              <li
                key={cve}
                className="rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] px-3.5 py-2.5 font-mono text-xs sm:text-sm"
              >
                {cve}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Category Examples, Payloads & Detection Tools (when present) */}
      {(risk.examples?.length || risk.attackCodeBlocks?.length || risk.tools?.length) && (
        <section aria-labelledby="category-examples-heading" className="space-y-4">
          <h2 id="category-examples-heading" className="visually-hidden">
            Real Examples, Payloads &amp; Security Tools
          </h2>
          <div className="grid gap-4 lg:grid-cols-2">
            {risk.examples && risk.examples.length > 0 && (
              <div className="ray-card-edge p-5 sm:p-6">
                <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[#ff3d8b] uppercase">
                  Common Real-World Examples &amp; Scenarios
                </p>
                <ul className="mt-3 space-y-2.5 text-sm leading-[1.65] text-[#e6e6e6] sm:text-[15px]">
                  {risk.examples.map((ex) => (
                    <li
                      key={ex}
                      className="rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] px-3.5 py-2.5"
                    >
                      <FormattedText text={ex} />
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {risk.tools && risk.tools.length > 0 && (
              <div className="ray-card-edge p-5 sm:p-6">
                <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[#22d3ee] uppercase">
                  Industry Tools &amp; Platforms
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {risk.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-[6px] border border-[#2f3031] bg-[#111214] px-3 py-1.5 font-mono text-xs font-medium text-white sm:text-sm"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {risk.attackCodeBlocks && risk.attackCodeBlocks.length > 0 && (
            <div className="grid gap-4 lg:grid-cols-3">
              {risk.attackCodeBlocks.map((block) => (
                <div key={block.label} className="ray-card-edge min-w-0 p-4 sm:p-5">
                  <p className="font-mono text-xs font-medium tracking-[0.06em] text-[#ff3d8b] uppercase">
                    {block.label}
                  </p>
                  <pre className="mt-2.5 overflow-x-auto rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] p-3.5 font-mono text-xs leading-relaxed text-[#22d3ee] sm:text-[13px]">
                    <code>{block.code}</code>
                  </pre>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Core 3-Column Study Grid: Common Attacks | Impact | Prevention */}
      <section aria-labelledby="study-breakdown-heading" className="space-y-4">
        <h2
          id="study-breakdown-heading"
          className="text-xl font-medium text-white sm:text-2xl"
        >
          Attacks, Real-World Impact &amp; Prevention
        </h2>

        <div className="grid gap-4 lg:grid-cols-3">
          {/* Common Attacks */}
          <article className="ray-card p-5 sm:p-6">
            <h3 className="flex items-center gap-2 text-lg font-medium text-white">
              <Target className="h-4 w-4 text-[#ff3d8b]" aria-hidden="true" />
              <span>Common Attacks</span>
            </h3>
            <ul className="mt-4 space-y-3">
              {risk.commonAttacks.map((atk) => (
                <li
                  key={atk.name}
                  className="rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-3.5"
                >
                  <p className="text-[15px] font-medium text-white">{atk.name}</p>
                  <p className="mt-1.5 text-sm leading-[1.65] text-[#d4d4d8]">
                    <FormattedText text={atk.detail} />
                  </p>
                </li>
              ))}
            </ul>
          </article>

          {/* Impact */}
          <article className="ray-card p-5 sm:p-6">
            <h3 className="flex items-center gap-2 text-lg font-medium text-white">
              <AlertTriangle className="h-4 w-4 text-amber-300" aria-hidden="true" />
              <span>Business &amp; Security Impact</span>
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
                  <span>{imp}</span>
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
      </section>

      {/* Deep-Dive Sub-Vulnerabilities (e.g., IDOR, SSRF, Deprecated Interface, Unnecessary Services) */}
      {risk.subTopics.length > 0 && (
        <section aria-labelledby="subtopics-heading" className="space-y-5">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.08em] text-[#22d3ee] uppercase">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Deep-Dive Sub-Vulnerabilities
            </span>
            <h2
              id="subtopics-heading"
              className="mt-1 text-2xl font-medium text-white sm:text-3xl"
            >
              Key Sub-Topics Inside {risk.code}
            </h2>
          </div>

          <div className="space-y-6">
            {risk.subTopics.map((sub) => (
              <article
                key={sub.slug}
                id={sub.slug}
                className="ray-card min-w-0 space-y-5 p-5 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1b1c1e] pb-4">
                  <h3 className="text-xl font-medium text-white sm:text-2xl">
                    {sub.title}
                  </h3>
                  <span className="ray-badge border border-[#2f3031] px-2.5 py-1 font-mono text-xs text-[#ff3d8b]">
                    {sub.badge}
                  </span>
                </div>

                <div>
                  <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[#22d3ee] uppercase">
                    In Plain English — What is it?
                  </p>
                  <p className="mt-2 text-[15px] leading-[1.7] text-[#e6e6e6] sm:text-base">
                    {sub.whatIsIt}
                  </p>
                </div>

                {(sub.examples?.length || sub.variants?.length) && (
                  <div className="grid gap-4 lg:grid-cols-2">
                    {sub.examples && sub.examples.length > 0 && (
                      <div className="min-w-0 rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4 sm:p-5">
                        <p className="font-mono text-xs font-medium tracking-[0.06em] text-[#9c9c9d] uppercase">
                          Real-World Examples
                        </p>
                        <ul className="mt-2.5 space-y-2 text-sm leading-[1.6] text-[#e6e6e6] sm:text-[15px]">
                          {sub.examples.map((ex) => (
                            <li key={ex} className="font-mono text-xs break-words sm:text-sm">
                              • <FormattedText text={ex} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {sub.variants && sub.variants.length > 0 && (
                      <div className="min-w-0 rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4 sm:p-5">
                        <p className="font-mono text-xs font-medium tracking-[0.06em] text-[#ff3d8b] uppercase">
                          Common Types / Variants
                        </p>
                        <ul className="mt-2.5 space-y-2 text-sm leading-[1.6] text-[#e6e6e6] sm:text-[15px]">
                          {sub.variants.map((variant) => (
                            <li key={variant}>
                              • <FormattedText text={variant} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {(sub.codeBlock || sub.codeBlocks?.length) && (
                  <div className="grid gap-4 lg:grid-cols-2">
                    {sub.codeBlock && (
                      <div className="min-w-0 rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4 sm:p-5">
                        <p className="font-mono text-xs font-medium tracking-[0.06em] text-[#9c9c9d] uppercase">
                          Real Probe / Example Pattern
                        </p>
                        <pre className="mt-2.5 overflow-x-auto font-mono text-xs leading-relaxed text-[#22d3ee] sm:text-[13px]">
                          <code>{sub.codeBlock}</code>
                        </pre>
                      </div>
                    )}
                    {sub.codeBlocks &&
                      sub.codeBlocks.map((block) => (
                        <div
                          key={block.label}
                          className="min-w-0 rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4 sm:p-5"
                        >
                          <p className="font-mono text-xs font-medium tracking-[0.06em] text-[#22d3ee] uppercase">
                            {block.label}
                          </p>
                          <pre className="mt-2.5 overflow-x-auto font-mono text-xs leading-relaxed text-[#e6e6e6] sm:text-[13px]">
                            <code>{block.code}</code>
                          </pre>
                        </div>
                      ))}
                  </div>
                )}

                <div className="grid gap-4 lg:grid-cols-3">
                  <div className="min-w-0 rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4 sm:p-5">
                    <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[#ff3d8b] uppercase">
                      How the Attack Works
                    </p>
                    <ul className="mt-2.5 space-y-2 text-sm leading-[1.65] text-[#e6e6e6] sm:text-[15px]">
                      {sub.attackSteps.map((step) => (
                        <li key={step}>
                          • <FormattedText text={step} />
                        </li>
                      ))}
                    </ul>
                    {sub.attackMethods && sub.attackMethods.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#1b1c1e] pt-3">
                        {sub.attackMethods.map((method) => (
                          <span
                            key={method}
                            className="rounded-[5px] border border-[#2f3031] bg-[#111214] px-2 py-0.5 font-mono text-xs text-[#d4d4d8]"
                          >
                            {method}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4 sm:p-5">
                    <p className="font-mono text-xs font-semibold tracking-[0.06em] text-amber-300 uppercase">
                      Impact
                    </p>
                    <ul className="mt-2.5 space-y-2 text-sm leading-[1.65] text-[#e6e6e6] sm:text-[15px]">
                      {sub.impact.map((imp) => (
                        <li key={imp}>
                          • <FormattedText text={imp} />
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4 sm:p-5">
                    <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[#59d499] uppercase">
                      Prevent
                    </p>
                    <ul className="mt-2.5 space-y-2 text-sm leading-[1.65] text-[#e6e6e6] sm:text-[15px]">
                      {sub.prevention.map((fix) => (
                        <li key={fix}>
                          • <FormattedText text={fix} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {sub.tools && sub.tools.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 border-t border-[#1b1c1e] pt-4 text-sm">
                    <span className="font-mono text-xs tracking-[0.06em] text-[#22d3ee] uppercase">
                      Tools:
                    </span>
                    {sub.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-[5px] border border-[#2f3031] bg-[#111214] px-2.5 py-1 font-mono text-xs text-white"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Related Cyberwallah Dictionary Study Pages */}
      {relatedGlossaryTerms.length > 0 && (
        <section aria-labelledby="related-terms-heading" className="space-y-3">
          <h2
            id="related-terms-heading"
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
                <p className="mt-1.5 text-base font-medium text-white">
                  {term.term}
                </p>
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
        aria-label="OWASP Top 10 risk navigation"
        className="grid gap-4 border-t border-[#1b1c1e] pt-6 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            href={`/owasp/web/${prev.slug}`}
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
            href={`/owasp/web/${next.slug}`}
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

export default function OwaspWebRiskPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 pt-8 pb-20 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <div className="ray-card p-6 text-sm text-[#9c9c9d]">
            Loading OWASP Web Top 10 risk briefing...
          </div>
        }
      >
        <OwaspWebRiskBody params={params} />
      </Suspense>
    </div>
  );
}
