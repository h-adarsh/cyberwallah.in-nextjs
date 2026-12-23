import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Database,
} from "lucide-react";
import { BreadcrumbBar } from "@/components/ui/BreadcrumbBar";
import { JsonLdScript, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import {
  OWASP_2025_STATS,
  OWASP_TIMELINE_FACTS,
  OWASP_WEB_2025_RISKS,
} from "@/data/owasp-web-2025";
import { EYEBROW_PILL, PAGE_CONTAINER, SURFACES } from "@/lib/ui-tokens";

export const metadata: Metadata = {
  title: "OWASP Web Top 10 (2025 Edition) — Table & Vulnerability Guides",
  description:
    "Latest OWASP Top 10:2025 (8th edition) for Web Applications. Explore the clickable A01–A10 table, severity, CWE counts, and deep-dive vulnerability pages.",
};

export default function OwaspWebTop10Page() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "OWASP", url: "https://cyberwallah.in/owasp" },
    {
      name: "Web Application Top 10 (2025)",
      url: "https://cyberwallah.in/owasp/web",
    },
  ]);

  return (
    <div className={`${PAGE_CONTAINER.hub} space-y-12`}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <div>
        <BreadcrumbBar
          items={[
            { label: "OWASP", href: "/owasp" },
            { label: "Web Application Top 10 (2025)" },
          ]}
        />

        {/* Hero + Section 1: OWASP in 30 Seconds */}
        <header className="space-y-6">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className={EYEBROW_PILL.cyan}>
                <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                Web Application Top 10 · {OWASP_TIMELINE_FACTS.edition}
              </span>
              <span className="inline-flex items-center rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-sans text-[11px] font-semibold text-emerald-300">
                Updated {OWASP_TIMELINE_FACTS.cadence}
              </span>
            </div>

            <h1 className="mt-4 font-sans text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
              OWASP Top 10:2025 for Web Applications
            </h1>

            <p className="mt-4 text-base leading-[1.7] text-slate-300 sm:text-lg">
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
              className={`${SURFACES.primaryCard} p-6 sm:p-7 lg:col-span-7`}
            >
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-rose-400" aria-hidden="true" />
                <h2
                  id="owasp-30sec-heading"
                  className="font-sans text-xl font-semibold text-white"
                >
                  OWASP in 30 Seconds
                </h2>
              </div>

              <dl className="mt-4 space-y-3 text-[15px] leading-[1.68] sm:text-base">
                <div className={`${SURFACES.nestedCard} p-4`}>
                  <dt className="font-sans text-xs font-semibold tracking-[0.06em] text-cyan-300 uppercase">
                    What is OWASP
                  </dt>
                  <dd className="mt-1.5 text-slate-200">
                    The <strong className="font-medium text-white">Open Worldwide Application Security Project (OWASP)</strong>{" "}
                    is an open, international non-profit community that helps organisations
                    build, buy, and maintain trustworthy applications and APIs.
                  </dd>
                </div>
                <div className={`${SURFACES.nestedCard} p-4`}>
                  <dt className="font-sans text-xs font-semibold tracking-[0.06em] text-cyan-300 uppercase">
                    What the Top 10 Is
                  </dt>
                  <dd className="mt-1.5 text-slate-200">
                    An awareness list of the most critical web application security risks—a{" "}
                    <strong className="font-medium text-white">starting point, not a complete checklist</strong>.
                  </dd>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className={`${SURFACES.nestedCard} p-4`}>
                    <dt className="font-sans text-xs font-semibold tracking-[0.06em] text-slate-400 uppercase">
                      Timeline
                    </dt>
                    <dd className="mt-1.5 text-slate-200">
                      Started in <strong className="text-white">{OWASP_TIMELINE_FACTS.founded}</strong> · First Top 10 in{" "}
                      <strong className="text-white">{OWASP_TIMELINE_FACTS.firstTop10}</strong>.
                    </dd>
                  </div>
                  <div className={`${SURFACES.nestedCard} p-4`}>
                    <dt className="font-sans text-xs font-semibold tracking-[0.06em] text-slate-400 uppercase">
                      Release Cadence
                    </dt>
                    <dd className="mt-1.5 text-slate-200">
                      Updated every few years ({OWASP_TIMELINE_FACTS.cadence}) — 8th edition.
                    </dd>
                  </div>
                </div>
              </dl>
            </section>

            <section
              aria-labelledby="owasp-dataset-heading"
              className={`${SURFACES.primaryCard} flex flex-col justify-between p-6 sm:p-7 lg:col-span-5`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-cyan-300" aria-hidden="true" />
                  <h2
                    id="owasp-dataset-heading"
                    className="font-sans text-xl font-semibold text-white"
                  >
                    Where the 2025 Data Came From
                  </h2>
                </div>
                <p className="mt-1.5 text-sm text-slate-400">
                  Real-world vulnerability telemetry behind the 2025 rankings:
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  {OWASP_2025_STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className={`${SURFACES.nestedCard} p-4`}
                    >
                      <p className="font-sans text-2xl font-bold text-white">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-sm font-medium text-slate-200">
                        {stat.label}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">{stat.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-cyan-500/20 bg-cyan-500/[0.06] p-4 text-sm leading-[1.68] text-slate-200">
                <strong className="font-medium text-white">Why It Matters:</strong>{" "}
                Attackers reach applications through many different paths. The Top 10
                gives engineering, VAPT, and business teams one shared, ranked starting point.
              </div>
            </section>
          </div>
        </header>
      </div>

      {/* Clickable 2025 Top 10 at a Glance Table */}
      <section aria-labelledby="top-10-table-heading" className="space-y-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-sans text-xs font-semibold tracking-[0.08em] text-rose-400 uppercase">
              Clickable Vulnerability Index
            </span>
            <h2
              id="top-10-table-heading"
              className="mt-1 font-sans text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              The 2025 Web Top 10 at a Glance
            </h2>
          </div>
          <p className="text-sm text-slate-400">
            Click any <strong className="text-white">A01–A10</strong> risk to read simple examples, attack steps &amp; fixes.
          </p>
        </div>

        <div className={`${SURFACES.primaryCard} overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-[15px]">
              <thead>
                <tr className={`border-b ${SURFACES.divider} bg-[#080c15] font-sans text-xs font-semibold tracking-[0.06em] text-slate-400 uppercase`}>
                  <th className="px-4 py-3.5">#</th>
                  <th className="px-4 py-3.5">Risk &amp; Metadata</th>
                  <th className="px-4 py-3.5">In One Line</th>
                  <th className="px-4 py-3.5">Main Fix</th>
                  <th className="px-4 py-3.5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {OWASP_WEB_2025_RISKS.map((risk) => (
                  <tr
                    key={risk.code}
                    className="transition-colors hover:bg-white/[0.025]"
                  >
                    <td className="px-4 py-4 align-top">
                      <Link
                        href={`/owasp/web/${risk.slug}`}
                        className="inline-flex min-h-[40px] min-w-[58px] items-center justify-center rounded-lg border border-rose-500/35 bg-rose-500/10 px-2.5 py-1.5 font-mono text-xs font-semibold text-white transition-colors hover:border-cyan-400/50"
                      >
                        {risk.code}
                      </Link>
                    </td>
                    <td className="min-w-[240px] px-4 py-4 align-top">
                      <Link
                        href={`/owasp/web/${risk.slug}`}
                        className="font-sans text-base font-medium text-white transition-colors hover:text-cyan-300 sm:text-lg"
                      >
                        {risk.title}
                      </Link>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-sans text-xs text-slate-300">
                          CWEs: {risk.cweCount}
                        </span>
                        <span className="inline-flex items-center rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-sans text-xs text-cyan-300">
                          Severity: {risk.severity}
                        </span>
                      </div>
                    </td>
                    <td className="min-w-[250px] px-4 py-4 align-top text-sm leading-[1.68] text-slate-200 sm:text-[15px]">
                      {risk.oneLine}
                    </td>
                    <td className="min-w-[250px] px-4 py-4 align-top text-sm leading-[1.68] text-slate-300 sm:text-[15px]">
                      {risk.mainFix}
                    </td>
                    <td className="px-4 py-4 text-right align-top whitespace-nowrap">
                      <Link
                        href={`/owasp/web/${risk.slug}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 font-sans text-xs font-medium text-slate-100 transition-colors hover:border-white/25 hover:bg-white/[0.08] sm:text-sm"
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
