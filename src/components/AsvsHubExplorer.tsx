"use client";

import Link from "next/link";
import { ArrowRight, KeyRound, Search, ShieldCheck, X } from "lucide-react";
import { useMemo, useState } from "react";
import {
  ASVS_CHAPTERS,
  ASVS_CHAPTER_GROUPS,
  type AsvsChapter,
  type AsvsLevel,
} from "@/data/asvs";

type LevelFilter = "all" | AsvsLevel;
type AppPreset = "all" | "web" | "api" | "webrtc" | "auth";

const LEVEL_OPTIONS: { value: LevelFilter; label: string }[] = [
  { value: "all", label: "All Levels (345)" },
  { value: 1, label: "L1 Starter (70)" },
  { value: 2, label: "L2 Standard (183)" },
  { value: 3, label: "L3 High Assurance (92)" },
];

const APP_PRESETS: { value: AppPreset; label: string }[] = [
  { value: "all", label: "All Apps" },
  { value: "web", label: "Web App" },
  { value: "api", label: "REST / GraphQL API" },
  { value: "webrtc", label: "Real-Time / WebRTC" },
  { value: "auth", label: "Auth / SSO Focus" },
];

function getPresetRelation(
  chapterSlug: string,
  preset: AppPreset,
): { status: "active" | "highlighted" | "na"; note?: string } {
  if (preset === "all") return { status: "active" };
  if (preset === "api") {
    if (chapterSlug === "v3") {
      return { status: "na", note: "N/A for pure M2M API" };
    }
    if (chapterSlug === "v17") {
      return { status: "na", note: "N/A unless hosting WebRTC" };
    }
    if (["v4", "v8", "v9", "v10"].includes(chapterSlug)) {
      return { status: "highlighted", note: "Core API Focus" };
    }
    return { status: "active" };
  }
  if (preset === "web") {
    if (chapterSlug === "v17") {
      return { status: "na", note: "Skip unless running WebRTC" };
    }
    if (["v1", "v2", "v3", "v6", "v7", "v8"].includes(chapterSlug)) {
      return { status: "highlighted", note: "Core Web Focus" };
    }
    return { status: "active" };
  }
  if (preset === "webrtc") {
    if (["v17", "v4", "v12", "v11"].includes(chapterSlug)) {
      return { status: "highlighted", note: "Real-Time Focus" };
    }
    return { status: "active" };
  }
  if (preset === "auth") {
    if (["v6", "v7", "v8", "v9", "v10"].includes(chapterSlug)) {
      return { status: "highlighted", note: "Identity & SSO Core" };
    }
    if (chapterSlug === "v17") {
      return { status: "na", note: "Outside Auth Scope" };
    }
    return { status: "active" };
  }
  return { status: "active" };
}

function matchChapter(
  chapter: AsvsChapter,
  levelFilter: LevelFilter,
  query: string,
) {
  const q = query.trim().toLowerCase();
  let matchingCount = 0;
  let firstMatchId: string | null = null;

  const chapterTextMatch =
    q.length > 0 &&
    (chapter.code.toLowerCase().includes(q) ||
      chapter.title.toLowerCase().includes(q) ||
      chapter.controlObjective.toLowerCase().includes(q));

  for (const sec of chapter.sections) {
    const secMatch =
      q.length > 0 &&
      (sec.code.toLowerCase().includes(q) ||
        sec.title.toLowerCase().includes(q) ||
        sec.summary.toLowerCase().includes(q));

    for (const req of sec.requirements) {
      if (levelFilter !== "all" && req.level !== levelFilter) {
        continue;
      }
      if (!q) {
        matchingCount += 1;
        continue;
      }
      const reqMatch =
        chapterTextMatch ||
        secMatch ||
        req.id.toLowerCase().includes(q) ||
        req.ref.toLowerCase().includes(q) ||
        req.summary.toLowerCase().includes(q) ||
        req.howToVerify.toLowerCase().includes(q) ||
        (req.tags ?? []).some((t) => t.toLowerCase().includes(q));

      if (reqMatch) {
        matchingCount += 1;
        if (!firstMatchId) firstMatchId = req.ref;
      }
    }
  }

  const totalChapterControls = chapter.sections.reduce(
    (sum, sec) => sum + sec.requirements.length,
    0,
  );

  return {
    matchingCount,
    totalChapterControls,
    firstMatchId,
    visible: q ? matchingCount > 0 || chapterTextMatch : matchingCount > 0,
  };
}

export function AsvsHubExplorer() {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>("all");
  const [appPreset, setAppPreset] = useState<AppPreset>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const groupedChapters = useMemo(() => {
    return ASVS_CHAPTER_GROUPS.map((group) => {
      const chapters = ASVS_CHAPTERS.filter((ch) => ch.group === group.id)
        .map((ch) => ({
          chapter: ch,
          match: matchChapter(ch, levelFilter, searchQuery),
          preset: getPresetRelation(ch.slug, appPreset),
        }))
        .filter((item) => item.match.visible);

      return {
        group,
        chapters,
      };
    }).filter((entry) => entry.chapters.length > 0);
  }, [appPreset, levelFilter, searchQuery]);

  const totalVisibleControls = useMemo(
    () =>
      groupedChapters.reduce(
        (sum, grp) =>
          sum + grp.chapters.reduce((cSum, ch) => cSum + ch.match.matchingCount, 0),
        0,
      ),
    [groupedChapters],
  );

  return (
    <section aria-labelledby="asvs-explorer-heading" className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
            Interactive Standard Explorer
          </p>
          <h2
            id="asvs-explorer-heading"
            className="mt-1 font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            All 17 ASVS v5.0.0 Chapters (80 Sections)
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">
            Filter by verification level or app type, or search IDs like{" "}
            <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-xs text-cyan-300">
              v5.0.0-1.2.5
            </code>{" "}
            or topics like JWT, SSRF, and PKCE.
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-sans text-xs font-semibold text-slate-200">
          <ShieldCheck className="h-4 w-4 text-cyan-300" aria-hidden="true" />
          <span>{totalVisibleControls} matching controls</span>
        </span>
      </div>

      {/* Filter & Search Bar */}
      <div className="space-y-4 rounded-2xl border border-white/[0.08] bg-[#0b101b]/85 p-4 backdrop-blur-xl sm:p-5">
        <div className="grid gap-3 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <label htmlFor="asvs-search-input" className="sr-only">
              Search ASVS chapters, sections, requirement IDs, or keywords
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="asvs-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ID (v5.0.0-1.2.5), JWT, SSRF, PKCE, TURN..."
                className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#060911] pr-10 pl-10 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear ASVS search"
                  className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 lg:col-span-7 lg:justify-end">
            {LEVEL_OPTIONS.map((opt) => {
              const active = levelFilter === opt.value;
              return (
                <button
                  key={String(opt.value)}
                  type="button"
                  onClick={() => setLevelFilter(opt.value)}
                  aria-pressed={active}
                  className={`min-h-[40px] rounded-xl border px-3.5 py-2 font-sans text-xs font-semibold transition ${
                    active
                      ? "border-cyan-400/50 bg-cyan-500/20 text-cyan-200 shadow-sm shadow-cyan-500/15"
                      : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:bg-white/[0.07]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* App Type Preset Pills */}
        <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-3">
          <span className="mr-1 font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            App Scope Preset:
          </span>
          {APP_PRESETS.map((preset) => {
            const active = appPreset === preset.value;
            return (
              <button
                key={preset.value}
                type="button"
                onClick={() => setAppPreset(preset.value)}
                aria-pressed={active}
                className={`min-h-[40px] rounded-lg border px-3 py-1.5 font-sans text-xs font-medium transition ${
                  active
                    ? "border-indigo-400/50 bg-indigo-500/20 text-indigo-200"
                    : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-200"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grouped Chapter Grid */}
      {groupedChapters.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0b101b]/80 p-8 text-center">
          <p className="font-sans text-base font-semibold text-white">
            No ASVS controls matched &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="mt-1.5 text-sm text-slate-400">
            Clear your search query or reset the level filter to see all 17 chapters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setLevelFilter("all");
              setAppPreset("all");
            }}
            className="mt-4 inline-flex min-h-[40px] items-center rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 font-sans text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {groupedChapters.map(({ group, chapters }) => (
            <div key={group.id} className="space-y-4">
              <div className="border-b border-white/[0.08] pb-3">
                <h3 className="font-sans text-lg font-semibold text-white sm:text-xl">
                  {group.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">{group.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {chapters.map(({ chapter, match, preset }) => {
                  const isNa = preset.status === "na";
                  const isHighlighted = preset.status === "highlighted";
                  const levelQuery =
                    levelFilter === "all" ? "" : `?level=${levelFilter}`;

                  return (
                    <Link
                      key={chapter.slug}
                      href={`/owasp/asvs/${chapter.slug}${levelQuery}`}
                      className={`group flex flex-col justify-between rounded-2xl border p-5 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 ${
                        isNa
                          ? "border-white/[0.05] bg-[#090d16]/60 opacity-60 hover:opacity-90"
                          : isHighlighted
                            ? "border-cyan-400/35 bg-[#0b101b]/90 shadow-lg shadow-cyan-500/10 hover:border-cyan-400/60"
                            : "border-white/[0.08] bg-[#0b101b]/80 hover:border-cyan-400/40 hover:shadow-lg hover:shadow-cyan-500/10"
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center rounded-md border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 font-sans text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                            {chapter.code}
                          </span>
                          <div className="flex flex-wrap items-center gap-1.5">
                            {preset.note && (
                              <span
                                className={`rounded-md border px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wide ${
                                  isNa
                                    ? "border-slate-500/30 bg-slate-500/10 text-slate-300"
                                    : "border-indigo-400/35 bg-indigo-500/15 text-indigo-200"
                                }`}
                              >
                                {preset.note}
                              </span>
                            )}
                            <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-sans text-[11px] font-medium text-slate-300">
                              {chapter.sections.length} sec · {match.matchingCount}
                              {levelFilter !== "all" || searchQuery
                                ? `/${match.totalChapterControls}`
                                : ""}{" "}
                              req
                            </span>
                          </div>
                        </div>

                        <h4 className="font-sans text-lg font-semibold leading-snug text-white transition-colors group-hover:text-cyan-300">
                          {chapter.title}
                        </h4>

                        <p className="text-sm leading-relaxed text-slate-300">
                          {chapter.controlObjective}
                        </p>

                        {match.firstMatchId && (
                          <p className="font-sans text-xs text-cyan-300/90">
                            Match: <span className="font-mono">{match.firstMatchId}</span>
                          </p>
                        )}
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-3.5 font-sans text-sm font-semibold text-cyan-300">
                        <span>Open Chapter</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Appendix C Featured Banner Card */}
      <Link
        href="/owasp/asvs/crypto"
        className="group flex flex-col justify-between gap-4 rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-500/[0.08] via-[#0b101b]/95 to-cyan-500/[0.08] p-6 transition-all hover:border-amber-400/55 sm:flex-row sm:items-center"
      >
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-amber-300">
            <KeyRound className="h-4 w-4" aria-hidden="true" />
            <span>Normative Reference · Appendix C &amp; D</span>
          </div>
          <h3 className="font-sans text-xl font-bold text-white group-hover:text-amber-200">
            Appendix C Crypto Cheat Table: Approved vs. Legacy vs. Disallowed
          </h3>
          <p className="max-w-2xl text-sm text-slate-300">
            Verify AES-GCM, Argon2id memory settings, ChaCha20-Poly1305, Ed25519, PBKDF2
            iterations, FFDH/ECDH curves, and NIST FIPS-203/204/205 post-quantum notes.
          </p>
        </div>

        <span className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 px-5 py-2.5 font-sans text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition group-hover:brightness-110">
          <span>Open Crypto Table</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </Link>
    </section>
  );
}
