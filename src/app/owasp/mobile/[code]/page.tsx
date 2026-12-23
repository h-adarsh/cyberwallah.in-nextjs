import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  Lightbulb,
  SearchCheck,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { FormattedText } from "@/components/FormattedText";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";
import { getTermBySlug } from "@/data/glossary";
import {
  OWASP_MOBILE_2024_RISKS,
  getOwaspMobileRiskBySlug,
} from "@/data/owasp-mobile-2024";

export const dynamicParams = false;

export function generateStaticParams() {
  return OWASP_MOBILE_2024_RISKS.map((risk) => ({ code: risk.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code } = await params;
  const risk = getOwaspMobileRiskBySlug(code);
  if (!risk) {
    return { title: "OWASP Mobile Risk Not Found" };
  }
  return {
    title: `${risk.code}: ${risk.title} — OWASP Mobile Top 10 (2024)`,
    description: `${risk.code} (${risk.title}): ${risk.inOneLine}`,
  };
}

async function OwaspMobileRiskBody({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const risk = getOwaspMobileRiskBySlug(code);

  if (!risk) {
    notFound();
  }

  const currentIdx = OWASP_MOBILE_2024_RISKS.findIndex(
    (item) => item.slug === risk.slug,
  );
  const prev = currentIdx > 0 ? OWASP_MOBILE_2024_RISKS[currentIdx - 1] : null;
  const next =
    currentIdx < OWASP_MOBILE_2024_RISKS.length - 1
      ? OWASP_MOBILE_2024_RISKS[currentIdx + 1]
      : null;

  const relatedGlossaryTerms = risk.relatedGlossarySlugs
    .map((slug) => getTermBySlug(slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div className="space-y-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#9c9c9d]"
      >
        <Link
          href="/owasp"
          className="text-[#d4d4d8] transition-colors hover:text-white"
        >
          OWASP Hub
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href="/owasp/mobile"
          className="inline-flex items-center gap-1.5 text-[#d4d4d8] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Mobile Top 10 (2024)</span>
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-white">
          {risk.code}: {risk.title}
        </span>
      </nav>

      {/* Header */}
      <header className="space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-[6px] border border-[#ff3d8b]/45 bg-[#2a1220]/85 px-3 py-1 font-mono text-xs font-semibold text-white">
            {risk.code} · Rank #{risk.rank} (2024)
          </span>
          <span className="ray-badge border border-[#2f3031] px-3 py-1 font-mono text-xs font-medium text-[#22d3ee]">
            {risk.masvsCategory}
          </span>
        </div>

        <h1 className="text-3xl font-normal tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
          {risk.code}: {risk.title}
        </h1>

        {/* Plain English Spotlight */}
        <div
          className="ray-card p-6 sm:p-7"
          style={{
            boxShadow:
              "rgba(255,255,255,0.06) 0px 1px 0px 0px inset, rgba(34,211,238,0.32) 0px 0px 0px 1px, rgba(0,0,0,0.3) 0px -1px 0px 0px inset",
          }}
        >
          <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.06em] text-[#22d3ee] uppercase">
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
            <span>In Plain English</span>
          </p>
          <p className="mt-2.5 text-base leading-[1.7] text-white sm:text-lg">
            <FormattedText text={risk.plainEnglish} />
          </p>
        </div>

        {/* One-Line Summary & Main Fix */}
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="ray-card p-6">
            <p className="font-mono text-xs tracking-[0.06em] text-[#ff3d8b] uppercase">
              In One Line
            </p>
            <p className="mt-2 text-base leading-[1.65] text-[#e6e6e6]">
              <FormattedText text={risk.inOneLine} />
            </p>
          </div>
          <div className="ray-card p-6">
            <p className="font-mono text-xs tracking-[0.06em] text-[#59d499] uppercase">
              Main Fix
            </p>
            <p className="mt-2 text-base leading-[1.65] text-[#e6e6e6]">
              <FormattedText text={risk.mainFix} />
            </p>
          </div>
        </div>
      </header>

      {/* Real-World Scenario & Use Case */}
      <section aria-labelledby="mobile-scenarios-heading" className="grid gap-4 lg:grid-cols-2">
        <article className="ray-card p-6">
          <h2
            id="mobile-scenarios-heading"
            className="flex items-center gap-2 text-lg font-medium text-white"
          >
            <Flame className="h-5 w-5 text-[#ff3d8b]" aria-hidden="true" />
            <span>Real-World Attack Scenario</span>
          </h2>
          <p className="mt-3 text-base leading-[1.7] text-[#e6e6e6]">
            <FormattedText text={risk.realWorldScenario} />
          </p>
        </article>

        <article className="ray-card p-6">
          <h2 className="flex items-center gap-2 text-lg font-medium text-white">
            <Wrench className="h-5 w-5 text-[#22d3ee]" aria-hidden="true" />
            <span>Where &amp; How It Matters (Real-World Use Case)</span>
          </h2>
          <p className="mt-3 text-base leading-[1.7] text-[#e6e6e6]">
            <FormattedText text={risk.realWorldUseCase} />
          </p>
        </article>
      </section>

      {/* How to Check & How to Mitigate */}
      <section aria-labelledby="mobile-testing-heading" className="grid gap-4 lg:grid-cols-2">
        <article className="ray-card p-6">
          <h2
            id="mobile-testing-heading"
            className="flex items-center gap-2 text-lg font-medium text-white"
          >
            <SearchCheck className="h-5 w-5 text-[#22d3ee]" aria-hidden="true" />
            <span>How Testers Check It (MASTG)</span>
          </h2>
          <ul className="mt-4 space-y-3 text-[15px] leading-[1.7] text-[#e6e6e6] sm:text-base">
            {risk.howToCheck.map((item) => (
              <li
                key={item}
                className="rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4"
              >
                <FormattedText text={item} />
              </li>
            ))}
          </ul>
        </article>

        <article className="ray-card p-6">
          <h2 className="flex items-center gap-2 text-lg font-medium text-white">
            <ShieldCheck className="h-5 w-5 text-[#59d499]" aria-hidden="true" />
            <span>How to Fix &amp; Mitigate It</span>
          </h2>
          <ul className="mt-4 space-y-3 text-[15px] leading-[1.7] text-[#e6e6e6] sm:text-base">
            {risk.howToMitigate.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4"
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

      {/* Mobile Testing & Defense Tools */}
      <section aria-labelledby="mobile-tools-heading" className="ray-card-edge p-6">
        <h2
          id="mobile-tools-heading"
          className="font-mono text-xs tracking-[0.06em] text-[#22d3ee] uppercase"
        >
          Common Tools &amp; Technologies Used
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {risk.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-[6px] border border-[#2f3031] bg-[#111214] px-3.5 py-1.5 font-mono text-sm text-white"
            >
              {tool}
            </span>
          ))}
        </div>
      </section>

      {/* Related Dictionary Terms */}
      {relatedGlossaryTerms.length > 0 && (
        <section aria-labelledby="mobile-related-heading" className="space-y-4">
          <h2
            id="mobile-related-heading"
            className="flex items-center gap-2 text-lg font-medium text-white"
          >
            <BookOpen className="h-5 w-5 text-[#22d3ee]" aria-hidden="true" />
            <span>Study Related Cyberwallah Dictionary Entries</span>
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {relatedGlossaryTerms.map((term) => (
              <Link
                key={term.slug}
                href={getDictionaryTermHref(term.slug)}
                className="ray-card-edge block p-5 transition-colors hover:border-[#22d3ee]/50"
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
        aria-label="OWASP Mobile Top 10 risk navigation"
        className="grid gap-4 border-t border-[#1b1c1e] pt-6 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            href={`/owasp/mobile/${prev.slug}`}
            className="ray-card flex items-center justify-between p-5 transition-colors hover:border-[#22d3ee]"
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
            href={`/owasp/mobile/${next.slug}`}
            className="ray-card flex items-center justify-between p-5 transition-colors hover:border-[#22d3ee]"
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

export default function OwaspMobileRiskPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 pt-8 pb-20 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <div className="ray-card p-6 text-base text-[#d4d4d8]">
            Loading OWASP Mobile Top 10 risk briefing...
          </div>
        }
      >
        <OwaspMobileRiskBody params={params} />
      </Suspense>
    </div>
  );
}
