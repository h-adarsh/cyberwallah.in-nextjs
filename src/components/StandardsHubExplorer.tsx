"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Compass,
  Filter,
  Info,
  Scale,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  SECURITY_STANDARDS,
  STANDARD_INDUSTRIES,
  STANDARD_REGIONS,
  type SecurityStandard,
  type StandardIndustry,
  type StandardRegion,
} from "@/data/standards";
import {
  DISCOVERY_ACTIVITIES,
  DISCOVERY_DATA_TYPES,
  DISCOVERY_INDUSTRIES,
  DISCOVERY_OBJECTIVES,
  DISCOVERY_REGIONS,
  FUNDAMENTALS_CARDS,
  LEARNING_CATEGORIES,
  STANDARD_ENRICHMENT,
  computeDiscoveryRecommendations,
  getComparisonInsight,
} from "@/data/standards-discovery";
import { CALLOUT_TONES, EYEBROW_PILL, SURFACES } from "@/lib/ui-tokens";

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

type ComplianceFilterType =
  | "All"
  | "Mandatory Law"
  | "Contractual / Industry"
  | "Voluntary Standard / Framework";

const COMPLIANCE_FILTER_OPTIONS: ComplianceFilterType[] = [
  "All",
  "Mandatory Law",
  "Contractual / Industry",
  "Voluntary Standard / Framework",
];

function getComplianceBucket(slug: string, standard: SecurityStandard): ComplianceFilterType {
  if (slug === "pci-dss") return "Contractual / Industry";
  if (standard.enforcement === "Mandatory Law / Regulation") return "Mandatory Law";
  return "Voluntary Standard / Framework";
}

const COMPARE_PRESETS: Array<{ label: string; left: string; right: string }> = [
  { label: "ISO 27001 vs SOC 2", left: "iso-27001", right: "soc-2" },
  { label: "GDPR vs DPDP Act", left: "gdpr", right: "dpdp-act" },
  { label: "NIST CSF 2.0 vs CIS Controls", left: "nist-csf", right: "cis-controls" },
  { label: "PCI DSS vs HIPAA", left: "pci-dss", right: "hipaa" },
];

interface ComparisonRow {
  label: string;
  left: string;
  right: string;
  detailedOnly?: boolean;
}

function getComparisonRows(left: SecurityStandard, right: SecurityStandard): ComparisonRow[] {
  const leftMeta = STANDARD_ENRICHMENT[left.slug];
  const rightMeta = STANDARD_ENRICHMENT[right.slug];

  return [
    {
      label: "Classification & Nature",
      left: `${leftMeta?.classification ?? left.group} — ${leftMeta?.complianceNature ?? left.enforcement}`,
      right: `${rightMeta?.classification ?? right.group} — ${rightMeta?.complianceNature ?? right.enforcement}`,
    },
    {
      label: "Issuing Authority",
      left: left.issuingBody,
      right: right.issuingBody,
    },
    {
      label: "Primary Purpose",
      left: leftMeta?.primaryPurpose ?? left.tagline,
      right: rightMeta?.primaryPurpose ?? right.tagline,
    },
    {
      label: "Scope & Latest Version",
      left: `${left.latestVersion} · ${left.keyControlMetric}`,
      right: `${right.latestVersion} · ${right.keyControlMetric}`,
    },
    {
      label: "Applicability",
      left: `${left.regions.join(", ")} — ${leftMeta?.applicabilitySummary ?? left.whereUsed}`,
      right: `${right.regions.join(", ")} — ${rightMeta?.applicabilitySummary ?? right.whereUsed}`,
    },
    {
      label: "Assessment & Outcome",
      left: leftMeta?.assessmentModel ?? left.certificationAndLicensing.howCertified,
      right: rightMeta?.assessmentModel ?? right.certificationAndLicensing.howCertified,
    },
    {
      label: "Requirements & Implementation",
      left: left.howUsedSummary,
      right: right.howUsedSummary,
      detailedOnly: true,
    },
    {
      label: "Audit & Cost Model",
      left: `Auditors: ${left.certificationAndLicensing.whoAudits} | Cost: ${left.certificationAndLicensing.costModel}`,
      right: `Auditors: ${right.certificationAndLicensing.whoAudits} | Cost: ${right.certificationAndLicensing.costModel}`,
      detailedOnly: true,
    },
    {
      label: "Legal & Contractual Impact",
      left: `Risk: ${left.penaltiesAndBenefits.penalties} | Upside: ${left.penaltiesAndBenefits.benefits}`,
      right: `Risk: ${right.penaltiesAndBenefits.penalties} | Upside: ${right.penaltiesAndBenefits.benefits}`,
      detailedOnly: true,
    },
  ];
}

export default function StandardsHubExplorer() {
  const search = useSyncExternalStore(subscribeUrl, getUrlSnapshot, getServerUrlSnapshot);

  const [expandedFundamentalId, setExpandedFundamentalId] = useState<string | null>(null);
  const [compareMode, setCompareMode] = useState<"quick" | "detailed">("quick");

  // Compliance Discovery state
  const [discoveryIndustry, setDiscoveryIndustry] = useState<string>(DISCOVERY_INDUSTRIES[0]);
  const [discoveryRegions, setDiscoveryRegions] = useState<string[]>(["India"]);
  const [discoveryDataTypes, setDiscoveryDataTypes] = useState<string[]>([
    "Personal Data (names, emails, IDs)",
  ]);
  const [discoveryActivities, setDiscoveryActivities] = useState<string[]>([
    "Selling B2B Software to Enterprises",
  ]);
  const [discoveryObjective, setDiscoveryObjective] = useState<string>(DISCOVERY_OBJECTIVES[0]);

  const toggleMulti = (
    list: string[],
    setter: (next: string[]) => void,
    value: string
  ) => {
    if (list.includes(value)) {
      if (list.length === 1) return;
      setter(list.filter((item) => item !== value));
    } else {
      setter([...list, value]);
    }
  };

  const discoveryRecommendations = useMemo(
    () =>
      computeDiscoveryRecommendations({
        industry: discoveryIndustry,
        regions: discoveryRegions,
        dataTypes: discoveryDataTypes,
        activities: discoveryActivities,
        objective: discoveryObjective,
      }),
    [
      discoveryIndustry,
      discoveryRegions,
      discoveryDataTypes,
      discoveryActivities,
      discoveryObjective,
    ]
  );

  const { queryFilter, regionFilter, industryFilter, typeFilter, leftSlug, rightSlug } =
    useMemo(() => {
      const params = new URLSearchParams(search);
      const rawQ = params.get("q") ?? "";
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

      const validType: ComplianceFilterType =
        rawType && (COMPLIANCE_FILTER_OPTIONS as string[]).includes(rawType)
          ? (rawType as ComplianceFilterType)
          : "All";

      const slugSet = new Set(SECURITY_STANDARDS.map((s) => s.slug));
      const validLeft = rawLeft && slugSet.has(rawLeft) ? rawLeft : "iso-27001";
      const validRight = rawRight && slugSet.has(rawRight) ? rawRight : "soc-2";

      return {
        queryFilter: rawQ,
        regionFilter: validRegion,
        industryFilter: validIndustry,
        typeFilter: validType,
        leftSlug: validLeft,
        rightSlug: validRight,
      };
    }, [search]);

  const filteredStandards = useMemo(() => {
    const q = queryFilter.trim().toLowerCase();
    return SECURITY_STANDARDS.filter((standard) => {
      if (regionFilter !== "All" && !standard.regions.includes(regionFilter)) {
        return false;
      }
      if (industryFilter !== "All" && !standard.industries.includes(industryFilter)) {
        return false;
      }
      if (typeFilter !== "All" && getComplianceBucket(standard.slug, standard) !== typeFilter) {
        return false;
      }
      if (q) {
        const meta = STANDARD_ENRICHMENT[standard.slug];
        const haystack = [
          standard.name,
          standard.shortName,
          standard.code,
          standard.tagline,
          meta?.classification ?? "",
          meta?.primaryPurpose ?? "",
          standard.issuingBody,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [queryFilter, regionFilter, industryFilter, typeFilter]);

  const hasActiveFilters =
    queryFilter.trim().length > 0 ||
    regionFilter !== "All" ||
    industryFilter !== "All" ||
    typeFilter !== "All";

  const leftStandard =
    SECURITY_STANDARDS.find((s) => s.slug === leftSlug) ?? SECURITY_STANDARDS[0];
  const rightStandard =
    SECURITY_STANDARDS.find((s) => s.slug === rightSlug) ?? SECURITY_STANDARDS[5];

  const allComparisonRows = useMemo(
    () => getComparisonRows(leftStandard, rightStandard),
    [leftStandard, rightStandard]
  );

  const visibleComparisonRows = useMemo(
    () =>
      compareMode === "quick"
        ? allComparisonRows.filter((row) => !row.detailedOnly)
        : allComparisonRows,
    [allComparisonRows, compareMode]
  );

  const comparisonInsight = useMemo(
    () => getComparisonInsight(leftStandard.slug, rightStandard.slug),
    [leftStandard.slug, rightStandard.slug]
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
    <div className="space-y-14">
      {/* Section B: Start Here — Understand the Fundamentals */}
      <section aria-labelledby="fundamentals-heading" className="space-y-5">
        <div className="max-w-3xl">
          <span className={EYEBROW_PILL.cyan}>
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Start Here · Fundamentals
          </span>
          <h2
            id="fundamentals-heading"
            className="mt-3 font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Understand the Fundamentals First
          </h2>
          <p className="mt-2 font-sans text-sm leading-relaxed text-slate-300 sm:text-base">
            New to cybersecurity compliance? Start with these four plain-English concepts before
            diving into specific standards or laws.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {FUNDAMENTALS_CARDS.map((card) => {
            const expanded = expandedFundamentalId === card.id;
            return (
              <article
                key={card.id}
                className={`${SURFACES.primaryCardHover} flex min-w-0 flex-col justify-between p-5 sm:p-6`}
              >
                <div className="space-y-3">
                  <h3 className="font-sans text-lg font-semibold text-white">
                    {card.title}
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-slate-200">
                    {card.summary}
                  </p>
                  <div className={`${SURFACES.nestedCard} p-3.5`}>
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                      Practical Example
                    </p>
                    <p className="mt-1 font-sans text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {card.example}
                    </p>
                  </div>

                  {expanded && (
                    <div className={`${CALLOUT_TONES.cyan} p-3.5`}>
                      <p className="font-sans text-xs leading-relaxed text-slate-100 sm:text-sm">
                        {card.deepDive}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-3.5">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() =>
                      setExpandedFundamentalId(expanded ? null : card.id)
                    }
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-2 font-sans text-xs font-semibold text-cyan-300 transition hover:bg-white/[0.04] hover:text-white"
                  >
                    <span>{expanded ? "Hide explanation" : "Learn more"}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        expanded ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <Link
                    href={card.learnMoreHref}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-2 font-sans text-xs font-medium text-slate-300 transition hover:text-white"
                  >
                    <span>{card.learnMoreLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section C: Compliance Discovery */}
      <section
        id="discovery"
        aria-labelledby="discovery-heading"
        className={`${SURFACES.primaryCard} space-y-6 p-5 sm:p-6`}
      >
        <div className="flex flex-col gap-2 border-b border-white/[0.08] pb-5">
          <span className={`${EYEBROW_PILL.indigo} w-fit`}>
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            Interactive Compliance Discovery
          </span>
          <h2
            id="discovery-heading"
            className="font-sans text-2xl font-bold tracking-tight text-white"
          >
            Which Security Standards Apply to Your Organization?
          </h2>
          <p className="max-w-3xl font-sans text-sm leading-relaxed text-slate-300">
            Select your organization&apos;s industry, operating regions, data types, activities, and
            goal to see which standards, frameworks, and laws are typically relevant.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="space-y-4">
            <div>
              <label
                htmlFor="discovery-industry"
                className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                1. Industry
              </label>
              <select
                id="discovery-industry"
                value={discoveryIndustry}
                onChange={(e) => setDiscoveryIndustry(e.target.value)}
                className="ray-input min-h-[42px] w-full rounded-xl px-3 py-2 font-sans text-sm text-white"
              >
                {DISCOVERY_INDUSTRIES.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <p className="mb-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-slate-300">
                2. Operating Regions (Select one or more)
              </p>
              <div className="flex flex-wrap gap-2">
                {DISCOVERY_REGIONS.map((region) => {
                  const active = discoveryRegions.includes(region);
                  return (
                    <button
                      key={region}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        toggleMulti(discoveryRegions, setDiscoveryRegions, region)
                      }
                      className={`min-h-[40px] rounded-lg border px-3 py-2 font-sans text-xs font-medium transition ${
                        active
                          ? "border-cyan-400/60 bg-cyan-500/15 text-cyan-200"
                          : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {region}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-slate-300">
                3. Type of Data Handled
              </p>
              <div className="flex flex-wrap gap-2">
                {DISCOVERY_DATA_TYPES.map((dt) => {
                  const active = discoveryDataTypes.includes(dt);
                  return (
                    <button
                      key={dt}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        toggleMulti(discoveryDataTypes, setDiscoveryDataTypes, dt)
                      }
                      className={`min-h-[40px] rounded-lg border px-3 py-2 font-sans text-xs font-medium transition ${
                        active
                          ? "border-cyan-400/60 bg-cyan-500/15 text-cyan-200"
                          : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {dt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-slate-300">
                4. Business Activities
              </p>
              <div className="flex flex-wrap gap-2">
                {DISCOVERY_ACTIVITIES.map((act) => {
                  const active = discoveryActivities.includes(act);
                  return (
                    <button
                      key={act}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        toggleMulti(discoveryActivities, setDiscoveryActivities, act)
                      }
                      className={`min-h-[40px] rounded-lg border px-3 py-2 font-sans text-xs font-medium transition ${
                        active
                          ? "border-indigo-400/60 bg-indigo-500/15 text-indigo-200"
                          : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {act}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="discovery-objective"
                className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                5. Primary Compliance Objective
              </label>
              <select
                id="discovery-objective"
                value={discoveryObjective}
                onChange={(e) => setDiscoveryObjective(e.target.value)}
                className="ray-input min-h-[42px] w-full rounded-xl px-3 py-2 font-sans text-sm text-white"
              >
                {DISCOVERY_OBJECTIVES.map((obj) => (
                  <option key={obj} value={obj}>
                    {obj}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Recommendations Output */}
          <div className="flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-sans text-base font-semibold text-white">
                  Potentially Relevant Resources ({discoveryRecommendations.length})
                </h3>
                <span className="font-sans text-xs text-slate-400">
                  Updates live
                </span>
              </div>

              <div className="space-y-2.5" data-testid="discovery-results">
                {discoveryRecommendations.map((rec) => {
                  const std = SECURITY_STANDARDS.find((s) => s.slug === rec.slug);
                  const meta = STANDARD_ENRICHMENT[rec.slug];
                  if (!std) return null;
                  return (
                    <div
                      key={rec.slug}
                      className={`${SURFACES.nestedCard} flex flex-col gap-2 p-4`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            href={`/standards/${std.slug}`}
                            className="font-sans text-sm font-semibold text-cyan-300 hover:text-white"
                          >
                            {std.shortName}
                          </Link>
                          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-sans text-[11px] font-medium text-slate-300">
                            {meta?.classification ?? std.group}
                          </span>
                        </div>
                        <Link
                          href={`/standards/${std.slug}`}
                          className="inline-flex min-h-[36px] items-center gap-1 font-sans text-xs font-semibold text-cyan-300 hover:text-white"
                        >
                          <span>Open guide</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                      <p className="font-sans text-xs leading-relaxed text-slate-200">
                        {rec.reason}
                      </p>
                      <p className="font-sans text-[11px] leading-relaxed text-slate-400">
                        <strong className="font-medium text-slate-300">Applicability:</strong>{" "}
                        {rec.applicabilityNote}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className={`${CALLOUT_TONES.amber} flex items-start gap-2.5 p-3.5`}>
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                aria-hidden="true"
              />
              <p className="font-sans text-xs leading-relaxed text-amber-100">
                Educational guidance only—not legal advice. Actual obligations depend on legal
                thresholds, contracts, and data flows; verify against official requirements and
                qualified counsel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section D: Explore by Category + Search & Filtering */}
      <section id="explore" aria-labelledby="explore-heading" className="space-y-8 scroll-mt-24">
        <div className="space-y-2">
          <h2
            id="explore-heading"
            className="font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Explore by Category
          </h2>
          <p className="max-w-3xl font-sans text-sm leading-relaxed text-slate-300">
            Resources are grouped by their practical role. Each card labels its actual
            classification—because a certifiable ISO standard, a voluntary framework, an attestation
            report, and a statutory privacy law work very differently.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div
          aria-label="Search and filter security standards"
          className={`${SURFACES.primaryCard} space-y-5 p-5 sm:p-6`}
        >
          <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <Filter className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <h3 className="font-sans text-base font-semibold text-white">
                Search &amp; Filter Standards
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-sans text-xs tabular-nums text-slate-300">
                Showing <strong className="text-white">{filteredStandards.length}</strong> of{" "}
                {SECURITY_STANDARDS.length} resources
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() =>
                    updateQueryParams({ q: null, region: null, industry: null, type: null })
                  }
                  className="min-h-[40px] rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2 font-sans text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {/* Search input */}
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search security standards, frameworks, or laws"
              placeholder="Search ISO 27001, SOC 2, DPDP, GDPR, PCI DSS, NIST..."
              value={queryFilter}
              onChange={(e) => updateQueryParams({ q: e.target.value || null })}
              className="ray-input min-h-[42px] w-full rounded-xl pr-10 pl-10 font-sans text-sm text-white placeholder-[#94a3b8]"
            />
            {queryFilter && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => updateQueryParams({ q: null })}
                className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {/* Region chips */}
            <div>
              <p className="mb-2 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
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
                      className={`min-h-[40px] rounded-lg border px-3 py-2 font-sans text-xs font-medium transition ${
                        active
                          ? "border-cyan-400/60 bg-cyan-500/15 text-cyan-200"
                          : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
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
                className="mb-2 block font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400"
              >
                Industry
              </label>
              <select
                id="standards-industry-filter"
                value={industryFilter}
                onChange={(e) => updateQueryParams({ industry: e.target.value })}
                className="ray-input min-h-[40px] w-full rounded-lg px-3 py-2 font-sans text-xs text-white"
              >
                <option value="All">All Target Industries</option>
                {STANDARD_INDUSTRIES.map((industry) => (
                  <option key={industry} value={industry}>
                    {industry}
                  </option>
                ))}
              </select>
            </div>

            {/* Compliance Type chips */}
            <div>
              <p className="mb-2 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                Compliance Type
              </p>
              <div className="flex flex-wrap gap-1.5">
                {COMPLIANCE_FILTER_OPTIONS.map((typeOption) => {
                  const active = typeFilter === typeOption;
                  return (
                    <button
                      key={typeOption}
                      type="button"
                      aria-pressed={active}
                      onClick={() => updateQueryParams({ type: typeOption })}
                      className={`min-h-[40px] rounded-lg border px-3 py-2 font-sans text-xs font-medium transition ${
                        active
                          ? "border-cyan-400/60 bg-cyan-500/15 text-cyan-200"
                          : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {typeOption === "All" ? "All Types" : typeOption}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Categorized Standard Cards */}
        {filteredStandards.length === 0 ? (
          <div className={`${SURFACES.primaryCard} p-8 text-center`}>
            <p className="font-sans text-base font-medium text-white">
              No resources match those combined filters.
            </p>
            <p className="mt-1 font-sans text-sm text-slate-400">
              Reset your search or filters to view all {SECURITY_STANDARDS.length} standards,
              frameworks, and laws.
            </p>
            <button
              type="button"
              onClick={() =>
                updateQueryParams({ q: null, region: null, industry: null, type: null })
              }
              className="mt-4 min-h-[40px] rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 font-sans text-xs font-semibold text-white transition hover:border-cyan-400/50"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {LEARNING_CATEGORIES.map((category) => {
              const items = filteredStandards.filter(
                (s) => STANDARD_ENRICHMENT[s.slug]?.learningCategory === category.id
              );
              if (items.length === 0) return null;

              return (
                <section key={category.id} aria-labelledby={`cat-${category.id}`}>
                  <div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-white/[0.08] pb-3">
                    <div>
                      <h3
                        id={`cat-${category.id}`}
                        className="font-sans text-lg font-semibold text-white sm:text-xl"
                      >
                        {category.id}
                      </h3>
                      <p className="mt-0.5 font-sans text-xs text-slate-400 sm:text-sm">
                        {category.description}
                      </p>
                    </div>
                    <span className="font-sans text-xs font-semibold text-slate-400">
                      {items.length} {items.length === 1 ? "resource" : "resources"}
                    </span>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {items.map((standard) => {
                      const meta = STANDARD_ENRICHMENT[standard.slug];
                      return (
                        <article
                          key={standard.slug}
                          className={`${SURFACES.primaryCardHover} flex min-w-0 flex-col justify-between p-5`}
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-300">
                                {standard.code}
                              </span>
                              <span className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 font-sans text-[11px] font-medium text-cyan-200">
                                {meta?.classification ?? standard.group}
                              </span>
                            </div>

                            <h4 className="mt-3 font-sans text-lg font-semibold text-white">
                              <Link
                                href={`/standards/${standard.slug}`}
                                className="transition hover:text-cyan-300"
                              >
                                {standard.shortName}
                              </Link>
                            </h4>

                            <p className="mt-1 font-sans text-xs text-slate-400">
                              {standard.latestVersion}
                            </p>

                            <p className="mt-3 font-sans text-sm leading-relaxed text-slate-200">
                              {standard.tagline}
                            </p>

                            <p className="mt-2.5 font-sans text-xs leading-relaxed text-slate-300">
                              <strong className="font-semibold text-white">Primary purpose:</strong>{" "}
                              {meta?.primaryPurpose ?? standard.tagline}
                            </p>

                            <div className="mt-4 flex flex-wrap gap-1.5">
                              {standard.regions.map((region) => (
                                <span
                                  key={region}
                                  className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-sans text-[11px] text-slate-300"
                                >
                                  {region}
                                </span>
                              ))}
                              {standard.industries.slice(0, 2).map((industry) => (
                                <span
                                  key={industry}
                                  className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-sans text-[11px] text-slate-300"
                                >
                                  {industry}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-3.5">
                            <Link
                              href={`/standards/${standard.slug}`}
                              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-1 font-sans text-xs font-semibold text-cyan-300 transition hover:text-white"
                            >
                              <span>Learn More</span>
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>

                            <div className="flex items-center gap-2">
                              {standard.owaspHubHref && (
                                <Link
                                  href={standard.owaspHubHref}
                                  className="inline-flex min-h-[40px] items-center rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 font-sans text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
                                >
                                  OWASP
                                </Link>
                              )}
                              <button
                                type="button"
                                onClick={() => handleSelectForCompare(standard.slug)}
                                className="inline-flex min-h-[40px] items-center rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 font-sans text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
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
      </section>

      {/* Section E: Side-by-Side Standard Comparison Tool */}
      <section
        id="compare"
        aria-labelledby="compare-heading"
        className={`${SURFACES.primaryCard} space-y-6 scroll-mt-24 p-5 sm:p-6`}
      >
        <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              Side-by-Side Comparison Tool
            </p>
            <h2
              id="compare-heading"
              className="mt-1 font-sans text-2xl font-semibold text-white"
            >
              Compare Two Security Standards
            </h2>
            <p className="mt-1 font-sans text-sm text-slate-300">
              Contrast classification, issuing authority, scope, assessment model, and legal or
              contractual implications across any pair.
            </p>
          </div>

          {/* Quick vs Detailed toggle */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Comparison detail level"
              className="inline-flex rounded-xl border border-white/10 bg-white/[0.03] p-1"
            >
              <button
                type="button"
                aria-pressed={compareMode === "quick"}
                onClick={() => setCompareMode("quick")}
                className={`min-h-[36px] rounded-lg px-3 py-1.5 font-sans text-xs font-semibold transition ${
                  compareMode === "quick"
                    ? "bg-cyan-500/20 text-cyan-200"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Quick Comparison
              </button>
              <button
                type="button"
                aria-pressed={compareMode === "detailed"}
                onClick={() => setCompareMode("detailed")}
                className={`min-h-[36px] rounded-lg px-3 py-1.5 font-sans text-xs font-semibold transition ${
                  compareMode === "detailed"
                    ? "bg-cyan-500/20 text-cyan-200"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Detailed Comparison
              </button>
            </div>
          </div>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap gap-1.5">
          {COMPARE_PRESETS.map((preset) => {
            const active = leftSlug === preset.left && rightSlug === preset.right;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => updateQueryParams({ left: preset.left, right: preset.right })}
                className={`min-h-[40px] rounded-lg border px-3 py-2 font-sans text-xs font-medium transition ${
                  active
                    ? "border-cyan-400/60 bg-cyan-500/15 text-cyan-200"
                    : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        {/* Selector Controls */}
        <div className="grid items-end gap-3 sm:grid-cols-[1fr_auto_1fr]">
          <div>
            <label
              htmlFor="compare-standard-left"
              className="mb-1.5 block font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-300"
            >
              Standard A
            </label>
            <select
              id="compare-standard-left"
              value={leftStandard.slug}
              onChange={(e) => updateQueryParams({ left: e.target.value })}
              className="ray-input min-h-[42px] w-full rounded-lg px-3 py-2.5 font-sans text-sm text-white"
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
            onClick={() =>
              updateQueryParams({ left: rightStandard.slug, right: leftStandard.slug })
            }
            aria-label="Swap compared standards"
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 font-sans text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sm:hidden">Swap Standards</span>
          </button>

          <div>
            <label
              htmlFor="compare-standard-right"
              className="mb-1.5 block font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-300"
            >
              Standard B
            </label>
            <select
              id="compare-standard-right"
              value={rightStandard.slug}
              onChange={(e) => updateQueryParams({ right: e.target.value })}
              className="ray-input min-h-[42px] w-full rounded-lg px-3 py-2.5 font-sans text-sm text-white"
            >
              {SECURITY_STANDARDS.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.shortName} ({s.latestVersion})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Key Distinction Callout */}
        {comparisonInsight && (
          <div className={`${CALLOUT_TONES.cyan} flex items-start gap-2.5 p-4`}>
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
            <p className="font-sans text-xs leading-relaxed text-slate-100 sm:text-sm">
              {comparisonInsight}
            </p>
          </div>
        )}

        {/* Mobile (<640px): Stacked Comparison Cards */}
        <div className="space-y-3 sm:hidden" data-testid="mobile-comparison-cards">
          {visibleComparisonRows.map((row) => (
            <div
              key={row.label}
              className={`${SURFACES.nestedCard} min-w-0 p-4`}
            >
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                {row.label}
              </p>

              <div className="mt-3 space-y-2.5">
                <div className="rounded-lg border border-cyan-500/25 bg-cyan-500/[0.06] p-3">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="font-sans text-[11px] font-semibold tracking-wide text-cyan-300">
                      {leftStandard.shortName}
                    </span>
                    <ShieldCheck className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                  </div>
                  <p className="font-sans text-xs leading-relaxed text-slate-200">{row.left}</p>
                </div>

                <div className="rounded-lg border border-indigo-500/25 bg-indigo-500/[0.06] p-3">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="font-sans text-[11px] font-semibold tracking-wide text-indigo-300">
                      {rightStandard.shortName}
                    </span>
                    <CheckCircle2 className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
                  </div>
                  <p className="font-sans text-xs leading-relaxed text-slate-200">{row.right}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet & Desktop (>=640px): Side-by-Side Table */}
        <div className="hidden overflow-x-auto sm:block" data-testid="desktop-comparison-table">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/[0.08]">
                <th className="w-48 py-3 pr-4 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Dimension
                </th>
                <th className="w-1/2 px-4 py-3">
                  <Link
                    href={`/standards/${leftStandard.slug}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 font-sans text-sm font-semibold text-cyan-300 hover:underline"
                  >
                    <span>{leftStandard.shortName}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <p className="mt-0.5 font-sans text-xs font-normal text-slate-400">
                    {leftStandard.latestVersion}
                  </p>
                </th>
                <th className="w-1/2 pl-4 py-3">
                  <Link
                    href={`/standards/${rightStandard.slug}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 font-sans text-sm font-semibold text-indigo-300 hover:underline"
                  >
                    <span>{rightStandard.shortName}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <p className="mt-0.5 font-sans text-xs font-normal text-slate-400">
                    {rightStandard.latestVersion}
                  </p>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {visibleComparisonRows.map((row) => (
                <tr key={row.label} className="align-top transition hover:bg-white/[0.02]">
                  <th
                    scope="row"
                    className="py-3.5 pr-4 font-sans text-xs font-semibold uppercase tracking-[0.1em] text-slate-400"
                  >
                    {row.label}
                  </th>
                  <td className="px-4 py-3.5 font-sans leading-relaxed text-slate-200">
                    {row.left}
                  </td>
                  <td className="pl-4 py-3.5 font-sans leading-relaxed text-slate-200">
                    {row.right}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
