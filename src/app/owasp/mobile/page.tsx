import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { FormattedText } from "@/components/FormattedText";
import { JsonLdScript, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { BreadcrumbBar } from "@/components/ui/BreadcrumbBar";
import {
  OWASP_MOBILE_2024_RISKS,
  OWASP_MOBILE_OVERVIEW,
} from "@/data/owasp-mobile-2024";
import { EYEBROW_PILL, PAGE_CONTAINER, SURFACES } from "@/lib/ui-tokens";

export const metadata: Metadata = {
  title: "OWASP Mobile Top 10 (2024 Edition) & MASVS — Guide & Risk Pages",
  description:
    "Latest OWASP Mobile Top 10 (2024) + OWASP MASVS v2.0 guide for Android & iOS apps. Easy-to-understand explanations, real-world scenarios, and clickable M1–M10 deep dives.",
};

export default function OwaspMobileTop10Page() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "OWASP", url: "https://cyberwallah.in/owasp" },
    {
      name: "Mobile Top 10 (2024)",
      url: "https://cyberwallah.in/owasp/mobile",
    },
  ]);

  return (
    <div className={`${PAGE_CONTAINER.hub} space-y-12`}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <div>
        <BreadcrumbBar
          items={[
            { label: "OWASP", href: "/owasp" },
            { label: "Mobile Top 10 (2024)" },
          ]}
        />

        {/* Hero */}
        <header className="space-y-6">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className={EYEBROW_PILL.cyan}>
                <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                OWASP Mobile Security Project
              </span>
              <span className="inline-flex items-center rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-sans text-[11px] font-semibold text-emerald-300">
                {OWASP_MOBILE_OVERVIEW.edition}
              </span>
            </div>

            <h1 className="mt-4 font-sans text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
              OWASP Mobile Top 10 (2024 Edition)
            </h1>

            <p className="mt-4 text-base leading-[1.7] text-slate-300 sm:text-lg">
              {OWASP_MOBILE_OVERVIEW.intro}
            </p>
          </div>

          {/* Mobile Top 10 vs MASVS vs MASTG */}
          <div className="grid gap-4 md:grid-cols-3">
            {OWASP_MOBILE_OVERVIEW.masProjects.map((proj) => (
              <article key={proj.name} className={`${SURFACES.primaryCard} p-6`}>
                <h2 className="font-sans text-lg font-semibold text-white">{proj.name}</h2>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-slate-300 sm:text-base">
                  {proj.detail}
                </p>
              </article>
            ))}
          </div>
        </header>
      </div>

      {/* Clickable Top 10 Table */}
      <section aria-labelledby="mobile-table-heading" className="space-y-5">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-sans text-xs font-semibold tracking-[0.08em] text-rose-400 uppercase">
              Clickable Vulnerability Index (2024 Edition)
            </span>
            <h2
              id="mobile-table-heading"
              className="mt-1 font-sans text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              The 10 Most Critical Mobile App Risks
            </h2>
          </div>
          <p className="text-sm text-slate-300">
            Click any <strong className="text-white">M1–M10</strong> row for plain-English examples &amp; mobile testing steps.
          </p>
        </div>

        <div className={`${SURFACES.primaryCard} overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left">
              <thead>
                <tr className={`border-b ${SURFACES.divider} bg-[#080c15] font-sans text-xs font-semibold tracking-[0.06em] text-slate-300 uppercase`}>
                  <th className="px-4 py-4">#</th>
                  <th className="px-4 py-4">Risk &amp; MASVS Mapping</th>
                  <th className="px-4 py-4">In One Simple Line</th>
                  <th className="px-4 py-4">Main Fix</th>
                  <th className="px-4 py-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {OWASP_MOBILE_2024_RISKS.map((risk) => (
                  <tr
                    key={risk.code}
                    className="transition-colors hover:bg-white/[0.025]"
                  >
                    <td className="px-4 py-5 align-top">
                      <Link
                        href={`/owasp/mobile/${risk.slug}`}
                        className="inline-flex min-h-[40px] min-w-[54px] items-center justify-center rounded-lg border border-rose-500/35 bg-rose-500/10 px-2.5 py-1.5 font-mono text-sm font-semibold text-white transition-colors hover:border-cyan-400/50"
                      >
                        {risk.code}
                      </Link>
                    </td>
                    <td className="min-w-[240px] px-4 py-5 align-top">
                      <Link
                        href={`/owasp/mobile/${risk.slug}`}
                        className="font-sans text-base font-medium text-white transition-colors hover:text-cyan-300 sm:text-lg"
                      >
                        {risk.title}
                      </Link>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-sans text-xs text-cyan-300">
                          {risk.masvsCategory}
                        </span>
                      </div>
                    </td>
                    <td className="min-w-[260px] px-4 py-5 align-top text-sm leading-[1.65] text-slate-200 sm:text-[15px]">
                      <FormattedText text={risk.inOneLine} />
                    </td>
                    <td className="min-w-[260px] px-4 py-5 align-top text-sm leading-[1.65] text-slate-300 sm:text-[15px]">
                      <FormattedText text={risk.mainFix} />
                    </td>
                    <td className="px-4 py-5 text-right align-top whitespace-nowrap">
                      <Link
                        href={`/owasp/mobile/${risk.slug}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 font-sans text-[13px] font-medium text-slate-100 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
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
          <div className={`flex flex-wrap items-center justify-between gap-2 border-t ${SURFACES.divider} bg-[#080c15] px-4 py-3.5 text-sm text-slate-300`}>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              Latest OWASP Mobile Top 10 (2024)
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <CheckCircle2 className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              Mapped cleanly to OWASP MASVS v2.0 &amp; Android/iOS testing steps
            </span>
          </div>
        </div>
      </section>

      {/* MASVS 2.0 Control Groups Quick Reference */}
      <section aria-labelledby="masvs-groups-heading" className="space-y-4">
        <div>
          <span className="font-sans text-xs font-semibold tracking-[0.08em] text-cyan-300 uppercase">
            Engineering Blueprint
          </span>
          <h2
            id="masvs-groups-heading"
            className="mt-1 font-sans text-2xl font-semibold text-white"
          >
            How OWASP MASVS v2.0 Connects to the Mobile Top 10
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OWASP_MOBILE_OVERVIEW.masvsGroups.map((grp) => (
            <div key={grp.code} className={`${SURFACES.primaryCard} p-5`}>
              <p className="font-mono text-xs font-semibold text-rose-400">
                {grp.code}
              </p>
              <p className="mt-1.5 font-sans text-base font-medium text-white">{grp.title}</p>
              <p className="mt-1.5 text-[15px] leading-[1.6] text-slate-300">
                {grp.summary}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
