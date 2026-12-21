"use client";

import { useCallback, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Clock,
  Cpu,
  Globe2,
  KeyRound,
  Link2,
  MapPin,
  RotateCcw,
  Server,
  ShieldAlert,
} from "lucide-react";
import {
  CASE_REGIONS,
  CASE_VECTORS,
  type CaseRegion,
  type CaseVector,
  type CyberCase,
} from "@/data/cases";

type RegionFilter = "All" | CaseRegion;
type VectorFilter = "All" | CaseVector;

interface BreachLabExplorerProps {
  cases: CyberCase[];
}

const REGION_SET = new Set<string>(CASE_REGIONS);
const VECTOR_SET = new Set<string>(CASE_VECTORS);

const VECTOR_ICONS: Record<CaseVector, typeof Link2> = {
  "Supply Chain": Link2,
  "AI & Agents": Cpu,
  "Injection & Zero-Days": ShieldAlert,
  "Identity & OAuth": KeyRound,
  "OT & Infrastructure": Server,
};

const VECTOR_ACCENTS: Record<CaseVector, string> = {
  "Supply Chain": "border-[#22d3ee]/30 bg-[#22d3ee]/10 text-[#22d3ee]",
  "AI & Agents": "border-[#ff3d8b]/30 bg-[#ff3d8b]/10 text-[#ff6ea8]",
  "Injection & Zero-Days": "border-amber-400/30 bg-amber-400/10 text-amber-300",
  "Identity & OAuth": "border-violet-400/30 bg-violet-400/10 text-violet-300",
  "OT & Infrastructure": "border-[#59d499]/30 bg-[#59d499]/10 text-[#59d499]",
};

function subscribeToUrl(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener("cyberwallah:cases-filter", callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener("cyberwallah:cases-filter", callback);
  };
}

function getQuerySnapshot(): string {
  return window.location.search;
}

function getServerQuerySnapshot(): string {
  return "";
}

export function BreachLabExplorer({ cases }: BreachLabExplorerProps) {
  const queryString = useSyncExternalStore(
    subscribeToUrl,
    getQuerySnapshot,
    getServerQuerySnapshot,
  );

  const params = new URLSearchParams(queryString);
  const rawRegion = params.get("region");
  const rawVector = params.get("vector");

  const activeRegion: RegionFilter =
    rawRegion && REGION_SET.has(rawRegion) ? (rawRegion as CaseRegion) : "All";
  const activeVector: VectorFilter =
    rawVector && VECTOR_SET.has(rawVector) ? (rawVector as CaseVector) : "All";

  const updateFilters = useCallback(
    (nextRegion: RegionFilter, nextVector: VectorFilter) => {
      const nextParams = new URLSearchParams(window.location.search);
      if (nextRegion === "All") {
        nextParams.delete("region");
      } else {
        nextParams.set("region", nextRegion);
      }
      if (nextVector === "All") {
        nextParams.delete("vector");
      } else {
        nextParams.set("vector", nextVector);
      }
      const nextSearch = nextParams.toString();
      const nextUrl = nextSearch
        ? `${window.location.pathname}?${nextSearch}`
        : window.location.pathname;
      window.history.replaceState(null, "", nextUrl);
      window.dispatchEvent(new Event("cyberwallah:cases-filter"));
    },
    [],
  );

  const filteredCases = cases.filter((item) => {
    const regionOk = activeRegion === "All" || item.region === activeRegion;
    const vectorOk = activeVector === "All" || item.vector === activeVector;
    return regionOk && vectorOk;
  });

  const hasActiveFilter = activeRegion !== "All" || activeVector !== "All";

  return (
    <div className="space-y-6">
      {/* Filter Controls */}
      <section
        id="cases-explorer"
        aria-label="Filter real-world breach cases"
        className="ray-card scroll-mt-24 p-5 sm:p-6"
      >
        <div className="space-y-4">
          {/* Region Row */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#9c9c9d]">
                <MapPin className="h-3.5 w-3.5 text-[#22d3ee]" />
                Region:
              </span>
              <button
                type="button"
                onClick={() => updateFilters("All", activeVector)}
                className={`min-h-[40px] rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                  activeRegion === "All"
                    ? "border-white/30 bg-white text-[#07080a]"
                    : "border-white/10 bg-white/[0.03] text-[#c7c7c9] hover:border-white/25 hover:text-white"
                }`}
              >
                All Regions ({cases.length})
              </button>
              {CASE_REGIONS.map((region) => {
                const count = cases.filter((c) => c.region === region).length;
                const isSelected = activeRegion === region;
                const isIndia = region === "India";
                return (
                  <button
                    key={region}
                    type="button"
                    onClick={() => updateFilters(region, activeVector)}
                    className={`min-h-[40px] rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                      isSelected
                        ? isIndia
                          ? "border-[#59d499]/50 bg-[#59d499]/20 text-[#59d499]"
                          : "border-[#22d3ee]/50 bg-[#22d3ee]/15 text-[#22d3ee]"
                        : isIndia
                          ? "border-[#59d499]/25 bg-[#59d499]/5 text-[#9ee6c2] hover:border-[#59d499]/45"
                          : "border-white/10 bg-white/[0.03] text-[#c7c7c9] hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {isIndia ? "India Focus" : region} ({count})
                  </button>
                );
              })}
            </div>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={() => updateFilters("All", "All")}
                className="inline-flex min-h-[40px] w-fit items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-[#9c9c9d] transition-colors hover:border-white/25 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" />
                Reset filters
              </button>
            )}
          </div>

          {/* Attack Vector Row */}
          <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#9c9c9d]">
              <ShieldAlert className="h-3.5 w-3.5 text-[#ff3d8b]" />
              Attack Vector:
            </span>
            <button
              type="button"
              onClick={() => updateFilters(activeRegion, "All")}
              className={`min-h-[40px] rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                activeVector === "All"
                  ? "border-white/30 bg-white text-[#07080a]"
                  : "border-white/10 bg-white/[0.03] text-[#c7c7c9] hover:border-white/25 hover:text-white"
              }`}
            >
              All Vectors
            </button>
            {CASE_VECTORS.map((vector) => {
              const Icon = VECTOR_ICONS[vector];
              const isSelected = activeVector === vector;
              const count = cases.filter((c) => c.vector === vector).length;
              return (
                <button
                  key={vector}
                  type="button"
                  onClick={() => updateFilters(activeRegion, vector)}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                    isSelected
                      ? VECTOR_ACCENTS[vector]
                      : "border-white/10 bg-white/[0.03] text-[#c7c7c9] hover:border-white/25 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {vector} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#9c9c9d]">
        <span>
          Showing{" "}
          <strong className="font-semibold text-white">
            {filteredCases.length}
          </strong>{" "}
          of {cases.length} case studies
        </span>
        <span>
          Includes interactive kill-chain diagram &amp; code flaw lab in every
          story
        </span>
      </div>

      {/* Equal-Height Editorial Card Grid */}
      {filteredCases.length === 0 ? (
        <div className="ray-card p-8 text-center">
          <p className="text-sm text-[#c7c7c9]">
            No case studies match that Region + Attack Vector combination.
          </p>
          <button
            type="button"
            onClick={() => updateFilters("All", "All")}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white hover:bg-white/10"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Show all {cases.length} cases
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredCases.map((item) => {
            const VectorIcon = VECTOR_ICONS[item.vector];

            return (
              <Link
                key={item.slug}
                href={`/cases/${item.slug}`}
                className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b101b]/80 p-6 transition-all hover:-translate-y-0.5 hover:border-cyan-500/30"
              >
                <div>
                  {/* Meta Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${VECTOR_ACCENTS[item.vector]}`}
                    >
                      <VectorIcon className="h-3 w-3" />
                      {item.vector}
                    </span>
                    <div className="flex items-center gap-2 text-xs text-[#9c9c9d]">
                      <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[11px] text-[#c7c7c9]">
                        <Globe2 className="h-3 w-3 text-[#22d3ee]" />
                        {item.region}
                      </span>
                      <span>{item.date}</span>
                    </div>
                  </div>

                  {/* Headline & Impact */}
                  <h2 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-white transition-colors group-hover:text-[#22d3ee]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#22d3ee]">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    {item.impactMetric}
                  </p>

                  {/* 2-line Editorial Hook */}
                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#b4b4b8]">
                    {item.hook}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#9c9c9d]">
                    <Clock className="h-3.5 w-3.5" />
                    {item.readTime}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-white transition-colors group-hover:text-[#22d3ee]">
                    <span>Read Full Story</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
