import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  Scale,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import StandardChecklist from "@/components/StandardChecklist";
import CopyLinkButton from "@/components/CopyLinkButton";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";
import { getTermBySlug } from "@/data/glossary";
import { SECURITY_STANDARDS, getStandardBySlug } from "@/data/standards";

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
    title: "DPDP Act (DPDPA) 2023 Compliance Guide | Cyberwallah",
    description:
      "Plain-English guide to India's DPDP Act 2023: Data Fiduciary duties, consent notices, breach reporting, ₹250 Cr penalties, and a readiness checklist.",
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

  return (
    <div className="mx-auto w-full max-w-5xl space-y-10 px-4 pt-8 pb-20 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-400"
      >
        <Link
          href="/standards"
          className="transition-colors hover:text-cyan-300"
        >
          Standards
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href="/standards"
          className="inline-flex items-center gap-1 transition-colors hover:text-cyan-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{standard.group}</span>
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-white">{standard.shortName}</span>
      </nav>

      {/* Open Hero + Key Metrics Strip */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-[6px] border border-[#ff3d8b]/45 bg-[#2a1220]/85 px-2.5 py-1 font-sans text-[11px] font-semibold tracking-wide text-white">
            {standard.code} · {standard.regions.join(" / ")}
          </span>
          <span className="ray-badge border border-white/10 px-3 py-1 font-sans text-[11px] font-semibold tracking-wide text-[#22d3ee]">
            Type: {isMandatory ? "Mandatory Law" : "Voluntary Framework"}
          </span>
          <span className="ray-badge border border-white/10 px-3 py-1 font-sans text-[11px] font-semibold tracking-wide text-[#e6e6e6]">
            {standard.latestVersion}
          </span>
          <span className="ray-badge border border-white/10 px-3 py-1 font-sans text-[11px] font-semibold tracking-wide text-[#d4d4d8]">
            {standard.keyControlMetric}
          </span>
          <span className="ray-badge border border-[#59d499]/35 bg-[#59d499]/10 px-3 py-1 font-sans text-[11px] font-semibold tracking-wide text-[#59d499]">
            {standard.group}
          </span>
        </div>

        <h1 className="font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {standard.name}
        </h1>

        <div className="ray-card-edge max-w-4xl p-5 sm:p-6">
          <p className="font-sans text-[11px] font-semibold tracking-wide text-[#22d3ee] uppercase">
            Overview &amp; Purpose
          </p>
          <p className="mt-2 text-base leading-[1.7] text-[#e6e6e6] sm:text-lg">
            {standard.overview}
          </p>
        </div>

        {/* One-line + How It Is Used */}
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="ray-card p-5 sm:p-6">
            <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[#22d3ee] uppercase">
              In One Line
            </p>
            <p className="mt-2 text-[15px] leading-[1.68] text-[#e6e6e6] sm:text-base">
              {standard.tagline}
            </p>
          </div>
          <div className="ray-card p-5 sm:p-6">
            <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[#59d499] uppercase">
              How It Is Used
            </p>
            <p className="mt-2 text-[15px] leading-[1.68] text-[#e6e6e6] sm:text-base">
              {standard.howUsedSummary}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="#checklist"
            className="ray-btn-mist inline-flex min-h-[40px] items-center gap-2 px-4 text-xs font-semibold"
          >
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Open Interactive Checklist</span>
          </a>
          <Link
            href={`/standards?left=${standard.slug}#compare`}
            className="ray-btn-dark inline-flex min-h-[40px] items-center gap-2 px-4 text-xs font-medium"
          >
            <Scale className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
            <span>Compare Against Another Standard</span>
          </Link>
          <CopyLinkButton
            url={`/standards/${standard.slug}`}
            className="min-h-[40px] px-4 text-xs font-medium"
          />
          {standard.owaspHubHref && (
            <Link
              href={standard.owaspHubHref}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#ff3d8b]/40 bg-[#ff3d8b]/10 px-4 text-xs font-semibold text-[#ff9ec4] transition hover:bg-[#ff3d8b]/20"
            >
              <span>Explore OWASP Command Hub</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </header>

      {/* OWASP Hub Bridge Callout when applicable */}
      {standard.owaspHubHref && (
        <section className="ray-card-edge p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#ff3d8b]">
                Live Technical Risks on Cyberwallah
              </p>
              <h2 className="mt-1.5 text-lg font-medium text-white">
                Pair OWASP ASVS v5.0 (May 2025) with OWASP Top 10:2025
              </h2>
              <p className="mt-1 text-sm text-[#9c9c9d]">
                Inspect every individual Web (2025), API Security, LLM / GenAI, and Mobile
                OWASP Top 10 vulnerability category inside our dedicated OWASP Command Hub.
              </p>
            </div>
            <Link
              href={standard.owaspHubHref}
              className="ray-btn-mist inline-flex min-h-[40px] shrink-0 items-center gap-2 px-4 text-xs font-semibold"
            >
              <span>Open /owasp Hub</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}

      {/* Issuing Body / Scope & Certification — matches CWEs & CVEs two-column layout */}
      <section aria-labelledby="authority-cert-heading" className="grid gap-4 lg:grid-cols-2">
        <div className="ray-card-edge p-5 sm:p-6">
          <h2
            id="authority-cert-heading"
            className="flex items-center gap-2 text-base font-medium text-white"
          >
            <Building2 className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
            <span>Issuing Body &amp; Where It Is Used</span>
          </h2>
          <div className="mt-3 space-y-2.5 text-sm text-[#e6e6e6]">
            <div className="rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] px-3.5 py-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#22d3ee]">
                Issuing Body
              </p>
              <p className="mt-1 leading-relaxed">{standard.issuingBody}</p>
            </div>
            <div className="rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] px-3.5 py-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#22d3ee]">
                Where It Is Used
              </p>
              <p className="mt-1 leading-relaxed">{standard.whereUsed}</p>
            </div>
            <div className="rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] px-3.5 py-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#9c9c9d]">
                Target Industries &amp; Regions
              </p>
              <p className="mt-1 font-mono text-xs text-[#d4d4d8]">
                {standard.regions.join(" · ")} — {standard.industries.join(", ")}
              </p>
            </div>
          </div>
        </div>

        <div className="ray-card-edge p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-medium text-white">
            <Award className="h-4 w-4 text-[#59d499]" aria-hidden="true" />
            <span>Certification, Auditing &amp; Licensing</span>
          </h2>
          <div className="mt-3 space-y-2.5 text-sm text-[#e6e6e6]">
            <div className="rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] px-3.5 py-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#59d499]">
                Who Audits or Enforces
              </p>
              <p className="mt-1 leading-relaxed">
                {standard.certificationAndLicensing.whoAudits}
              </p>
            </div>
            <div className="rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] px-3.5 py-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#59d499]">
                How Organizations Comply / Certify
              </p>
              <p className="mt-1 leading-relaxed">
                {standard.certificationAndLicensing.howCertified}
              </p>
            </div>
            <div className="rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] px-3.5 py-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#9c9c9d]">
                Document &amp; Audit Cost Model
              </p>
              <p className="mt-1 leading-relaxed">
                {standard.certificationAndLicensing.costModel}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Penalties vs Benefits — two-column matching cards */}
      <section aria-labelledby="impact-heading" className="grid gap-4 lg:grid-cols-2">
        <div className="ray-card-edge p-5 sm:p-6">
          <h2
            id="impact-heading"
            className="flex items-center gap-2 text-base font-medium text-white"
          >
            <ShieldAlert className="h-4 w-4 text-[#ff3d8b]" aria-hidden="true" />
            <span>Penalties &amp; Consequences of Non-Compliance</span>
          </h2>
          <div className="mt-3 rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] px-4 py-3.5 text-sm leading-relaxed text-[#e6e6e6]">
            {standard.penaltiesAndBenefits.penalties}
          </div>
        </div>

        <div className="ray-card-edge p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-medium text-white">
            <TrendingUp className="h-4 w-4 text-[#59d499]" aria-hidden="true" />
            <span>Benefits &amp; Strategic Business Trust</span>
          </h2>
          <div className="mt-3 rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] px-4 py-3.5 text-sm leading-relaxed text-[#e6e6e6]">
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

      {/* Related Glossary Concepts */}
      {relatedTerms.length > 0 && (
        <section aria-labelledby="related-terms-heading" className="ray-card-edge space-y-4 p-5 sm:p-6">
          <div>
            <h2
              id="related-terms-heading"
              className="text-base font-medium text-white"
            >
              Connected Dictionary Concepts
            </h2>
            <p className="mt-1 text-xs text-[#9c9c9d]">
              Review the exact underlying cybersecurity concepts linked directly inside the
              Cyberwallah dictionary.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTerms.map((term) => (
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
                <p className="mt-1 line-clamp-2 text-xs text-[#9c9c9d]">{term.plainEnglish}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Prev / Next Standard Navigation */}
      <nav
        aria-label="Other standards"
        className="flex flex-col gap-3 border-t border-[#1b1c1e] pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        {prevStandard ? (
          <Link
            href={`/standards/${prevStandard.slug}`}
            className="ray-card-edge inline-flex items-center gap-2.5 px-4 py-3 text-sm text-[#d4d4d8] transition hover:border-[#36393f] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
            <span>
              <span className="block text-[10px] uppercase tracking-wider text-[#808285]">
                Previous Standard
              </span>
              <span className="font-medium text-white">{prevStandard.shortName}</span>
            </span>
          </Link>
        ) : (
          <Link
            href="/standards"
            className="ray-card-edge inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#d4d4d8] transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Standards</span>
          </Link>
        )}

        {nextStandard && (
          <Link
            href={`/standards/${nextStandard.slug}`}
            className="ray-card-edge inline-flex items-center justify-between gap-2.5 px-4 py-3 text-right text-sm text-[#d4d4d8] transition hover:border-[#36393f] hover:text-white sm:justify-end"
          >
            <span>
              <span className="block text-[10px] uppercase tracking-wider text-[#808285]">
                Next Standard
              </span>
              <span className="font-medium text-white">{nextStandard.shortName}</span>
            </span>
            <ArrowRight className="h-4 w-4 text-[#59d499]" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </div>
  );
}
