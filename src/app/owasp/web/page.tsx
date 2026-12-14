import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Database,
  Globe,
} from "lucide-react";
import {
  OWASP_2025_STATS,
  OWASP_TIMELINE_FACTS,
  OWASP_WEB_2025_RISKS,
} from "@/data/owasp-web-2025";

export const metadata: Metadata = {
  title: "OWASP Web Top 10 (2025 Edition) — Table & Vulnerability Guides",
  description:
    "Latest OWASP Top 10:2025 (8th edition) for Web Applications. Explore the clickable A01–A10 table, severity, CWE counts, and deep-dive vulnerability pages.",
};

export default function OwaspWebTop10Page() {
  return (
    <div className="mx-auto w-full space-y-12 px-4 pt-24 pb-16 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6a6b6c]"
      >
        <Link
          href="/owasp"
          className="inline-flex items-center gap-1 text-[#9c9c9d] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>OWASP Command Hub</span>
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-white">Web Application Top 10 (2025)</span>
      </nav>

      {/* Hero + Section 1: OWASP in 30 Seconds */}
      <header className="space-y-6">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="ray-badge inline-flex items-center gap-2 border border-[#2f3031] px-2.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9c9c9d]">
              <Globe className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />
              Web Application Top 10 · {OWASP_TIMELINE_FACTS.edition}
            </span>
            <span className="ray-badge border border-[#59d499]/35 bg-[#59d499]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#59d499]">
              Updated {OWASP_TIMELINE_FACTS.cadence}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-normal tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
            OWASP Top 10:2025 for Web Applications
          </h1>

          <p className="mt-4 text-base leading-[1.7] text-[#d4d4d8] sm:text-lg">
            Plain-English guides and real-world scenarios for the{" "}
            <strong className="font-medium text-white">latest 8th edition (2025)</strong>{" "}
            of the OWASP Web Top 10. Start with the 30-second overview below, then click
            any risk (<strong className="text-white">A01–A10</strong>) to see how attackers exploit it in real apps and how engineers fix it.
          </p>
        </div>

        {/* OWASP in 30 seconds + Dataset Strip */}
        <div className="grid gap-4 lg:grid-cols-12">
          <section
            aria-labelledby="owasp-30sec-heading"
            className="ray-card p-6 sm:p-7 lg:col-span-7"
          >
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-[#ff3d8b]" aria-hidden="true" />
              <h2
                id="owasp-30sec-heading"
                className="text-xl font-medium text-white"
              >
                OWASP in 30 Seconds
              </h2>
            </div>

            <dl className="mt-4 space-y-3 text-[15px] leading-[1.68] sm:text-base">
              <div className="rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4">
                <dt className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#22d3ee]">
                  What is OWASP
                </dt>
                <dd className="mt-1.5 text-[#e6e6e6]">
                  The <strong className="font-medium text-white">Open Worldwide Application Security Project (OWASP)</strong>{" "}
                  is an open, international non-profit community that helps organisations
                  build, buy, and maintain trustworthy applications and APIs.
                </dd>
              </div>
              <div className="rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4">
                <dt className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#22d3ee]">
                  What the Top 10 Is
                </dt>
                <dd className="mt-1.5 text-[#e6e6e6]">
                  An awareness list of the most critical web application security risks—a{" "}
                  <strong className="font-medium text-white">starting point, not a complete checklist</strong>.
                </dd>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4">
                  <dt className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9c9c9d]">
                    Timeline
                  </dt>
                  <dd className="mt-1.5 text-[#e6e6e6]">
                    Started in <strong className="text-white">{OWASP_TIMELINE_FACTS.founded}</strong> · First Top 10 in{" "}
                    <strong className="text-white">{OWASP_TIMELINE_FACTS.firstTop10}</strong>.
                  </dd>
                </div>
                <div className="rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4">
                  <dt className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9c9c9d]">
                    Release Cadence
                  </dt>
                  <dd className="mt-1.5 text-[#e6e6e6]">
                    Updated every few years ({OWASP_TIMELINE_FACTS.cadence}) — 8th edition.
                  </dd>
                </div>
              </div>
            </dl>
          </section>

          <section
            aria-labelledby="owasp-dataset-heading"
            className="ray-card flex flex-col justify-between p-6 sm:p-7 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-2">
                <Database className="h-5 w-5 text-[#22d3ee]" aria-hidden="true" />
                <h2
                  id="owasp-dataset-heading"
                  className="text-xl font-medium text-white"
                >
                  Where the 2025 Data Came From
                </h2>
              </div>
              <p className="mt-1.5 text-sm text-[#9c9c9d]">
                Real-world vulnerability telemetry behind the 2025 rankings:
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {OWASP_2025_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[10px] border border-[#1b1c1e] bg-[#0b0c0e] p-4"
                  >
                    <p className="font-mono text-2xl font-semibold text-white">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#e6e6e6]">
                      {stat.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#9c9c9d]">{stat.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-[10px] border border-[#2f3031] bg-[#111214] p-4 text-sm leading-[1.68] text-[#d4d4d8]">
              <strong className="font-medium text-white">Why It Matters:</strong>{" "}
              Attackers reach applications through many different paths. The Top 10
              gives engineering, VAPT, and business teams one shared, ranked starting point.
            </div>
          </section>
        </div>
      </header>

      {/* Clickable 2025 Top 10 at a Glance Table */}
      <section aria-labelledby="top-10-table-heading" className="space-y-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#ff3d8b]">
              Clickable Vulnerability Index
            </span>
            <h2
              id="top-10-table-heading"
              className="mt-1 text-2xl font-medium tracking-tight text-white sm:text-3xl"
            >
              The 2025 Web Top 10 at a Glance
            </h2>
          </div>
          <p className="text-sm text-[#9c9c9d]">
            Click any <strong className="text-white">A01–A10</strong> risk to read simple examples, attack steps &amp; fixes.
          </p>
        </div>

        <div className="ray-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-[#1b1c1e] bg-[#0b0c0e] font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9c9c9d]">
                  <th className="px-4 py-3.5">#</th>
                  <th className="px-4 py-3.5">Risk &amp; Metadata</th>
                  <th className="px-4 py-3.5">In One Line</th>
                  <th className="px-4 py-3.5">Main Fix</th>
                  <th className="px-4 py-3.5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1b1c1e]">
                {OWASP_WEB_2025_RISKS.map((risk) => (
                  <tr
                    key={risk.code}
                    className="transition-colors hover:bg-[#111214]/80"
                  >
                    <td className="px-4 py-4 align-top">
                      <Link
                        href={`/owasp/web/${risk.slug}`}
                        className="inline-flex min-w-[58px] items-center justify-center rounded-[6px] border border-[#ff3d8b]/45 bg-[#2a1220]/85 px-2.5 py-1.5 font-mono text-xs font-semibold text-white transition-colors hover:border-[#22d3ee]"
                      >
                        {risk.code}
                      </Link>
                    </td>
                    <td className="min-w-[240px] px-4 py-4 align-top">
                      <Link
                        href={`/owasp/web/${risk.slug}`}
                        className="text-base font-medium text-white transition-colors hover:text-[#22d3ee] sm:text-lg"
                      >
                        {risk.title}
                      </Link>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center rounded-[5px] border border-[#2f3031] bg-[#111214] px-2.5 py-0.5 font-mono text-xs text-[#d4d4d8]">
                          CWEs: {risk.cweCount}
                        </span>
                        <span className="inline-flex items-center rounded-[5px] border border-[#2f3031] bg-[#111214] px-2.5 py-0.5 font-mono text-xs text-[#22d3ee]">
                          Severity: {risk.severity}
                        </span>
                      </div>
                    </td>
                    <td className="min-w-[250px] px-4 py-4 align-top text-sm leading-[1.68] text-[#e6e6e6] sm:text-[15px]">
                      {risk.oneLine}
                    </td>
                    <td className="min-w-[250px] px-4 py-4 align-top text-sm leading-[1.68] text-[#d4d4d8] sm:text-[15px]">
                      {risk.mainFix}
                    </td>
                    <td className="px-4 py-4 text-right align-top whitespace-nowrap">
                      <Link
                        href={`/owasp/web/${risk.slug}`}
                        className="ray-btn-mist inline-flex min-h-[36px] items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium sm:text-sm"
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
        </div>
      </section>
    </div>
  );
}
