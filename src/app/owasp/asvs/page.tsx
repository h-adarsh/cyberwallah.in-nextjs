import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, KeyRound, Sparkles } from "lucide-react";
import { AsvsAttribution } from "@/components/AsvsAttribution";
import { AsvsHubExplorer } from "@/components/AsvsHubExplorer";
import {
  JsonLdScript,
  buildBreadcrumbJsonLd,
  buildLearningResourceJsonLd,
} from "@/components/JsonLd";
import { BreadcrumbBar } from "@/components/ui/BreadcrumbBar";
import { PrimaryCtaLink, SecondaryCtaLink } from "@/components/ui/Button";
import {
  ASVS_RELEASE_DATE,
  ASVS_STATS,
  ASVS_V4_TO_V5_CHANGES,
  ASVS_VERSION,
  ASVS_VS_TOP10_ROWS,
} from "@/data/asvs";
import { EYEBROW_PILL, PAGE_CONTAINER, SURFACES } from "@/lib/ui-tokens";

export const metadata: Metadata = {
  title: `OWASP ASVS v${ASVS_VERSION} (${ASVS_RELEASE_DATE}) Interactive Guide`,
  description:
    "Explore all 345 requirements across 17 chapters and 80 sections of OWASP ASVS v5.0.0 (May 2025) in plain English—with L1/L2/L3 filters, app-type presets, local verification checklists, and Appendix C crypto standards.",
  alternates: {
    canonical: "https://cyberwallah.in/owasp/asvs",
  },
  openGraph: {
    title: `OWASP ASVS v${ASVS_VERSION} (${ASVS_RELEASE_DATE}) Interactive Guide`,
    description:
      "Plain-English OWASP ASVS v5.0.0 verification guide covering V1–V17, L1–L3 filters, and Appendix C cryptography.",
    url: "https://cyberwallah.in/owasp/asvs",
    images: [{ url: "/og/heroes/owasp-hero.jpg", width: 1200, height: 675 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `OWASP ASVS v${ASVS_VERSION} (${ASVS_RELEASE_DATE}) Interactive Guide`,
    images: ["/og/heroes/owasp-hero.jpg"],
  },
};

export default function OwaspAsvsHubPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "OWASP", url: "https://cyberwallah.in/owasp" },
    { name: `ASVS v${ASVS_VERSION}`, url: "https://cyberwallah.in/owasp/asvs" },
  ]);

  const learningResourceJsonLd = buildLearningResourceJsonLd({
    name: `OWASP ASVS v${ASVS_VERSION} (${ASVS_RELEASE_DATE}) Interactive Reference`,
    description:
      "Interactive engineering verification standard covering all 345 controls across 17 chapters, 80 sections, and Appendix C cryptography.",
    url: "https://cyberwallah.in/owasp/asvs",
    imageUrl: "https://cyberwallah.in/og/heroes/owasp-hero.jpg",
    educationalLevel: "Intermediate",
    learningResourceType: "Verification Standard Hub",
  });

  return (
    <div className={`${PAGE_CONTAINER.hub} space-y-12`}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <JsonLdScript data={learningResourceJsonLd} />

      {/* Header */}
      <header className="space-y-7">
        <BreadcrumbBar
          items={[
            { label: "OWASP", href: "/owasp" },
            { label: `ASVS v${ASVS_VERSION}` },
          ]}
        />

        <div className="max-w-3xl">
          <span className={`${EYEBROW_PILL.cyan} mb-4`}>
            <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
            OWASP ASVS v{ASVS_VERSION} · {ASVS_RELEASE_DATE.toUpperCase()}
          </span>

          <h1 className="mb-4 font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl">
            OWASP ASVS v{ASVS_VERSION} Checklist &amp; Guide
          </h1>

          <p className="mb-7 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            The Application Security Verification Standard gives engineers, architects,
            and VAPT testers exact, testable requirements—rewritten here in plain
            English across all 17 chapters, 80 sections, and 345 requirements.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <PrimaryCtaLink
              href="/owasp/asvs/crypto"
              leadingIcon={<KeyRound className="h-4 w-4" aria-hidden="true" />}
            >
              Explore Appendix C Crypto Table
            </PrimaryCtaLink>
            <SecondaryCtaLink
              href="/owasp"
              leadingIcon={<ArrowLeft className="h-4 w-4 text-slate-400" aria-hidden="true" />}
            >
              Back to OWASP
            </SecondaryCtaLink>
          </div>
        </div>

        {/* 4-Card Snapshot Strip */}
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          <div className={`${SURFACES.primaryCard} p-4`}>
            <p className="font-sans text-2xl font-bold text-white">
              {ASVS_STATS.totalRequirements}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-200">
              Total Requirements
            </p>
            <p className="mt-0.5 text-xs text-slate-400">
              {ASVS_STATS.level2OnlyCount} L2 · {ASVS_STATS.level3OnlyCount} L3 extras
            </p>
          </div>

          <div className={`${SURFACES.primaryCard} p-4`}>
            <p className="font-sans text-2xl font-bold text-emerald-300">
              {ASVS_STATS.level1Count}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-200">
              L1 Controls (20%)
            </p>
            <p className="mt-0.5 text-xs text-slate-400">
              Essential starter hygiene baseline
            </p>
          </div>

          <div className={`${SURFACES.primaryCard} p-4`}>
            <p className="font-sans text-2xl font-bold text-cyan-300">
              {ASVS_STATS.totalChapters} Chapters
            </p>
            <p className="mt-1 text-sm font-medium text-slate-200">
              {ASVS_STATS.totalSections} Sections
            </p>
            <p className="mt-0.5 text-xs text-slate-400">
              V1–V17 across 4 focus domains
            </p>
          </div>

          <div className={`${SURFACES.primaryCard} p-4`}>
            <p className="font-sans text-2xl font-bold text-amber-300">
              {ASVS_RELEASE_DATE}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-200">
              v{ASVS_VERSION} Release
            </p>
            <p className="mt-0.5 text-xs text-slate-400">
              Ref format: v5.0.0-x.y.z
            </p>
          </div>
        </div>
      </header>

      {/* What Changed v4.0.3 -> v5.0.0 */}
      <section
        aria-labelledby="asvs-changes-heading"
        className={`${SURFACES.primaryCard} p-5 sm:p-6`}
      >
        <div className="mb-4 flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-indigo-300">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <h2 id="asvs-changes-heading">
            What Changed from v4.0.3 to v5.0.0
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {ASVS_V4_TO_V5_CHANGES.map((item) => (
            <div
              key={item.title}
              className={`${SURFACES.nestedCard} p-4`}
            >
              <h3 className="font-sans text-sm font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* OWASP ASVS vs. Top 10 Compact Comparison Table */}
      <section
        id="asvs-vs-top10"
        aria-labelledby="asvs-vs-top10-heading"
        className={`${SURFACES.primaryCard} scroll-mt-24 p-5 sm:p-6`}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2
            id="asvs-vs-top10-heading"
            className="font-sans text-lg font-semibold text-white sm:text-xl"
          >
            OWASP ASVS v5.0.0 vs. OWASP Top 10
          </h2>
          <Link
            href="/standards/owasp-web-asvs"
            className="inline-flex min-h-[40px] items-center gap-1.5 font-sans text-xs font-semibold text-cyan-300 hover:text-cyan-200"
          >
            <span>Read Standard Summary</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="-mx-2 overflow-x-auto px-2">
          <table className="w-full min-w-[580px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="py-2.5 pr-4">Dimension</th>
                <th className="py-2.5 pr-4 text-cyan-300">OWASP ASVS v5.0.0</th>
                <th className="py-2.5 text-indigo-300">OWASP Top 10</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-slate-200">
              {ASVS_VS_TOP10_ROWS.map((row) => (
                <tr key={row.dimension} className="align-top">
                  <td className="py-3 pr-4 font-semibold text-white">
                    {row.dimension}
                  </td>
                  <td className="py-3 pr-4 leading-relaxed text-slate-300">
                    {row.asvs}
                  </td>
                  <td className="py-3 leading-relaxed text-slate-300">
                    {row.top10}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Chapter Explorer */}
      <AsvsHubExplorer />

      {/* CC BY-SA 4.0 Attribution & Non-Certification Disclaimer */}
      <AsvsAttribution />
    </div>
  );
}
