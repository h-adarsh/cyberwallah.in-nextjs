"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Code2,
  Compass,
  GraduationCap,
  HelpCircle,
  Info,
  Network,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { UncoveredKnowledgeCheck } from "@/components/UncoveredKnowledgeCheck";
import {
  ROADMAP_TRACKS,
  VALID_ROADMAP_TRACK_IDS,
  countTrackResources,
  getRoadmapTrackById,
  type RoadmapResourceSection,
  type RoadmapTrack,
  type RoadmapTrackId,
} from "@/data/roadmaps";
import { CALLOUT_TONES, SURFACES } from "@/lib/ui-tokens";

const PROGRESS_STORAGE_KEY = "cw-roadmap-progress-v1";
const PROGRESS_EVENT = "cw-roadmap-progress-change";
const HASH_EVENT = "cw-roadmap-hash-change";
const EMPTY_PROGRESS_RAW = "[]";

function subscribeProgress(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(PROGRESS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PROGRESS_EVENT, callback);
  };
}

function getProgressSnapshot(): string {
  try {
    return window.localStorage.getItem(PROGRESS_STORAGE_KEY) ?? EMPTY_PROGRESS_RAW;
  } catch {
    return EMPTY_PROGRESS_RAW;
  }
}

function getProgressServerSnapshot(): string {
  return EMPTY_PROGRESS_RAW;
}

function subscribeHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  window.addEventListener(HASH_EVENT, callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener(HASH_EVENT, callback);
  };
}

function getHashTrackSnapshot(): RoadmapTrackId {
  try {
    const raw = window.location.hash.replace(/^#/, "").toLowerCase();
    if (VALID_ROADMAP_TRACK_IDS.includes(raw as RoadmapTrackId)) {
      return raw as RoadmapTrackId;
    }
  } catch {
    // Ignore window errors
  }
  return "beginner";
}

function getHashTrackServerSnapshot(): RoadmapTrackId {
  return "beginner";
}

function TrackIcon({
  iconKey,
  className,
}: {
  iconKey: RoadmapTrack["iconKey"];
  className?: string;
}) {
  switch (iconKey) {
    case "code":
      return <Code2 className={className} aria-hidden="true" />;
    case "network":
      return <Network className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    default:
      return <GraduationCap className={className} aria-hidden="true" />;
  }
}

const SECTION_BADGE_CLASS: Record<RoadmapResourceSection, string> = {
  Basics: "border-indigo-400/30 bg-indigo-500/12 text-indigo-200",
  Lessons: "border-cyan-400/30 bg-cyan-500/12 text-cyan-200",
  Uncovered: "border-sky-400/30 bg-sky-500/12 text-sky-200",
  OWASP: "border-amber-400/30 bg-amber-500/12 text-amber-200",
  Standards: "border-emerald-400/30 bg-emerald-500/12 text-emerald-200",
  Cases: "border-rose-400/30 bg-rose-500/12 text-rose-200",
  Diagrams: "border-violet-400/30 bg-violet-500/12 text-violet-200",
  Dictionary: "border-white/15 bg-white/[0.06] text-slate-200",
};

export function RoadmapsExplorer() {
  const activeTrackId = useSyncExternalStore(
    subscribeHash,
    getHashTrackSnapshot,
    getHashTrackServerSnapshot,
  );
  const progressRaw = useSyncExternalStore(
    subscribeProgress,
    getProgressSnapshot,
    getProgressServerSnapshot,
  );

  let completedList: string[] = [];
  try {
    const parsed = JSON.parse(progressRaw) as string[];
    if (Array.isArray(parsed)) completedList = parsed;
  } catch {
    completedList = [];
  }
  const completedSet = new Set(completedList);

  const activeTrack = getRoadmapTrackById(activeTrackId);

  // Track-scoped phase expansion (Phase 1 expanded by default) and quiz drawer toggles
  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>({});
  const [quizOpenMap, setQuizOpenMap] = useState<Record<string, boolean>>({});
  const [confirmReset, setConfirmReset] = useState(false);

  const isPhaseExpanded = (phaseId: string, phaseNumber: number) =>
    expandedMap[phaseId] ?? phaseNumber === 1;

  const togglePhase = (phaseId: string, phaseNumber: number) => {
    const current = isPhaseExpanded(phaseId, phaseNumber);
    setExpandedMap((prev) => ({ ...prev, [phaseId]: !current }));
  };

  const allExpanded = activeTrack.phases.every((p) =>
    isPhaseExpanded(p.id, p.phaseNumber),
  );

  const toggleAllPhases = () => {
    const nextState = !allExpanded;
    setExpandedMap((prev) => {
      const copy = { ...prev };
      for (const p of activeTrack.phases) {
        copy[p.id] = nextState;
      }
      return copy;
    });
  };

  const selectTrack = (trackId: RoadmapTrackId) => {
    try {
      window.history.replaceState(null, "", `#${trackId}`);
      window.dispatchEvent(new Event(HASH_EVENT));
    } catch {
      // Ignore history restrictions
    }
  };

  const toggleResourceDone = (resourceId: string) => {
    try {
      const next = new Set<string>(completedList);
      if (next.has(resourceId)) next.delete(resourceId);
      else next.add(resourceId);
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify([...next]));
      window.dispatchEvent(new Event(PROGRESS_EVENT));
      setConfirmReset(false);
    } catch {
      // Ignore storage errors
    }
  };

  const resetAllProgress = () => {
    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, EMPTY_PROGRESS_RAW);
      window.dispatchEvent(new Event(PROGRESS_EVENT));
      setConfirmReset(false);
    } catch {
      // Ignore storage errors
    }
  };

  // Compute progress for the active track
  const trackTotal = countTrackResources(activeTrack);
  const trackDone = activeTrack.phases.reduce(
    (sum, p) => sum + p.resources.filter((r) => completedSet.has(r.id)).length,
    0,
  );
  const trackPercent =
    trackTotal > 0 ? Math.round((trackDone / trackTotal) * 100) : 0;

  // Find next unchecked step in active track for the Returning-Learner Resume Bar
  let nextStep: { phaseNumber: number; title: string; href: string } | null = null;
  for (const phase of activeTrack.phases) {
    const unchecked = phase.resources.find((r) => !completedSet.has(r.id));
    if (unchecked) {
      nextStep = {
        phaseNumber: phase.phaseNumber,
        title: unchecked.title,
        href: unchecked.href,
      };
      break;
    }
  }

  return (
    <div className="space-y-8">
      {/* Returning-Learner Resume Bar (shown only when progress exists) */}
      {completedSet.size > 0 && (
        <section
          aria-label="Your learning progress"
          className={`${CALLOUT_TONES.cyan} flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5`}
        >
          <div className="min-w-0 space-y-1">
            <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
              Welcome Back · {activeTrack.shortLabel}
            </p>
            <p className="font-sans text-sm text-slate-100">
              <strong className="font-semibold text-white">
                {trackDone} / {trackTotal}
              </strong>{" "}
              steps completed on this track ({completedSet.size} total across all
              roadmaps).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {nextStep && (
              <Link
                href={nextStep.href}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-cyan-400 px-3.5 py-2 font-sans text-xs font-semibold text-slate-950 transition hover:brightness-110"
              >
                <span className="max-w-[230px] truncate">
                  Continue: Phase {nextStep.phaseNumber} · {nextStep.title}
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            )}

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 font-sans text-xs font-medium text-slate-200 transition hover:border-white/30 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset progress</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={resetAllProgress}
                  className="inline-flex min-h-[40px] items-center rounded-xl border border-rose-400/50 bg-rose-500/20 px-3 py-2 font-sans text-xs font-semibold text-rose-100 transition hover:bg-rose-500/30"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="inline-flex min-h-[40px] items-center rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2 font-sans text-xs font-medium text-slate-200 transition hover:text-white"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 4 Icon + Text Selector Cards (2A) */}
      <section aria-labelledby="track-selector-heading" className="space-y-3">
        <h2
          id="track-selector-heading"
          className="font-sans text-sm font-semibold uppercase tracking-wider text-slate-300"
        >
          1 · Choose Your Starting Track
        </h2>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {ROADMAP_TRACKS.map((track) => {
            const isSelected = track.id === activeTrack.id;
            const total = countTrackResources(track);
            const done = track.phases.reduce(
              (sum, p) =>
                sum + p.resources.filter((r) => completedSet.has(r.id)).length,
              0,
            );

            return (
              <button
                key={track.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => selectTrack(track.id)}
                className={`group flex min-w-0 flex-col justify-between rounded-2xl border p-4 text-left transition ${
                  isSelected
                    ? "border-cyan-400/60 bg-cyan-500/[0.08] ring-1 ring-cyan-400/30"
                    : "border-white/10 bg-[#0b101b]/90 hover:border-white/25"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        isSelected
                          ? "border-cyan-400/40 bg-cyan-500/15 text-cyan-300"
                          : "border-white/10 bg-white/[0.04] text-slate-300 group-hover:text-white"
                      }`}
                    >
                      <TrackIcon iconKey={track.iconKey} className="h-5 w-5" />
                    </span>

                    {isSelected ? (
                      <span className="rounded-full border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-0.5 font-sans text-[11px] font-semibold text-cyan-200">
                        Active
                      </span>
                    ) : done > 0 ? (
                      <span className="rounded-full border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-0.5 font-sans text-[11px] font-semibold text-emerald-200">
                        {done}/{total}
                      </span>
                    ) : null}
                  </div>

                  <div>
                    <h3 className="font-sans text-base font-semibold text-white">
                      {track.shortLabel}
                    </h3>
                    <p className="mt-1 line-clamp-2 font-sans text-xs leading-relaxed text-slate-300">
                      {track.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-1.5 border-t border-white/[0.08] pt-3 font-sans text-[11px] font-medium text-slate-400">
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{track.paceLabel}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Track Blueprint */}
      <section
        aria-labelledby="active-blueprint-heading"
        className={`${SURFACES.primaryCard} space-y-5 p-5 sm:p-6`}
      >
        <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-cyan-400/35 bg-cyan-500/12 px-2.5 py-0.5 font-sans text-[11px] font-semibold text-cyan-200">
                Active Blueprint
              </span>
              <span className="font-sans text-xs text-slate-400">
                {activeTrack.paceLabel}
              </span>
            </div>

            <h2
              id="active-blueprint-heading"
              className="font-sans text-2xl font-bold tracking-tight text-white"
            >
              {activeTrack.title}
            </h2>

            <p className="max-w-3xl font-sans text-sm leading-relaxed text-slate-300">
              {activeTrack.subtitle}
            </p>

            <p className="font-sans text-xs text-slate-400">
              <strong className="font-semibold text-slate-200">
                Who should skip:
              </strong>{" "}
              {activeTrack.skipIf}
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-end">
            <div className="w-full min-w-[200px] space-y-1.5 sm:w-56">
              <div className="flex items-center justify-between font-sans text-xs">
                <span className="text-slate-300">Track progress</span>
                <span className="font-semibold text-cyan-200">
                  {trackDone} / {trackTotal} steps ({trackPercent}%)
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 transition-all"
                  style={{ width: `${trackPercent}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={toggleAllPhases}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 font-sans text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
            >
              {allExpanded ? (
                <>
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  <span>Collapse All</span>
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  <span>Expand All</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 4 Collapsible Phase Cards */}
        <div className="space-y-3.5">
          {activeTrack.phases.map((phase) => {
            const expanded = isPhaseExpanded(phase.id, phase.phaseNumber);
            const phaseTotal = phase.resources.length;
            const phaseDone = phase.resources.filter((r) =>
              completedSet.has(r.id),
            ).length;
            const phaseCompleted = phaseDone === phaseTotal && phaseTotal > 0;
            const quizOpen = quizOpenMap[phase.id] ?? false;

            return (
              <div
                key={phase.id}
                className={`rounded-2xl border transition ${
                  phaseCompleted
                    ? "border-emerald-500/35 bg-emerald-500/[0.04]"
                    : "border-white/10 bg-[#060911]/70"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => togglePhase(phase.id, phase.phaseNumber)}
                  className="flex min-h-[64px] w-full items-center justify-between gap-4 p-4 text-left sm:p-5"
                >
                  <div className="flex min-w-0 items-start gap-3.5">
                    <span
                      className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-sans text-xs font-bold ${
                        phaseCompleted
                          ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-200"
                          : "border-cyan-400/35 bg-cyan-500/12 text-cyan-200"
                      }`}
                    >
                      {phaseCompleted ? (
                        <Check className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        `0${phase.phaseNumber}`
                      )}
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-sans text-base font-semibold text-white sm:text-lg">
                          Phase {phase.phaseNumber}: {phase.title}
                        </h3>
                        {phaseCompleted && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 font-sans text-[11px] font-semibold text-emerald-200">
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            Completed
                          </span>
                        )}
                      </div>
                      <p className="mt-1 font-sans text-xs text-slate-400 sm:text-sm">
                        {phase.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <div className="hidden text-right sm:block">
                      <p className="font-sans text-xs font-semibold text-slate-200">
                        {phaseDone} / {phaseTotal} done
                      </p>
                      <p className="font-sans text-[11px] text-slate-400">
                        {phase.estimatedReadLabel}
                      </p>
                    </div>
                    {expanded ? (
                      <ChevronUp
                        className="h-5 w-5 text-slate-300"
                        aria-hidden="true"
                      />
                    ) : (
                      <ChevronDown
                        className="h-5 w-5 text-slate-300"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </button>

                {expanded && (
                  <div className="space-y-5 border-t border-white/[0.08] p-4 sm:p-5">
                    {/* Mobile summary row */}
                    <div className="flex items-center justify-between font-sans text-xs text-slate-300 sm:hidden">
                      <span>{phase.estimatedReadLabel}</span>
                      <span className="font-semibold text-cyan-200">
                        {phaseDone} / {phaseTotal} done
                      </span>
                    </div>

                    {/* 4 Key Competencies */}
                    <div className="space-y-2">
                      <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Key Takeaways
                      </p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {phase.competencies.map((item) => (
                          <div
                            key={item}
                            className="flex min-w-0 items-start gap-2 rounded-xl border border-white/[0.07] bg-white/[0.02] px-3 py-2.5 font-sans text-xs leading-relaxed text-slate-200"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300"
                              aria-hidden="true"
                            />
                            <span className="min-w-0">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Ordered Reading Playlist */}
                    <div className="space-y-2">
                      <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Guided Reading Playlist
                      </p>
                      <div className="space-y-2">
                        {phase.resources.map((res) => {
                          const isDone = completedSet.has(res.id);
                          return (
                            <div
                              key={res.id}
                              className={`flex min-w-0 items-center justify-between gap-3 rounded-xl border p-2.5 transition sm:px-3.5 ${
                                isDone
                                  ? "border-emerald-500/30 bg-emerald-500/[0.06]"
                                  : "border-white/[0.08] bg-white/[0.02] hover:border-white/20"
                              }`}
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <button
                                  type="button"
                                  aria-pressed={isDone}
                                  aria-label={`Mark "${res.title}" as ${
                                    isDone ? "incomplete" : "complete"
                                  }`}
                                  onClick={() => toggleResourceDone(res.id)}
                                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition ${
                                    isDone
                                      ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-200"
                                      : "border-white/15 bg-white/[0.04] text-slate-400 hover:border-cyan-400/50 hover:text-white"
                                  }`}
                                >
                                  <Check className="h-4 w-4" aria-hidden="true" />
                                </button>

                                <div className="min-w-0">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span
                                      className={`rounded-full border px-2 py-0.5 font-sans text-[10px] font-semibold ${
                                        SECTION_BADGE_CLASS[res.section]
                                      }`}
                                    >
                                      {res.section}
                                    </span>
                                    <span className="font-sans text-[11px] text-slate-400">
                                      {res.readTimeLabel}
                                    </span>
                                  </div>
                                  <Link
                                    href={res.href}
                                    className="mt-1 block font-sans text-sm font-medium text-white transition hover:text-cyan-300"
                                  >
                                    {res.title}
                                  </Link>
                                </div>
                              </div>

                              <Link
                                href={res.href}
                                aria-label={`Open ${res.title}`}
                                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-200"
                              >
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                              </Link>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Optional Coming-in-Labs Practice Note */}
                    {phase.practiceNote && (
                      <div
                        className={`${CALLOUT_TONES.amber} flex items-start gap-2.5 p-3.5 font-sans text-xs leading-relaxed text-amber-100`}
                      >
                        <Info
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                          aria-hidden="true"
                        />
                        <span>
                          <strong className="font-semibold text-amber-200">
                            Hands-On Practice Note:
                          </strong>{" "}
                          {phase.practiceNote}
                        </span>
                      </div>
                    )}

                    {/* Expandable Checkpoint Quiz Drawer */}
                    <div className="pt-1">
                      <button
                        type="button"
                        aria-expanded={quizOpen}
                        onClick={() =>
                          setQuizOpenMap((prev) => ({
                            ...prev,
                            [phase.id]: !quizOpen,
                          }))
                        }
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-2 font-sans text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
                      >
                        <HelpCircle className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {quizOpen
                            ? "Hide Checkpoint Quiz"
                            : `Checkpoint Quiz (${phase.quiz.length} Questions)`}
                        </span>
                        {quizOpen ? (
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>

                      {quizOpen && (
                        <div className="mt-3">
                          <UncoveredKnowledgeCheck questions={phase.quiz} />
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 1A: GRC, Compliance & Privacy Strip */}
      <section
        aria-labelledby="grc-strip-heading"
        className={`${SURFACES.primaryCard} flex flex-col gap-4 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between`}
      >
        <div className="min-w-0 max-w-3xl space-y-1.5">
          <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-indigo-300">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>GRC, Audits &amp; Data Privacy</span>
          </div>
          <h2
            id="grc-strip-heading"
            className="font-sans text-lg font-bold text-white sm:text-xl"
          >
            Looking for GRC, Audits &amp; Data Privacy Compliance?
          </h2>
          <p className="font-sans text-sm leading-relaxed text-slate-300">
            Explore progressive profiles and readiness checklists for{" "}
            <strong className="font-medium text-white">
              ISO 27001, SOC 2, GDPR, India&apos;s DPDP Act, NIST CSF 2.0, CIS
              Controls, PCI DSS, and HIPAA
            </strong>
            .
          </p>
        </div>

        <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row sm:items-center">
          <Link
            href="/standards"
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/12 px-4 py-2 font-sans text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Explore 10 Standards</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/basics/dpdpa"
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2 font-sans text-xs font-medium text-slate-200 transition hover:border-indigo-400/50 hover:text-white"
          >
            <span>DPDP Act Visual Track (6 Modules)</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
