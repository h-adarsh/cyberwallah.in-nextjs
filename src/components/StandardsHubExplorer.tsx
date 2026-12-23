"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { ArrowLeftRight, ArrowRight, CheckCircle2, Filter, Scale, ShieldCheck } from "lucide-react";
import {
  SECURITY_STANDARDS,
  STANDARD_GROUPS,
  STANDARD_INDUSTRIES,
  STANDARD_REGIONS,
  type EnforcementType,
  type SecurityStandard,
  type StandardIndustry,
  type StandardRegion,
} from "@/data/standards";

const urlListeners = new Set<() => void>();

function subscribeUrl(callback: () => void): () => void {
  urlListeners.add(callback);
  window.addEventListener("popstate", callback);
  return () => {
    urlListeners.delete(callback);
    window.removeEventListener("popstate", callback);
  };
}

function getUrlSnapshot(): string {
  return window.location.search;
}

function getServerUrlSnapshot(): string {
  return "";
}

function updateQueryParams(updates: Record<string, string | null>): void {
  const params = new URLSearchParams(window.location.search);
  for (const [key, value] of Object.entries(updates)) {
    if (!value || value === "All") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
  }
  const query = params.toString();
  const nextUrl = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
  window.history.replaceState(null, "", nextUrl);
  for (const listener of urlListeners) {
    listener();
  }
}

const COMPARE_PRESETS: Array<{ label: string; left: string; right: string }> = [
  { label: "ISO 27001 vs SOC 2", left: "iso-27001", right: "soc-2" },
  { label: "GDPR vs DPDP Act", left: "gdpr", right: "dpdp-act" },
  { label: "NIST CSF 2.0 vs CIS Controls", left: "nist-csf", right: "cis-controls" },
  { label: "PCI DSS vs HIPAA", left: "pci-dss", right: "hipaa" },
];

const ENFORCEMENT_OPTIONS: Array<"All" | EnforcementType> = [
  "All",
  "Mandatory Law / Regulation",
  "Voluntary Framework / Standard",
];

function isMandatory(enforcement: EnforcementType): boolean {
  return enforcement === "Mandatory Law / Regulation";
}

function getComparisonRows(left: SecurityStandard, right: SecurityStandard) {
  return [
    {
      label: "Issuing Body",
      left: left.issuingBody,
      right: right.issuingBody,
    },
    {
      label: "Category & Type",
      left: `${left.group} (${left.enforcement})`,
      right: `${right.group} (${right.enforcement})`,
    },
    {
      label: "Regions & Where Used",
      left: `${left.regions.join(", ")} — ${left.whereUsed}`,
      right: `${right.regions.join(", ")} — ${right.whereUsed}`,
    },
    {
      label: "Target Industries",
      left: left.industries.join(", "),
      right: right.industries.join(", "),
    },
    {
      label: "Latest Version & Scope",
      left: `${left.latestVersion} · ${left.keyControlMetric}`,
      right: `${right.latestVersion} · ${right.keyControlMetric}`,
    },
    {
      label: "How It Is Used",
      left: left.howUsedSummary,
      right: right.howUsedSummary,
    },
    {
      label: "Certification & Cost",
      left: `Auditors: ${left.certificationAndLicensing.whoAudits} | Cost: ${left.certificationAndLicensing.costModel}`,
      right: `Auditors: ${right.certificationAndLicensing.whoAudits} | Cost: ${right.certificationAndLicensing.costModel}`,
    },
    {
      label: "Penalties & Benefits",
      left: `Risk: ${left.penaltiesAndBenefits.penalties} | Upside: ${left.penaltiesAndBenefits.benefits}`,
      right: `Risk: ${right.penaltiesAndBenefits.penalties} | Upside: ${right.penaltiesAndBenefits.benefits}`,
    },
  ];
}

export default function StandardsHubExplorer() {
  const search = useSyncExternalStore(subscribeUrl, getUrlSnapshot, getServerUrlSnapshot);

  const { regionFilter, industryFilter, typeFilter, leftSlug, rightSlug } = useMemo(() => {
    const params = new URLSearchParams(search);
    const rawRegion = params.get("region");
    const rawIndustry = params.get("industry");
    const rawType = params.get("type");
    const rawLeft = params.get("left");
    const rawRight = params.get("right");

    const validRegion: "All" | StandardRegion =
      rawRegion && (STANDARD_REGIONS as string[]).includes(rawRegion)
        ? (rawRegion as StandardRegion)
        : "All";

    const validIndustry: "All" | StandardIndustry =
      rawIndustry && (STANDARD_INDUSTRIES as string[]).includes(rawIndustry)
        ? (rawIndustry as StandardIndustry)
        : "All";

    const validType: "All" | EnforcementType =
      rawType && (ENFORCEMENT_OPTIONS as string[]).includes(rawType)
        ? (rawType as EnforcementType)
        : "All";

    const slugSet = new Set(SECURITY_STANDARDS.map((s) => s.slug));
    const validLeft = rawLeft && slugSet.has(rawLeft) ? rawLeft : "iso-27001";
    const validRight = rawRight && slugSet.has(rawRight) ? rawRight : "soc-2";

    return {
      regionFilter: validRegion,
      industryFilter: validIndustry,
      typeFilter: validType,
      leftSlug: validLeft,
      rightSlug: validRight,
    };
  }, [search]);

  const filteredStandards = useMemo(() => {
    return SECURITY_STANDARDS.filter((standard) => {
      if (regionFilter !== "All" && !standard.regions.includes(regionFilter)) {
        return false;
      }
      if (industryFilter !== "All" && !standard.industries.includes(industryFilter)) {
        return false;
      }
      if (typeFilter !== "All" && standard.enforcement !== typeFilter) {
        return false;
      }
      return true;
    });
  }, [regionFilter, industryFilter, typeFilter]);

  const hasActiveFilters =
    regionFilter !== "All" || industryFilter !== "All" || typeFilter !== "All";

  const leftStandard =
    SECURITY_STANDARDS.find((s) => s.slug === leftSlug) ?? SECURITY_STANDARDS[0];
  const rightStandard =
    SECURITY_STANDARDS.find((s) => s.slug === rightSlug) ?? SECURITY_STANDARDS[5];

  const comparisonRows = useMemo(
    () => getComparisonRows(leftStandard, rightStandard),
    [leftStandard, rightStandard]
  );

  function handleSelectForCompare(slug: string) {
    const nextRight = slug === leftSlug ? rightSlug : leftSlug;
    updateQueryParams({
      left: slug,
      right: nextRight === slug ? (slug === "soc-2" ? "iso-27001" : "soc-2") : nextRight,
    });
    const compareEl = document.getElementById("compare");
    if (compareEl) {
      compareEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="space-y-12">
      {/* Filter Toolbar */}
      <section
        aria-label="Filter security standards"
        className="ray-card ray-card-edge space-y-5 p-5 sm:p-6"
      >
        <div className="flex flex-col gap-3 border-b border-[#1b1c1e] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <Filter className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
            <h2 className="text-base font-semibold text-white">
              Filter by Region, Industry, or Enforcement Type
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-sans text-xs tabular-nums text-[#9c9c9d]">
              Showing <strong className="text-white">{filteredStandards.length}</strong> of{" "}
              {SECURITY_STANDARDS.length} standards
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() =>
                  updateQueryParams({ region: null, industry: null, type: null })
                }
                className="min-h-[40px] rounded-lg border border-[#2f3031] bg-[#141619] px-3 py-2 text-xs font-medium text-[#e4e4e7] transition hover:border-[#22d3ee]/50 hover:text-white"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {/* Region chips */}
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              Region
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(["All", ...STANDARD_REGIONS] as const).map((region) => {
                const active = regionFilter === region;
                return (
                  <button
                    key={region}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateQueryParams({ region })}
                    className={`min-h-[40px] rounded-lg border px-3 py-2 text-xs font-medium transition ${
                      active
                        ? "border-[#22d3ee]/60 bg-[#22d3ee]/15 text-[#67e8f9]"
                        : "border-[#232528] bg-[#0e1013] text-[#a1a1aa] hover:border-[#34373c] hover:text-white"
                    }`}
                  >
                    {region}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Industry select */}
          <div>
            <label
              htmlFor="standards-industry-filter"
              className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400"
            >
              Industry
            </label>
            <select
              id="standards-industry-filter"
              value={industryFilter}
              onChange={(e) => updateQueryParams({ industry: e.target.value })}
              className="w-full rounded-lg border border-[#26282c] bg-[#0c0e11] px-3 py-2 text-xs text-white outline-none transition focus:border-[#22d3ee]"
            >
              <option value="All">All Target Industries</option>
              {STANDARD_INDUSTRIES.map((industry) => (
                <option key={industry} value={industry}>
                  {industry}
                </option>
              ))}
            </select>
          </div>

          {/* Enforcement Type chips */}
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              Compliance Type
            </p>
            <div className="flex flex-wrap gap-1.5">
              {ENFORCEMENT_OPTIONS.map((typeOption) => {
                const active = typeFilter === typeOption;
                const shortLabel =
                  typeOption === "All"
                    ? "All Types"
                    : typeOption === "Mandatory Law / Regulation"
                      ? "Mandatory Law"
                      : "Voluntary Standard";
                return (
                  <button
                    key={typeOption}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateQueryParams({ type: typeOption })}
                    className={`min-h-[40px] rounded-lg border px-3 py-2 text-xs font-medium transition ${
                      active
                        ? "border-[#59d499]/60 bg-[#59d499]/15 text-[#9ae6b4]"
                        : "border-[#232528] bg-[#0e1013] text-[#a1a1aa] hover:border-[#34373c] hover:text-white"
                    }`}
                  >
                    {shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Categorized Standard Cards */}
      {filteredStandards.length === 0 ? (
        <div className="ray-card-edge p-8 text-center">
          <p className="text-base font-medium text-white">
            No standards match those combined filters.
          </p>
          <p className="mt-1 text-sm text-[#9c9c9d]">
            Reset one or more filters to view all {SECURITY_STANDARDS.length} global, regional,
            privacy, and app security standards.
          </p>
          <button
            type="button"
            onClick={() =>
              updateQueryParams({ region: null, industry: null, type: null })
            }
            className="min-h-[40px] rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition hover:border-cyan-400/50"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {STANDARD_GROUPS.map((group) => {
            const items = filteredStandards.filter((s) => s.group === group);
            if (items.length === 0) return null;

            return (
              <section key={group} aria-labelledby={`group-${group}`}>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-2.5">
                  <h2 id={`group-${group}`} className="text-lg font-semibold text-white sm:text-xl">
                    {group}
                  </h2>
                  <span className="font-sans text-[11px] font-semibold tracking-wide text-slate-400">
                    {items.length} {items.length === 1 ? "standard" : "standards"}
                  </span>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((standard) => {
                    const mandatory = isMandatory(standard.enforcement);
                    return (
                      <article
                        key={standard.slug}
                        className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b101b]/80 p-5 transition hover:border-cyan-500/30"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-sans text-[11px] font-semibold tracking-wide text-[#67e8f9]">
                              {standard.code}
                            </span>
                            <span
                              className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                                mandatory
                                  ? "border-[#ff3d8b]/35 bg-[#ff3d8b]/10 text-[#ff85b3]"
                                  : "border-[#59d499]/35 bg-[#59d499]/10 text-[#8ce6b8]"
                              }`}
                            >
                              {mandatory ? "Mandatory Law" : "Voluntary"}
                            </span>
                          </div>

                          <h3 className="mt-3 text-lg font-semibold text-white">
                            <Link
                              href={`/standards/${standard.slug}`}
                              className="hover:text-[#67e8f9] transition"
                            >
                              {standard.shortName}
                            </Link>
                          </h3>
                          <p className="mt-0.5 text-xs font-medium text-slate-400">
                            {standard.latestVersion} · {standard.keyControlMetric}
                          </p>

                          <p className="mt-3 text-sm leading-relaxed text-[#c4c4c7]">
                            {standard.tagline}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {standard.regions.map((region) => (
                              <span
                                key={region}
                                className="rounded border border-[#222428] bg-[#0e1013] px-2 py-0.5 text-[11px] text-[#9c9c9d]"
                              >
                                {region}
                              </span>
                            ))}
                            {standard.industries.slice(0, 2).map((industry) => (
                              <span
                                key={industry}
                                className="rounded border border-[#222428] bg-[#0e1013] px-2 py-0.5 text-[11px] text-[#9c9c9d]"
                              >
                                {industry}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-3.5">
                          <Link
                            href={`/standards/${standard.slug}`}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-1 text-xs font-semibold text-cyan-300 transition hover:text-white"
                          >
                            <span>Full Profile &amp; Checklist</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>

                          <div className="flex items-center gap-2">
                            {standard.owaspHubHref && (
                              <Link
                                href={standard.owaspHubHref}
                                className="inline-flex min-h-[40px] items-center rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20"
                              >
                                OWASP
                              </Link>
                            )}
                            <button
                              type="button"
                              onClick={() => handleSelectForCompare(standard.slug)}
                              className="inline-flex min-h-[40px] items-center rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
                            >
                              Compare
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Side-by-Side Standard Comparison Tool */}
      <section
        id="compare"
        aria-labelledby="compare-heading"
        className="ray-card ray-card-edge space-y-6 p-5 sm:p-6"
      >
        <div className="flex flex-col gap-3 border-b border-[#1b1c1e] pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#22d3ee]">
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              Side-by-Side Comparison Tool
            </p>
            <h2 id="compare-heading" className="mt-1 text-2xl font-semibold text-white">
              Compare Two Security Standards
            </h2>
            <p className="mt-1 text-sm text-[#9c9c9d]">
              Contrast scope, certification model, implementation approach, and penalties across any
              pair of frameworks or privacy laws.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {COMPARE_PRESETS.map((preset) => {
              const active = leftSlug === preset.left && rightSlug === preset.right;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => updateQueryParams({ left: preset.left, right: preset.right })}
                  className={`min-h-[40px] rounded-lg border px-3 py-2 text-xs font-medium transition ${
                    active
                      ? "border-[#22d3ee]/60 bg-[#22d3ee]/15 text-[#67e8f9]"
                      : "border-[#232528] bg-[#0e1013] text-[#a1a1aa] hover:border-[#34373c] hover:text-white"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selector Controls */}
        <div className="grid items-end gap-3 sm:grid-cols-[1fr_auto_1fr]">
          <div>
            <label
              htmlFor="compare-standard-left"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#22d3ee]"
            >
              Standard A
            </label>
            <select
              id="compare-standard-left"
              value={leftStandard.slug}
              onChange={(e) => updateQueryParams({ left: e.target.value })}
              className="w-full rounded-lg border border-[#26282c] bg-[#0c0e11] px-3 py-2.5 text-sm text-white outline-none transition focus:border-[#22d3ee]"
            >
              {SECURITY_STANDARDS.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.shortName} ({s.latestVersion})
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => updateQueryParams({ left: rightStandard.slug, right: leftStandard.slug })}
            aria-label="Swap compared standards"
            className="ray-btn-dark inline-flex h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[#2f3031] px-3 text-xs font-medium text-[#d4d4d8] transition hover:text-white"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sm:hidden">Swap Standards</span>
          </button>

          <div>
            <label
              htmlFor="compare-standard-right"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#59d499]"
            >
              Standard B
            </label>
            <select
              id="compare-standard-right"
              value={rightStandard.slug}
              onChange={(e) => updateQueryParams({ right: e.target.value })}
              className="w-full rounded-lg border border-[#26282c] bg-[#0c0e11] px-3 py-2.5 text-sm text-white outline-none transition focus:border-[#59d499]"
            >
              {SECURITY_STANDARDS.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.shortName} ({s.latestVersion})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Mobile (<640px): Stacked Comparison Cards */}
        <div className="space-y-3 sm:hidden" data-testid="mobile-comparison-cards">
          {comparisonRows.map((row) => (
            <div
              key={row.label}
              className="rounded-xl border border-[#1f2125] bg-[#0c0e11] p-4"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                {row.label}
              </p>

              <div className="mt-3 space-y-2.5">
                <div className="rounded-lg border border-[#22d3ee]/25 bg-[#22d3ee]/[0.05] p-3">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="font-sans text-[11px] font-semibold tracking-wide text-[#67e8f9]">
                      {leftStandard.shortName}
                    </span>
                    <ShieldCheck className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />
                  </div>
                  <p className="text-xs leading-relaxed text-[#e4e4e7]">{row.left}</p>
                </div>

                <div className="rounded-lg border border-[#59d499]/25 bg-[#59d499]/[0.05] p-3">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="font-sans text-[11px] font-semibold tracking-wide text-[#9ae6b4]">
                      {rightStandard.shortName}
                    </span>
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#59d499]" aria-hidden="true" />
                  </div>
                  <p className="text-xs leading-relaxed text-[#e4e4e7]">{row.right}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet & Desktop (>=640px): Clean Side-by-Side Table */}
        <div className="hidden overflow-x-auto sm:block" data-testid="desktop-comparison-table">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#232528]">
                <th className="w-44 py-3 pr-4 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Dimension
                </th>
                <th className="w-1/2 px-4 py-3">
                  <Link
                    href={`/standards/${leftStandard.slug}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#67e8f9] hover:underline"
                  >
                    <span>{leftStandard.shortName}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <p className="mt-0.5 text-xs font-normal text-slate-400">
                    {leftStandard.latestVersion}
                  </p>
                </th>
                <th className="w-1/2 pl-4 py-3">
                  <Link
                    href={`/standards/${rightStandard.slug}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#9ae6b4] hover:underline"
                  >
                    <span>{rightStandard.shortName}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <p className="mt-0.5 text-xs font-normal text-slate-400">
                    {rightStandard.latestVersion}
                  </p>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1b1c1e] text-sm">
              {comparisonRows.map((row) => (
                <tr key={row.label} className="align-top transition hover:bg-white/[0.02]">
                  <th
                    scope="row"
                    className="py-3.5 pr-4 text-xs font-semibold uppercase tracking-[0.1em] text-[#9c9c9d]"
                  >
                    {row.label}
                  </th>
                  <td className="px-4 py-3.5 leading-relaxed text-[#e4e4e7]">{row.left}</td>
                  <td className="pl-4 py-3.5 leading-relaxed text-[#e4e4e7]">{row.right}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
