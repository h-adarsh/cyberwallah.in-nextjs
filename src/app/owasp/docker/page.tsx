import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Code2, Container, ShieldCheck } from "lucide-react";
import { FormattedText } from "@/components/FormattedText";
import { OWASP_DOCKER_CONTROLS, OWASP_DOCKER_OVERVIEW } from "@/data/owasp-docker";

export const metadata: Metadata = {
  title: "OWASP Docker Top 10 — Container Hardening & Controls",
  description:
    "OWASP Docker Top 10 (D01–D10): clickable table of essential container security controls including non-root user mapping, patch strategy, network segmentation, capabilities, secrets, and audit commands.",
};

export default function OwaspDockerTop10Page() {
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
        <span className="text-white">Docker Top 10</span>
      </nav>

      {/* Hero */}
      <header className="space-y-6">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="ray-badge inline-flex items-center gap-2 border border-[#2f3031] px-2.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9c9c9d]">
              <Container className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />
              OWASP Container Security Project
            </span>
            <span className="ray-badge border border-[#59d499]/35 bg-[#59d499]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#59d499]">
              {OWASP_DOCKER_OVERVIEW.edition}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-normal tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
            OWASP Docker Top 10
          </h1>

          <p className="mt-4 text-base leading-[1.7] text-[#d4d4d8] sm:text-lg">
            {OWASP_DOCKER_OVERVIEW.whySeparate}
          </p>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {OWASP_DOCKER_OVERVIEW.developerNextSteps.map((step) => (
            <div key={step.area} className="ray-card-edge p-4 sm:p-5">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#22d3ee]">
                {step.area}
              </p>
              <p className="mt-2 text-sm leading-[1.65] text-[#e6e6e6]">
                <FormattedText text={step.detail} />
              </p>
            </div>
          ))}
        </div>
      </header>

      {/* Clickable Top 10 Table */}
      <section aria-labelledby="docker-table-heading" className="space-y-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#ff3d8b]">
              Clickable Container Control Index
            </span>
            <h2
              id="docker-table-heading"
              className="mt-1 text-2xl font-medium tracking-tight text-white sm:text-3xl"
            >
              The 10 Essential Docker Security Controls
            </h2>
          </div>
          <p className="text-sm text-[#9c9c9d]">
            Click any <strong className="text-white">D01–D10</strong> entry to inspect threat scenarios, prevention &amp; CLI checks.
          </p>
        </div>

        <div className="ray-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-[#1b1c1e] bg-[#0b0c0e] font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9c9c9d]">
                  <th className="px-4 py-3.5">#</th>
                  <th className="px-4 py-3.5">Control &amp; Severity</th>
                  <th className="px-4 py-3.5">In One Line</th>
                  <th className="px-4 py-3.5">Main Fix</th>
                  <th className="px-4 py-3.5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1b1c1e]">
                {OWASP_DOCKER_CONTROLS.map((control) => (
                  <tr
                    key={control.code}
                    className="transition-colors hover:bg-[#111214]/80"
                  >
                    <td className="px-4 py-4 align-top">
                      <Link
                        href={`/owasp/docker/${control.slug}`}
                        className="inline-flex min-w-[60px] items-center justify-center rounded-[6px] border border-[#ff3d8b]/45 bg-[#2a1220]/85 px-2.5 py-1.5 font-mono text-xs font-semibold text-white transition-colors hover:border-[#22d3ee]"
                      >
                        {control.code}
                      </Link>
                    </td>
                    <td className="min-w-[220px] px-4 py-4 align-top">
                      <Link
                        href={`/owasp/docker/${control.slug}`}
                        className="text-base font-medium text-white transition-colors hover:text-[#22d3ee] sm:text-lg"
                      >
                        {control.title}
                      </Link>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center rounded-[5px] border border-[#2f3031] bg-[#111214] px-2 py-0.5 font-mono text-xs text-[#ff3d8b]">
                          Severity: {control.severity}
                        </span>
                      </div>
                    </td>
                    <td className="min-w-[240px] px-4 py-4 align-top text-sm leading-[1.68] text-[#e6e6e6] sm:text-[15px]">
                      <FormattedText text={control.oneLine} />
                    </td>
                    <td className="min-w-[240px] px-4 py-4 align-top text-sm leading-[1.68] text-[#d4d4d8] sm:text-[15px]">
                      <FormattedText text={control.mainFix} />
                    </td>
                    <td className="px-4 py-4 text-right align-top whitespace-nowrap">
                      <Link
                        href={`/owasp/docker/${control.slug}`}
                        className="ray-btn-mist inline-flex min-h-[36px] items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium sm:text-sm"
                      >
                        <span>Open {control.code}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1b1c1e] bg-[#0b0c0e] px-4 py-3 text-sm text-[#9c9c9d]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#59d499]" aria-hidden="true" />
              OWASP Docker Top 10 Container Security
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Code2 className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
              Includes runtime audit commands (`docker inspect`, `docker top`, `lsof`)
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
