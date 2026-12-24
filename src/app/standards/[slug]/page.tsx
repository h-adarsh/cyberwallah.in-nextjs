import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CalendarClock,
  Scale,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import StandardChecklist from "@/components/StandardChecklist";
import Iso27001ReferenceProfile from "@/components/Iso27001ReferenceProfile";
import { JsonLdScript, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { PrevNextNav, PrimaryCtaLink, SecondaryCtaLink } from "@/components/ui/Button";
import { DetailPageHeader } from "@/components/ui/DetailPageHeader";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";
import {
  DPDPA_DISCLAIMER,
  DPDPA_MODULES,
  DPDPA_PHASED_TIMELINE,
} from "@/data/dpdpa-basics";
import { getTermBySlug } from "@/data/glossary";
import { SECURITY_STANDARDS, getStandardBySlug } from "@/data/standards";
import { CALLOUT_TONES, PAGE_CONTAINER, SURFACES } from "@/lib/ui-tokens";

export const dynamicParams = false;

const STANDARDS_SEO_OVERRIDES: Record<
  string,
  { title: string; description: string }
> = {
  "pci-dss": {
    title: "PCI DSS Requirements & Controls Explained | Cyberwallah",
    description:
      "Learn the 12 PCI DSS requirements, scoping basics, cardholder data protection, penalties, and an interactive readiness checklist in plain English.",
  },
  "dpdp-act": {
    title: "DPDP Act 2023 & DPDP Rules 2025 Guide | Cyberwallah",
    description:
      "What is DPDP / DPDPA? Complete guide to India's DPDP Act 2023 & DPDP Rules 2025: 13 Nov 2025 to 13 May 2027 timeline, Data Fiduciary consent, Rule 6 security, ₹250 Cr fines & checklist.",
  },
  "soc-2": {
    title: "SOC 2 Certification & Trust Criteria Guide | Cyberwallah",
    description:
      "SOC 2 Type I vs Type II explained plainly: the 5 Trust Services Criteria, audit evidence checklist, costs, timelines, and who actually needs SOC 2.",
  },
};

export function generateStaticParams() {
  return SECURITY_STANDARDS.map((standard) => ({
    slug: standard.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const standard = getStandardBySlug(slug);
  if (!standard) {
    return { title: "Standard Not Found" };
  }

  const override = STANDARDS_SEO_OVERRIDES[standard.slug];
  const canonicalUrl = `https://cyberwallah.in/standards/${standard.slug}`;
  if (override) {
    return {
      title: {
        absolute: override.title,
      },
      description: override.description,
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        title: override.title,
        description: override.description,
        url: canonicalUrl,
      },
      twitter: {
        card: "summary_large_image",
        title: override.title,
        description: override.description,
      },
    };
  }

  return {
    title: `${standard.shortName} — Security Standard Profile & Checklist`,
    description: `${standard.name} (${standard.latestVersion}): overview, issuing body, where and how it is used, interactive readiness checklist, certification costs, and penalties.`,
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export default async function StandardProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const standard = getStandardBySlug(slug);
  if (!standard) {
    notFound();
  }

  const isMandatory = standard.enforcement === "Mandatory Law / Regulation";
  const currentIndex = SECURITY_STANDARDS.findIndex((s) => s.slug === standard.slug);
  const prevStandard = currentIndex > 0 ? SECURITY_STANDARDS[currentIndex - 1] : null;
  const nextStandard =
    currentIndex >= 0 && currentIndex < SECURITY_STANDARDS.length - 1
      ? SECURITY_STANDARDS[currentIndex + 1]
      : null;

  const relatedTerms = standard.relatedGlossarySlugs
    .map((termSlug) => getTermBySlug(termSlug))
    .filter((term): term is NonNullable<typeof term> => Boolean(term));

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "Standards", url: "https://cyberwallah.in/standards" },
    { name: standard.group, url: "https://cyberwallah.in/standards" },
    {
      name: standard.shortName,
      url: `https://cyberwallah.in/standards/${standard.slug}`,
    },
  ]);

  return (
    <div className={`${PAGE_CONTAINER.detail} space-y-10`}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <DetailPageHeader
        breadcrumbs={[
          { label: "Standards", href: "/standards" },
          { label: standard.group, href: "/standards" },
          { label: standard.shortName },
        ]}
        copyUrl={`/standards/${standard.slug}`}
        metaLeft={
          <>
            <span className="inline-flex items-center rounded-md border border-rose-500/35 bg-rose-500/15 px-2.5 py-1 font-sans text-[11px] font-semibold tracking-wide text-white">
              {standard.code} · {standard.regions.join(" / ")}
            </span>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-sans text-[11px] font-semibold tracking-wide text-cyan-300">
              Type: {isMandatory ? "Mandatory Law" : "Voluntary Framework"}
            </span>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-sans text-[11px] font-semibold tracking-wide text-slate-200">
              {standard.latestVersion}
            </span>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-sans text-[11px] font-semibold tracking-wide text-slate-300">
              {standard.keyControlMetric}
            </span>
            <span className="inline-flex items-center rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-sans text-[11px] font-semibold tracking-wide text-emerald-300">
              {standard.group}
            </span>
          </>
        }
        title={
          standard.slug === "dpdp-act"
            ? "DPDP Act 2023 & DPDP Rules 2025: Complete Guide for Beginners & Devs"
            : standard.name
        }
        actions={
          <>
            <PrimaryCtaLink
              href="#checklist"
              showArrow={false}
              leadingIcon={<ShieldCheck className="h-4 w-4" aria-hidden="true" />}
            >
              Open Interactive Checklist
            </PrimaryCtaLink>
            <SecondaryCtaLink
              href={`/standards?left=${standard.slug}#compare`}
              leadingIcon={<Scale className="h-4 w-4 text-cyan-300" aria-hidden="true" />}
            >
              Compare Against Another Standard
            </SecondaryCtaLink>
            {standard.owaspHubHref && (
              <SecondaryCtaLink href={standard.owaspHubHref}>
                Explore OWASP
              </SecondaryCtaLink>
            )}
          </>
        }
      >
        <div className={`${CALLOUT_TONES.cyan} mt-2 max-w-4xl p-5 sm:p-6`}>
          <p className="font-sans text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
            Overview &amp; Purpose
          </p>
          <p className="mt-2 font-sans text-base leading-[1.7] text-slate-100 sm:text-lg">
            {standard.overview}
          </p>
        </div>
      </DetailPageHeader>

      {standard.slug === "iso-27001" ? (
        <Iso27001ReferenceProfile standard={standard} />
      ) : (
        <>

        {standard.slug === "dpdp-act" && (
          <section
            aria-labelledby="dpdp-act-timeline-heading"
            className={`${SURFACES.primaryCard} max-w-4xl p-5 sm:p-6`}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2
                id="dpdp-act-timeline-heading"
                className="flex items-center gap-2 font-sans text-base font-semibold text-white"
              >
                <CalendarClock className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>DPDP Act 2023 &amp; DPDP Rules 2025 Enforcement Timeline</span>
              </h2>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-sans text-[11px] font-semibold text-slate-300">
                Status as of Dec 2026
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className={`border-b ${SURFACES.divider} text-xs font-semibold uppercase tracking-wider text-slate-400`}>
                    <th className="py-2 pr-4 font-sans">Date</th>
                    <th className="py-2 pr-4 font-sans">Milestone</th>
                    <th className="py-2 pr-4 font-sans">Status</th>
                    <th className="py-2 font-sans">What Applies</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm">
                  {DPDPA_PHASED_TIMELINE.map((row) => (
                    <tr key={row.date} className="align-top">
                      <td className="py-2.5 pr-4 font-semibold whitespace-nowrap text-cyan-300">
                        {row.date}
                      </td>
                      <td className="py-2.5 pr-4 font-medium text-white">
                        {row.phase}
                      </td>
                      <td className="py-2.5 pr-4 whitespace-nowrap text-slate-300">
                        {row.status}
                      </td>
                      <td className="py-2.5 leading-relaxed text-slate-300">
                        {row.summary}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* One-line + How It Is Used */}
        <div className="grid gap-4 lg:grid-cols-2">
          <div className={`${SURFACES.primaryCard} p-5 sm:p-6`}>
            <p className="font-sans text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
              In One Line
            </p>
            <p className="mt-2 font-sans text-[15px] leading-[1.68] text-slate-200 sm:text-base">
              {standard.tagline}
            </p>
          </div>
          <div className={`${SURFACES.primaryCard} p-5 sm:p-6`}>
            <p className="font-sans text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
              How It Is Used
            </p>
            <p className="mt-2 font-sans text-[15px] leading-[1.68] text-slate-200 sm:text-base">
              {standard.howUsedSummary}
            </p>
          </div>
        </div>

      {/* OWASP Hub Bridge Callout when applicable */}
      {standard.owaspHubHref && (
        <section className={`${SURFACES.primaryCard} p-5 sm:p-6`}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-rose-400">
                Live Technical Risks on Cyberwallah
              </p>
              <h2 className="mt-1.5 text-lg font-medium text-white">
                Pair OWASP ASVS v5.0 (May 2025) with OWASP Top 10:2025
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Inspect every individual Web (2025), API Security, LLM / GenAI, and Mobile
                OWASP Top 10 vulnerability category inside our dedicated OWASP hub.
              </p>
            </div>
            <PrimaryCtaLink href={standard.owaspHubHref} className="shrink-0">
              Open OWASP
            </PrimaryCtaLink>
          </div>
        </section>
      )}

      {/* Issuing Body / Scope & Certification — matches CWEs & CVEs two-column layout */}
      <section aria-labelledby="authority-cert-heading" className="grid gap-4 lg:grid-cols-2">
        <div className={`${SURFACES.primaryCard} p-5 sm:p-6`}>
          <h2
            id="authority-cert-heading"
            className="flex items-center gap-2 font-sans text-base font-medium text-white"
          >
            <Building2 className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            <span>Issuing Body &amp; Where It Is Used</span>
          </h2>
          <div className="mt-3 space-y-2.5">
            <div className={`${SURFACES.nestedCard} px-3.5 py-3`}>
              <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                Issuing Body
              </p>
              <p className="mt-1 font-sans text-sm leading-relaxed text-slate-300">
                {standard.issuingBody}
              </p>
            </div>
            <div className={`${SURFACES.nestedCard} px-3.5 py-3`}>
              <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                Where It Is Used
              </p>
              <p className="mt-1 font-sans text-sm leading-relaxed text-slate-300">
                {standard.whereUsed}
              </p>
            </div>
            <div className={`${SURFACES.nestedCard} px-3.5 py-3`}>
              <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Target Industries &amp; Regions
              </p>
              <p className="mt-1 font-sans text-sm leading-relaxed text-slate-300">
                {standard.regions.join(" · ")} — {standard.industries.join(", ")}
              </p>
            </div>
          </div>
        </div>

        <div className={`${SURFACES.primaryCard} p-5 sm:p-6`}>
          <h2 className="flex items-center gap-2 font-sans text-base font-medium text-white">
            <Award className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            <span>Certification, Auditing &amp; Licensing</span>
          </h2>
          <div className="mt-3 space-y-2.5">
            <div className={`${SURFACES.nestedCard} px-3.5 py-3`}>
              <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                Who Audits or Enforces
              </p>
              <p className="mt-1 font-sans text-sm leading-relaxed text-slate-300">
                {standard.certificationAndLicensing.whoAudits}
              </p>
            </div>
            <div className={`${SURFACES.nestedCard} px-3.5 py-3`}>
              <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                How Organizations Comply / Certify
              </p>
              <p className="mt-1 font-sans text-sm leading-relaxed text-slate-300">
                {standard.certificationAndLicensing.howCertified}
              </p>
            </div>
            <div className={`${SURFACES.nestedCard} px-3.5 py-3`}>
              <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Document &amp; Audit Cost Model
              </p>
              <p className="mt-1 font-sans text-sm leading-relaxed text-slate-300">
                {standard.certificationAndLicensing.costModel}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Penalties vs Benefits — two-column matching cards */}
      <section aria-labelledby="impact-heading" className="grid gap-4 lg:grid-cols-2">
        <div className={`${SURFACES.primaryCard} p-5 sm:p-6`}>
          <h2
            id="impact-heading"
            className="flex items-center gap-2 font-sans text-base font-medium text-white"
          >
            <ShieldAlert className="h-4 w-4 text-rose-400" aria-hidden="true" />
            <span>Penalties &amp; Consequences of Non-Compliance</span>
          </h2>
          <div className={`${SURFACES.nestedCard} mt-3 px-4 py-3.5 font-sans text-sm leading-relaxed text-slate-300`}>
            {standard.penaltiesAndBenefits.penalties}
          </div>
        </div>

        <div className={`${SURFACES.primaryCard} p-5 sm:p-6`}>
          <h2 className="flex items-center gap-2 font-sans text-base font-medium text-white">
            <TrendingUp className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            <span>Benefits &amp; Strategic Business Trust</span>
          </h2>
          <div className={`${SURFACES.nestedCard} mt-3 px-4 py-3.5 font-sans text-sm leading-relaxed text-slate-300`}>
            {standard.penaltiesAndBenefits.benefits}
          </div>
        </div>
      </section>

      {/* Interactive Readiness Checklist */}
      <StandardChecklist
        standardSlug={standard.slug}
        standardName={standard.shortName}
        standardCode={standard.code}
        latestVersion={standard.latestVersion}
        items={standard.readinessChecklist}
      />

      {/* Bi-directional Links to DPDPA Basics Visual Track */}
      {standard.slug === "dpdp-act" && (
        <section
          aria-labelledby="dpdpa-basics-track-heading"
          className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                Visual Companion Track · LAW vs. PRACTICE
              </p>
              <h2
                id="dpdpa-basics-track-heading"
                className="mt-1 flex items-center gap-2 font-sans text-lg font-semibold text-white"
              >
                <BookOpen className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>Learn Step-by-Step in DPDPA Basics (6 Modules)</span>
              </h2>
            </div>
            <PrimaryCtaLink href="/basics/dpdpa" accent="amber" className="shrink-0">
              Open DPDPA Basics
            </PrimaryCtaLink>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {DPDPA_MODULES.map((mod) => (
              <Link
                key={mod.slug}
                href={`/basics/dpdpa/${mod.slug}`}
                className={`${SURFACES.nestedCard} group min-h-[44px] p-3.5 transition hover:border-cyan-400/50`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-wide text-cyan-300">
                    {mod.badge}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-cyan-300"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1 text-sm font-medium text-white transition group-hover:text-cyan-300">
                  {mod.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
        </>
      )}

      {/* Related Glossary Concepts */}
      {relatedTerms.length > 0 && (
        <section aria-labelledby="related-terms-heading" className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
          <div>
            <h2
              id="related-terms-heading"
              className="text-base font-medium text-white"
            >
              Connected Dictionary Concepts
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Review the exact underlying cybersecurity concepts linked directly inside the
              Cyberwallah dictionary.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTerms.map((term) => (
              <Link
                key={term.slug}
                href={getDictionaryTermHref(term.slug)}
                className={`${SURFACES.nestedCard} group min-h-[44px] p-3.5 transition hover:border-cyan-400/50`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-white transition group-hover:text-cyan-300">
                    {term.term}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-cyan-300"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-slate-400">{term.plainEnglish}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <PrevNextNav
        ariaLabel="Other standards"
        prev={
          prevStandard
            ? {
                href: `/standards/${prevStandard.slug}`,
                kicker: "Previous Standard",
                title: prevStandard.shortName,
              }
            : {
                href: "/standards",
                kicker: "Overview",
                title: "Back to All Standards",
              }
        }
        next={
          nextStandard
            ? {
                href: `/standards/${nextStandard.slug}`,
                kicker: "Next Standard",
                title: nextStandard.shortName,
              }
            : null
        }
      />

      {standard.slug === "dpdp-act" && (
        <p className={`border-t ${SURFACES.divider} pt-5 text-center text-xs text-slate-400`}>
          {DPDPA_DISCLAIMER}
        </p>
      )}
    </div>
  );
}
