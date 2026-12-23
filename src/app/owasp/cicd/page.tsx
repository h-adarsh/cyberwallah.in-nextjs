import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code2, ShieldCheck } from "lucide-react";
import { FormattedText } from "@/components/FormattedText";
import { JsonLdScript, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { BreadcrumbBar } from "@/components/ui/BreadcrumbBar";
import { OWASP_CICD_OVERVIEW, OWASP_CICD_RISKS } from "@/data/owasp-cicd";
import { EYEBROW_PILL, PAGE_CONTAINER, SURFACES } from "@/lib/ui-tokens";

export const metadata: Metadata = {
  title: "OWASP Top 10 CI/CD Security Risks — Table & Pipeline Guides",
  description:
    "OWASP Top 10 CI/CD Security Risks (CICD-SEC-1 to CICD-SEC-10): clickable table covering Poisoned Pipeline Execution (PPE), Dependency Chain Abuse, PBAC, credential hygiene, and real breaches.",
};

export default function OwaspCicdTop10Page() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "OWASP", url: "https://cyberwallah.in/owasp" },
    {
      name: "CI/CD Security Risks Top 10",
      url: "https://cyberwallah.in/owasp/cicd",
    },
  ]);

  return (
    <div className={`${PAGE_CONTAINER.hub} space-y-12`}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <div>
        <BreadcrumbBar
          items={[
            { label: "OWASP", href: "/owasp" },
            { label: "CI/CD Security Risks Top 10" },
          ]}
        />

        {/* Hero */}
        <header className="space-y-6">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className={EYEBROW_PILL.cyan}>
                <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                OWASP Top 10 CI/CD Security Project
              </span>
              <span className="inline-flex items-center rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-sans text-[11px] font-semibold text-emerald-300">
                {OWASP_CICD_OVERVIEW.edition}
              </span>
            </div>

            <h1 className="mt-4 font-sans text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
              OWASP Top 10 CI/CD Security Risks
            </h1>

            <p className="mt-4 text-base leading-[1.7] text-slate-300 sm:text-lg">
              {OWASP_CICD_OVERVIEW.whySeparate}
            </p>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {OWASP_CICD_OVERVIEW.developerNextSteps.map((step) => (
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
      <section aria-labelledby="cicd-table-heading" className="space-y-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-sans text-xs font-semibold tracking-[0.08em] text-rose-400 uppercase">
              Clickable Pipeline Risk Index
            </span>
            <h2
              id="cicd-table-heading"
              className="mt-1 font-sans text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              The 10 Most Critical CI/CD Security Risks
            </h2>
          </div>
          <p className="text-sm text-slate-400">
            Click any <strong className="text-white">CICD-SEC-1 to 10</strong> entry to inspect attack vectors, real breaches &amp; fixes.
          </p>
        </div>

        <div className={`${SURFACES.primaryCard} overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-[15px]">
              <thead>
                <tr className={`border-b ${SURFACES.divider} bg-[#080c15] font-sans text-xs font-semibold tracking-[0.06em] text-slate-400 uppercase`}>
                  <th className="px-4 py-3.5">#</th>
                  <th className="px-4 py-3.5">Risk &amp; Severity</th>
                  <th className="px-4 py-3.5">In One Line</th>
                  <th className="px-4 py-3.5">Main Fix</th>
                  <th className="px-4 py-3.5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {OWASP_CICD_RISKS.map((risk) => (
                  <tr
                    key={risk.code}
                    className="transition-colors hover:bg-white/[0.025]"
                  >
                    <td className="px-4 py-4 align-top">
                      <Link
                        href={`/owasp/cicd/${risk.slug}`}
                        className="inline-flex min-h-[40px] min-w-[96px] items-center justify-center rounded-lg border border-rose-500/35 bg-rose-500/10 px-2.5 py-1.5 font-mono text-xs font-semibold text-white transition-colors hover:border-cyan-400/50"
                      >
                        {risk.code}
                      </Link>
                    </td>
                    <td className="min-w-[230px] px-4 py-4 align-top">
                      <Link
                        href={`/owasp/cicd/${risk.slug}`}
                        className="font-sans text-base font-medium text-white transition-colors hover:text-cyan-300 sm:text-lg"
                      >
                        {risk.title}
                      </Link>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-sans text-xs text-rose-300">
                          Severity: {risk.severity}
                        </span>
                      </div>
                    </td>
                    <td className="min-w-[240px] px-4 py-4 align-top text-sm leading-[1.68] text-slate-200 sm:text-[15px]">
                      <FormattedText text={risk.oneLine} />
                    </td>
                    <td className="min-w-[240px] px-4 py-4 align-top text-sm leading-[1.68] text-slate-300 sm:text-[15px]">
                      <FormattedText text={risk.mainFix} />
                    </td>
                    <td className="px-4 py-4 text-right align-top whitespace-nowrap">
                      <Link
                        href={`/owasp/cicd/${risk.slug}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 font-sans text-xs font-medium text-slate-100 transition-colors hover:border-white/25 hover:bg-white/[0.08] sm:text-sm"
                      >
                        <span>Open #{risk.rank}</span>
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
              OWASP Top 10 CI/CD Security Risks
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Code2 className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              Covers SolarWinds, Codecov, PPE &amp; Dependency Confusion controls
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
