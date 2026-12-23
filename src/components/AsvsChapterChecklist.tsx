"use client";

import {
  Check,
  CheckSquare,
  ChevronDown,
  Copy,
  FileText,
  RotateCcw,
  Square,
} from "lucide-react";
import { useMemo, useState, useSyncExternalStore } from "react";
import type { AsvsChapter, AsvsLevel } from "@/data/asvs";

const STORAGE_KEY = "cw-asvs-v5-progress";
const LOCAL_CHANGE_EVENT = "cw-asvs-progress-change";

type LevelFilter = "all" | AsvsLevel;

const LEVEL_STYLES: Record<
  AsvsLevel,
  { badge: string; label: string }
> = {
  1: {
    badge: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
    label: "L1 Starter",
  },
  2: {
    badge: "border-cyan-400/35 bg-cyan-500/15 text-cyan-300",
    label: "L2 Standard",
  },
  3: {
    badge: "border-violet-400/35 bg-violet-500/15 text-violet-300",
    label: "L3 High Assurance",
  },
};

const EMPTY_RAW = "[]";

function subscribeProgress(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LOCAL_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LOCAL_CHANGE_EVENT, callback);
  };
}

function getProgressSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_RAW;
  } catch {
    return EMPTY_RAW;
  }
}

function getServerProgressSnapshot(): string {
  return EMPTY_RAW;
}

function writeSavedIds(ids: Set<string>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
    window.dispatchEvent(new Event(LOCAL_CHANGE_EVENT));
  } catch {
    // Ignore storage quota / private mode failures cleanly
  }
}

function subscribeHydrated() {
  return () => {};
}

function getUrlLevelSnapshot(): LevelFilter {
  try {
    const paramLevel = new URLSearchParams(window.location.search).get("level");
    if (paramLevel === "1" || paramLevel === "2" || paramLevel === "3") {
      return Number(paramLevel) as AsvsLevel;
    }
    return "all";
  } catch {
    return "all";
  }
}

export function AsvsChapterChecklist({ chapter }: { chapter: AsvsChapter }) {
  const mounted = useSyncExternalStore(
    subscribeHydrated,
    () => true,
    () => false,
  );
  const rawProgress = useSyncExternalStore(
    subscribeProgress,
    getProgressSnapshot,
    getServerProgressSnapshot,
  );
  const urlLevel = useSyncExternalStore(
    subscribeHydrated,
    getUrlLevelSnapshot,
    (): LevelFilter => "all",
  );

  const [selectedLevel, setSelectedLevel] = useState<LevelFilter | null>(null);
  const [copiedRef, setCopiedRef] = useState<string | null>(null);

  const levelFilter = selectedLevel ?? urlLevel;

  const checkedIds = useMemo(() => {
    try {
      const parsed = JSON.parse(rawProgress);
      if (Array.isArray(parsed)) {
        return new Set(parsed.filter((item): item is string => typeof item === "string"));
      }
      return new Set<string>();
    } catch {
      return new Set<string>();
    }
  }, [rawProgress]);

  const allChapterIds = useMemo(
    () =>
      chapter.sections.flatMap((sec) =>
        sec.requirements.map((req) => req.ref),
      ),
    [chapter.sections],
  );

  const completedCount = useMemo(() => {
    if (!mounted) return 0;
    return allChapterIds.filter((ref) => checkedIds.has(ref)).length;
  }, [allChapterIds, checkedIds, mounted]);

  const progressPct =
    allChapterIds.length > 0
      ? Math.round((completedCount / allChapterIds.length) * 100)
      : 0;

  const toggleRequirement = (ref: string) => {
    const next = new Set(checkedIds);
    if (next.has(ref)) next.delete(ref);
    else next.add(ref);
    writeSavedIds(next);
  };

  const resetChapterProgress = () => {
    const next = new Set(checkedIds);
    for (const ref of allChapterIds) {
      next.delete(ref);
    }
    writeSavedIds(next);
  };

  const copyId = async (ref: string) => {
    try {
      await navigator.clipboard?.writeText(ref);
      setCopiedRef(ref);
      window.setTimeout(() => {
        setCopiedRef((curr) => (curr === ref ? null : curr));
      }, 1500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const filteredSections = useMemo(() => {
    return chapter.sections
      .map((section) => ({
        ...section,
        requirements: section.requirements.filter(
          (req) => levelFilter === "all" || req.level === levelFilter,
        ),
      }))
      .filter((section) => section.requirements.length > 0);
  }, [chapter.sections, levelFilter]);

  const levelCounts = useMemo(() => {
    const counts = { all: 0, 1: 0, 2: 0, 3: 0 };
    for (const sec of chapter.sections) {
      for (const req of sec.requirements) {
        counts.all += 1;
        counts[req.level] += 1;
      }
    }
    return counts;
  }, [chapter.sections]);

  return (
    <div className="space-y-8">
      {/* Progress & Filter Toolbar */}
      <section
        aria-label="Chapter verification controls and progress"
        className="space-y-4 rounded-2xl border border-white/[0.08] bg-[#0b101b]/85 p-5 backdrop-blur-xl"
      >
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
              {chapter.code} Verification Checklist Progress
            </p>
            <p className="mt-1 font-sans text-sm text-slate-300">
              {mounted ? (
                <>
                  <strong className="text-white">{completedCount}</strong> of{" "}
                  <strong className="text-white">{allChapterIds.length}</strong> controls
                  verified ({progressPct}%) — saved locally in your browser
                </>
              ) : (
                `${allChapterIds.length} verification controls in ${chapter.code}`
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={resetChapterProgress}
            disabled={!mounted || completedCount === 0}
            className="inline-flex min-h-[40px] w-fit items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 font-sans text-xs font-semibold text-slate-200 transition hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Progress</span>
          </button>
        </div>

        <div
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${chapter.code} checklist progress`}
          className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="flex flex-wrap gap-2 border-t border-white/[0.07] pt-3.5">
          {(
            [
              { key: "all", label: `All (${levelCounts.all})` },
              { key: 1, label: `L1 (${levelCounts[1]})` },
              { key: 2, label: `L2 (${levelCounts[2]})` },
              { key: 3, label: `L3 (${levelCounts[3]})` },
            ] as const
          ).map((item) => {
            const active = levelFilter === item.key;
            return (
              <button
                key={String(item.key)}
                type="button"
                onClick={() => setSelectedLevel(item.key)}
                aria-pressed={active}
                className={`min-h-[40px] rounded-xl border px-3.5 py-2 font-sans text-xs font-semibold transition ${
                  active
                    ? "border-cyan-400/50 bg-cyan-500/20 text-cyan-200"
                    : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:bg-white/[0.07]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Sections & Requirements */}
      {filteredSections.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0b101b]/80 p-8 text-center">
          <p className="font-sans text-base font-semibold text-white">
            No Level {levelFilter} requirements exist in {chapter.code}.
          </p>
          <button
            type="button"
            onClick={() => setSelectedLevel("all")}
            className="mt-4 inline-flex min-h-[40px] items-center rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 font-sans text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25"
          >
            Show All Levels
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredSections.map((section) => (
            <section
              key={section.code}
              id={section.code.toLowerCase()}
              aria-labelledby={`sec-${section.code}`}
              className="space-y-4"
            >
              <div className="border-b border-white/[0.08] pb-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-md border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 font-sans text-xs font-bold text-cyan-300">
                    {section.code}
                  </span>
                  <h2
                    id={`sec-${section.code}`}
                    className="font-sans text-lg font-semibold text-white sm:text-xl"
                  >
                    {section.title}
                  </h2>
                </div>
                <p className="mt-1.5 text-sm text-slate-400">{section.summary}</p>
              </div>

              <div className="space-y-3">
                {section.requirements.map((req) => {
                  const checked = mounted && checkedIds.has(req.ref);
                  const levelStyle = LEVEL_STYLES[req.level];
                  const isCopied = copiedRef === req.ref;

                  return (
                    <article
                      key={req.ref}
                      id={req.ref}
                      className={`scroll-mt-24 rounded-2xl border p-4 backdrop-blur-xl transition-colors sm:p-5 ${
                        checked
                          ? "border-emerald-400/35 bg-emerald-500/[0.05]"
                          : "border-white/[0.08] bg-[#0b101b]/80 hover:border-cyan-500/30"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => toggleRequirement(req.ref)}
                          aria-pressed={checked}
                          aria-label={`Mark ${req.ref} as ${checked ? "incomplete" : "verified"}`}
                          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition ${
                            checked
                              ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-300"
                              : "border-white/15 bg-white/[0.03] text-slate-400 hover:border-cyan-400/40 hover:text-cyan-300"
                          }`}
                        >
                          {checked ? (
                            <CheckSquare className="h-5 w-5" aria-hidden="true" />
                          ) : (
                            <Square className="h-5 w-5" aria-hidden="true" />
                          )}
                        </button>

                        <div className="min-w-0 flex-1 space-y-2.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => copyId(req.ref)}
                              title={`Copy ${req.ref}`}
                              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#060911] px-2.5 py-1 font-mono text-xs font-semibold text-cyan-200 transition hover:border-cyan-400/45 hover:text-white"
                            >
                              <span>{req.ref}</span>
                              {isCopied ? (
                                <Check
                                  className="h-3.5 w-3.5 text-emerald-300"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Copy
                                  className="h-3.5 w-3.5 text-slate-400"
                                  aria-hidden="true"
                                />
                              )}
                            </button>

                            <span
                              className={`inline-flex items-center rounded-md border px-2 py-0.5 font-sans text-[11px] font-semibold ${levelStyle.badge}`}
                            >
                              {levelStyle.label}
                            </span>

                            {req.isDocumentation && (
                              <span className="inline-flex items-center gap-1 rounded-md border border-amber-400/35 bg-amber-500/15 px-2 py-0.5 font-sans text-[11px] font-semibold text-amber-300">
                                <FileText className="h-3 w-3" aria-hidden="true" />
                                Doc Decision
                              </span>
                            )}
                          </div>

                          <p
                            className={`text-sm leading-[1.7] sm:text-[15px] ${
                              checked ? "text-slate-300" : "text-slate-100"
                            }`}
                          >
                            {req.summary}
                          </p>

                          <details className="group rounded-xl border border-white/[0.07] bg-[#060911]/80 px-3.5 py-2">
                            <summary className="flex min-h-[40px] cursor-pointer list-none items-center justify-between gap-2 font-sans text-xs font-semibold text-slate-300 hover:text-cyan-300">
                              <span>How to Verify</span>
                              <ChevronDown
                                className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180"
                                aria-hidden="true"
                              />
                            </summary>
                            <p className="mt-2 border-t border-white/[0.06] pt-2 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                              {req.howToVerify}
                            </p>
                          </details>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
