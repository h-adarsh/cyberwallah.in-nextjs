import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  ShieldCheck,
} from "lucide-react";
import { FormattedText } from "@/components/FormattedText";
import { JsonLdScript, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { BreadcrumbBar } from "@/components/ui/BreadcrumbBar";
import {
  OWASP_API_2023_RISKS,
  OWASP_API_OVERVIEW,
} from "@/data/owasp-api-2023";
import { EYEBROW_PILL, PAGE_CONTAINER, SURFACES } from "@/lib/ui-tokens";

export const metadata: Metadata = {
  title: "OWASP API Security Top 10 (2023 Edition) — Table & Risk Guides",
  description:
    "Latest OWASP API Security Top 10 (2023): clickable API1–API10 table with OWASP Risk Rating metrics, real JSON/HTTP attack scenarios, and remediation guides.",
};

export default function OwaspApiTop10Page() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "OWASP", url: "https://cyberwallah.in/owasp" },
    {
      name: "API Security Top 10 (2023)",
      url: "https://cyberwallah.in/owasp/api",
    },
  ]);

  return (
    <div className={`${PAGE_CONTAINER.hub} space-y-12`}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <div>
        <BreadcrumbBar
          items={[
            { label: "OWASP", href: "/owasp" },
            { label: "API Security Top 10 (2023)" },
          ]}
        />

        {/* Hero */}
        <header className="space-y-6">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className={EYEBROW_PILL.cyan}>
                <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                OWASP API Security Project
              </span>
              <span className="inline-flex items-center rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-sans text-[11px] font-semibold text-emerald-300">
                {OWASP_API_OVERVIEW.edition}
              </span>
            </div>

            <h1 className="mt-4 font-sans text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
              OWASP API Security Top 10
            </h1>

            <p className="mt-4 text-base leading-[1.7] text-slate-300 sm:text-lg">
              {OWASP_API_OVERVIEW.whySeparate}
            </p>
          </div>

          {/* Next Steps for Developers & DevSecOps */}
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {OWASP_API_OVERVIEW.developerNextSteps.map((step) => (
              <div key={step.area} className={`${SURFACES.primaryCard} p-4 sm:p-5`}>
                <p className="font-sans text-xs font-semibold tracking-[0.06em] text-cyan-300 uppercase">
                  {step.area}
                </p>
                <p className="mt-2 text-sm leading-[1.65] text-slate-200">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </header>
      </div>

      {/* Clickable Top 10 Table */}
      <section aria-labelledby="api-table-heading" className="space-y-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-sans text-xs font-semibold tracking-[0.08em] text-rose-400 uppercase">
              Clickable Vulnerability Index (2023 Edition)
            </span>
            <h2
              id="api-table-heading"
              className="mt-1 font-sans text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              The 10 Most Critical API Security Risks
            </h2>
          </div>
          <p className="text-sm text-slate-400">
            Click any <strong className="text-white">API1–API10</strong> entry to inspect its risk ratings, scenarios &amp; CWEs.
          </p>
        </div>

        <div className={`${SURFACES.primaryCard} overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-[15px]">
              <thead>
                <tr className={`border-b ${SURFACES.divider} bg-[#080c15] font-sans text-xs font-semibold tracking-[0.06em] text-slate-400 uppercase`}>
                  <th className="px-4 py-3.5">#</th>
                  <th className="px-4 py-3.5">Risk &amp; OWASP Rating</th>
                  <th className="px-4 py-3.5">In One Line</th>
                  <th className="px-4 py-3.5">Main Fix</th>
                  <th className="px-4 py-3.5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {OWASP_API_2023_RISKS.map((risk) => (
                  <tr
                    key={risk.code}
                    className="transition-colors hover:bg-white/[0.025]"
                  >
                    <td className="px-4 py-4 align-top">
                      <Link
                        href={`/owasp/api/${risk.slug}`}
                        className="inline-flex min-h-[40px] min-w-[60px] items-center justify-center rounded-lg border border-rose-500/35 bg-rose-500/10 px-2.5 py-1.5 font-mono text-xs font-semibold text-white transition-colors hover:border-cyan-400/50"
                      >
                        {risk.code}
                      </Link>
                    </td>
                    <td className="min-w-[240px] px-4 py-4 align-top">
                      <Link
                        href={`/owasp/api/${risk.slug}`}
                        className="font-sans text-base font-medium text-white transition-colors hover:text-cyan-300 sm:text-lg"
                      >
                        {risk.title}
                      </Link>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-sans text-xs text-rose-300">
                          Exploitability: {risk.riskRating.exploitability}
                        </span>
                        <span className="inline-flex items-center rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-sans text-xs text-cyan-300">
                          Impact: {risk.riskRating.technicalImpact}
                        </span>
                      </div>
                    </td>
                    <td className="min-w-[250px] px-4 py-4 align-top text-sm leading-[1.68] text-slate-200 sm:text-[15px]">
                      <FormattedText text={risk.oneLine} />
                    </td>
                    <td className="min-w-[250px] px-4 py-4 align-top text-sm leading-[1.68] text-slate-300 sm:text-[15px]">
                      <FormattedText text={risk.mainFix} />
                    </td>
                    <td className="px-4 py-4 text-right align-top whitespace-nowrap">
                      <Link
                        href={`/owasp/api/${risk.slug}`}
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
          <div className={`flex flex-wrap items-center justify-between gap-2 border-t ${SURFACES.divider} bg-[#080c15] px-4 py-3 text-sm text-slate-400`}>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              Latest OWASP API Security Top 10 (2023)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Code2 className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              Includes OWASP Risk Rating scores, HTTP/JSON attack scenarios &amp; CWEs
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
