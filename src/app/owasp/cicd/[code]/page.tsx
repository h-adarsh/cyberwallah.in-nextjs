import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { FormattedText } from "@/components/FormattedText";
import { JsonLdScript, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { PrevNextNav } from "@/components/ui/Button";
import { DetailPageHeader } from "@/components/ui/DetailPageHeader";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";
import { getTermBySlug } from "@/data/glossary";
import { OWASP_CICD_RISKS, getOwaspCicdRiskBySlug } from "@/data/owasp-cicd";
import { CALLOUT_TONES, PAGE_CONTAINER, SURFACES } from "@/lib/ui-tokens";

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

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "OWASP", url: "https://cyberwallah.in/owasp" },
    {
      name: "CI/CD Security Risks Top 10",
      url: "https://cyberwallah.in/owasp/cicd",
    },
    {
      name: `${risk.code}: ${risk.title}`,
      url: `https://cyberwallah.in/owasp/cicd/${risk.slug}`,
    },
  ]);

  return (
    <div className={`${PAGE_CONTAINER.detail} space-y-10`}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <DetailPageHeader
        breadcrumbs={[
          { label: "OWASP", href: "/owasp" },
          { label: "CI/CD Security Risks Top 10", href: "/owasp/cicd" },
          { label: `${risk.code}: ${risk.title}` },
        ]}
        copyUrl={`https://cyberwallah.in/owasp/cicd/${risk.slug}`}
        metaLeft={
          <>
            <span className="inline-flex items-center rounded-md border border-rose-500/35 bg-rose-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-white">
              {risk.code} · Rank #{risk.rank}
            </span>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-sans text-xs font-medium text-cyan-300">
              Severity: {risk.severity}
            </span>
            <span className="inline-flex items-center rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-sans text-xs font-medium text-emerald-300">
              OWASP CI/CD Top 10
            </span>
          </>
        }
        title={`${risk.code}: ${risk.title}`}
      >
        <div className={`${CALLOUT_TONES.cyan} max-w-4xl p-5 sm:p-6`}>
          <p className="font-sans text-xs font-semibold tracking-[0.06em] text-cyan-300 uppercase">
            Definition &amp; Context
          </p>
          <p className="mt-2 text-base leading-[1.7] text-slate-100 sm:text-lg">
            {risk.definition}
          </p>
          <p className="mt-3 text-sm leading-[1.7] text-slate-300 sm:text-base">
            {risk.description}
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className={`${SURFACES.primaryCard} p-5 sm:p-6`}>
            <p className="font-sans text-xs font-semibold tracking-[0.06em] text-cyan-300 uppercase">
              In One Line
            </p>
            <p className="mt-2 text-[15px] leading-[1.68] text-slate-200 sm:text-base">
              <FormattedText text={risk.oneLine} />
            </p>
          </div>
          <div className={`${SURFACES.primaryCard} p-5 sm:p-6`}>
            <p className="font-sans text-xs font-semibold tracking-[0.06em] text-emerald-300 uppercase">
              Main Fix
            </p>
            <p className="mt-2 text-[15px] leading-[1.68] text-slate-200 sm:text-base">
              <FormattedText text={risk.mainFix} />
            </p>
          </div>
        </div>
      </DetailPageHeader>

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

      <PrevNextNav
        ariaLabel="Other CI/CD risks"
        prev={
          prev
            ? {
                href: `/owasp/cicd/${prev.slug}`,
                kicker: "Previous Risk",
                title: `${prev.code}: ${prev.title}`,
              }
            : {
                href: "/owasp/cicd",
                kicker: "Overview",
                title: "Back to CI/CD Top 10",
              }
        }
        next={
          next
            ? {
                href: `/owasp/cicd/${next.slug}`,
                kicker: "Next Risk",
                title: `${next.code}: ${next.title}`,
              }
            : null
        }
      />
    </div>
  );
}
