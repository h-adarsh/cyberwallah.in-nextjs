import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { FormattedText } from "@/components/FormattedText";
import {
  OWASP_MOBILE_2024_RISKS,
  OWASP_MOBILE_OVERVIEW,
} from "@/data/owasp-mobile-2024";

export const metadata: Metadata = {
  title: "OWASP Mobile Top 10 (2024 Edition) & MASVS — Guide & Risk Pages",
  description:
    "Latest OWASP Mobile Top 10 (2024) + OWASP MASVS v2.0 guide for Android & iOS apps. Easy-to-understand explanations, real-world scenarios, and clickable M1–M10 deep dives.",
};

export default function OwaspMobileTop10Page() {
  return (
    <div className="mx-auto w-full space-y-12 px-4 pt-24 pb-16 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#9c9c9d]"
      >
        <Link
          href="/owasp"
          className="inline-flex items-center gap-1.5 text-[#d4d4d8] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>OWASP Command Hub</span>
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-white">Mobile Top 10 (2024)</span>
      </nav>

      {/* Hero */}
      <header className="space-y-6">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="ray-badge inline-flex items-center gap-2 border border-[#2f3031] px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d4d4d8]">
              <Smartphone className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
              OWASP Mobile Security Project
            </span>
            <span className="ray-badge border border-[#59d499]/35 bg-[#59d499]/10 px-3 py-1 font-mono text-xs font-medium text-[#59d499]">
              {OWASP_MOBILE_OVERVIEW.edition}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-normal tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
            OWASP Mobile Top 10 (2024 Edition)
          </h1>

          <p className="mt-4 text-base leading-[1.7] text-[#d4d4d8] sm:text-lg">
            {OWASP_MOBILE_OVERVIEW.intro}
          </p>
        </div>

        {/* Mobile Top 10 vs MASVS vs MASTG */}
        <div className="grid gap-4 md:grid-cols-3">
          {OWASP_MOBILE_OVERVIEW.masProjects.map((proj) => (
            <article key={proj.name} className="ray-card p-6">
              <h2 className="text-lg font-medium text-white">{proj.name}</h2>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-[#d4d4d8] sm:text-base">
                {proj.detail}
              </p>
            </article>
          ))}
        </div>
      </header>

      {/* Clickable Top 10 Table */}
      <section aria-labelledby="mobile-table-heading" className="space-y-5">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#ff3d8b]">
              Clickable Vulnerability Index (2024 Edition)
            </span>
            <h2
              id="mobile-table-heading"
              className="mt-1 text-2xl font-medium tracking-tight text-white sm:text-3xl"
            >
              The 10 Most Critical Mobile App Risks
            </h2>
          </div>
          <p className="text-sm text-[#d4d4d8]">
            Click any <strong className="text-white">M1–M10</strong> row for plain-English examples &amp; mobile testing steps.
          </p>
        </div>

        <div className="ray-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#1b1c1e] bg-[#0b0c0e] font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d4d4d8]">
                  <th className="px-4 py-4">#</th>
                  <th className="px-4 py-4">Risk &amp; MASVS Mapping</th>
                  <th className="px-4 py-4">In One Simple Line</th>
                  <th className="px-4 py-4">Main Fix</th>
                  <th className="px-4 py-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1b1c1e]">
                {OWASP_MOBILE_2024_RISKS.map((risk) => (
                  <tr
                    key={risk.code}
                    className="transition-colors hover:bg-[#111214]/80"
                  >
                    <td className="px-4 py-5 align-top">
                      <Link
                        href={`/owasp/mobile/${risk.slug}`}
                        className="inline-flex min-w-[54px] items-center justify-center rounded-[6px] border border-[#ff3d8b]/45 bg-[#2a1220]/85 px-2.5 py-1.5 font-mono text-sm font-semibold text-white transition-colors hover:border-[#22d3ee]"
                      >
                        {risk.code}
                      </Link>
                    </td>
                    <td className="min-w-[240px] px-4 py-5 align-top">
                      <Link
                        href={`/owasp/mobile/${risk.slug}`}
                        className="text-base font-medium text-white transition-colors hover:text-[#22d3ee] sm:text-lg"
                      >
                        {risk.title}
                      </Link>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center rounded-[5px] border border-[#2f3031] bg-[#111214] px-2.5 py-0.5 font-mono text-xs text-[#22d3ee]">
                          {risk.masvsCategory}
                        </span>
                      </div>
                    </td>
                    <td className="min-w-[260px] px-4 py-5 align-top text-sm leading-[1.65] text-[#e6e6e6] sm:text-[15px]">
                      <FormattedText text={risk.inOneLine} />
                    </td>
                    <td className="min-w-[260px] px-4 py-5 align-top text-sm leading-[1.65] text-[#d4d4d8] sm:text-[15px]">
                      <FormattedText text={risk.mainFix} />
                    </td>
                    <td className="px-4 py-5 text-right align-top whitespace-nowrap">
                      <Link
                        href={`/owasp/mobile/${risk.slug}`}
                        className="ray-btn-mist inline-flex min-h-[36px] items-center gap-1.5 px-3.5 py-1.5 text-[13px]"
                      >
                        <span>Open {risk.code}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1b1c1e] bg-[#0b0c0e] px-4 py-3.5 text-sm text-[#d4d4d8]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#59d499]" aria-hidden="true" />
              Latest OWASP Mobile Top 10 (2024)
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#9c9c9d]">
              <CheckCircle2 className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
              Mapped cleanly to OWASP MASVS v2.0 &amp; Android/iOS testing steps
            </span>
          </div>
        </div>
      </section>

      {/* MASVS 2.0 Control Groups Quick Reference */}
      <section aria-labelledby="masvs-groups-heading" className="space-y-4">
        <div>
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#22d3ee]">
            Engineering Blueprint
          </span>
          <h2
            id="masvs-groups-heading"
            className="mt-1 text-2xl font-medium text-white"
          >
            How OWASP MASVS v2.0 Connects to the Mobile Top 10
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OWASP_MOBILE_OVERVIEW.masvsGroups.map((grp) => (
            <div key={grp.code} className="ray-card-edge p-5">
              <p className="font-mono text-xs font-semibold text-[#ff3d8b]">
                {grp.code}
              </p>
              <p className="mt-1.5 text-base font-medium text-white">{grp.title}</p>
              <p className="mt-1.5 text-[15px] leading-[1.6] text-[#d4d4d8]">
                {grp.summary}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
