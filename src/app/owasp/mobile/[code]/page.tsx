import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  BookOpen,
  CheckCircle2,
  Flame,
  Lightbulb,
  SearchCheck,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { FormattedText } from "@/components/FormattedText";
import { JsonLdScript, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { PrevNextNav } from "@/components/ui/Button";
import { DetailPageHeader } from "@/components/ui/DetailPageHeader";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";
import { getTermBySlug } from "@/data/glossary";
import {
  OWASP_MOBILE_2024_RISKS,
  getOwaspMobileRiskBySlug,
} from "@/data/owasp-mobile-2024";
import { CALLOUT_TONES, PAGE_CONTAINER, SURFACES } from "@/lib/ui-tokens";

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

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "OWASP", url: "https://cyberwallah.in/owasp" },
    {
      name: "Mobile Top 10 (2024)",
      url: "https://cyberwallah.in/owasp/mobile",
    },
    {
      name: `${risk.code}: ${risk.title}`,
      url: `https://cyberwallah.in/owasp/mobile/${risk.slug}`,
    },
  ]);

  return (
    <div className="space-y-10">
      <JsonLdScript data={breadcrumbJsonLd} />
      <DetailPageHeader
        breadcrumbs={[
          { label: "OWASP", href: "/owasp" },
          { label: "Mobile Top 10 (2024)", href: "/owasp/mobile" },
          { label: `${risk.code}: ${risk.title}` },
        ]}
        copyUrl={`https://cyberwallah.in/owasp/mobile/${risk.slug}`}
        metaLeft={
          <>
            <span className="inline-flex items-center rounded-md border border-rose-500/35 bg-rose-500/15 px-3 py-1 font-mono text-xs font-semibold text-white">
              {risk.code} · Rank #{risk.rank} (2024)
            </span>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-sans text-xs font-medium text-cyan-300">
              {risk.masvsCategory}
            </span>
          </>
        }
        title={`${risk.code}: ${risk.title}`}
      >
        <div className={`${CALLOUT_TONES.cyan} p-6 sm:p-7`}>
          <p className="flex items-center gap-2 font-sans text-xs font-semibold tracking-[0.06em] text-cyan-300 uppercase">
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
            <span>In Plain English</span>
          </p>
          <p className="mt-2.5 text-base leading-[1.7] text-white sm:text-lg">
            <FormattedText text={risk.plainEnglish} />
          </p>
        </div>

        {/* One-Line Summary & Main Fix */}
        <div className="grid gap-4 lg:grid-cols-2">
          <div className={`${SURFACES.primaryCard} p-6`}>
            <p className="font-sans text-xs font-semibold tracking-[0.06em] text-rose-400 uppercase">
              In One Line
            </p>
            <p className="mt-2 text-base leading-[1.65] text-slate-200">
              <FormattedText text={risk.inOneLine} />
            </p>
          </div>
          <div className={`${SURFACES.primaryCard} p-6`}>
            <p className="font-sans text-xs font-semibold tracking-[0.06em] text-emerald-300 uppercase">
              Main Fix
            </p>
            <p className="mt-2 text-base leading-[1.65] text-slate-200">
              <FormattedText text={risk.mainFix} />
            </p>
          </div>
        </div>
      </DetailPageHeader>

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
          className="font-sans text-xs font-semibold tracking-wider text-[#22d3ee] uppercase"
        >
          Common Tools &amp; Technologies Used
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {risk.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-[6px] border border-[#2f3031] bg-[#111214] px-3.5 py-1.5 font-sans text-sm font-medium text-white"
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
        ariaLabel="OWASP Mobile Top 10 risk navigation"
        prev={
          prev
            ? {
                href: `/owasp/mobile/${prev.slug}`,
                kicker: "Previous Risk",
                title: `${prev.code}: ${prev.title}`,
              }
            : null
        }
        next={
          next
            ? {
                href: `/owasp/mobile/${next.slug}`,
                kicker: "Next Risk",
                title: `${next.code}: ${next.title}`,
              }
            : null
        }
      />
    </div>
  );
}

export default function OwaspMobileRiskPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  return (
    <div className={PAGE_CONTAINER.detail}>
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
