"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Info,
  Pause,
  Play,
  ShieldCheck,
  Zap,
} from "lucide-react";
import type { FlowStep } from "@/data/security-uncovered";
import { CALLOUT_TONES, SURFACES } from "@/lib/ui-tokens";

interface InteractiveFlowPlayerProps {
  steps: FlowStep[];
  disclaimer: string;
}

export function InteractiveFlowPlayer({
  steps,
  disclaimer,
}: InteractiveFlowPlayerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const total = steps.length;
  const activeStep = steps[activeIndex] ?? steps[0];

  useEffect(() => {
    if (!isPlaying || total <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1 >= total ? 0 : prev + 1));
    }, 3200);

    return () => window.clearInterval(id);
  }, [isPlaying, total]);

  const handleTogglePlay = () => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsPlaying(false);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const goPrev = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => Math.max(0, prev - 1));
  };

  const goNext = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => Math.min(total - 1, prev + 1));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  if (!activeStep) return null;

  const desktopGridClass =
    total <= 6 ? "lg:grid-cols-6" : "lg:grid-cols-3";

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Interactive security flow player. Use left and right arrow keys to step through."
      className={`${SURFACES.primaryCard} space-y-5 p-5 outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:p-6`}
    >
      {/* Controls & Step Progress */}
      <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Step {activeStep.stepNumber} of {total}
          </span>
          <span className="text-slate-500" aria-hidden="true">
            ·
          </span>
          <span className="font-sans text-xs font-medium text-slate-300">
            {activeStep.actor}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-pressed={isPlaying}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-cyan-500/35 bg-cyan-500/12 px-3 py-1.5 font-sans text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Play</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={goPrev}
            disabled={activeIndex === 0}
            aria-label="Previous step"
            className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 font-sans text-xs font-medium text-slate-200 transition hover:border-white/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Prev</span>
          </button>

          <button
            type="button"
            onClick={goNext}
            disabled={activeIndex === total - 1}
            aria-label="Next step"
            className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 font-sans text-xs font-medium text-slate-200 transition hover:border-white/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Desktop (lg+): Full-width Grid Displaying All Steps Without Scrollbar */}
      <div className={`hidden gap-2.5 lg:grid ${desktopGridClass}`}>
        {steps.map((step, idx) => {
          const isActive = idx === activeIndex;
          const isVisited = idx < activeIndex;
          const actorLabel = step.shortActor ?? step.actor;

          return (
            <button
              key={step.id}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveIndex(idx);
              }}
              aria-current={isActive ? "step" : undefined}
              className={`flex min-h-[96px] min-w-0 flex-col justify-between rounded-xl border p-3 text-left transition ${
                isActive
                  ? "border-cyan-400/70 bg-cyan-500/15 shadow-lg shadow-cyan-500/10"
                  : isVisited
                    ? "border-emerald-400/35 bg-emerald-500/[0.07] hover:border-emerald-400/55"
                    : "border-white/10 bg-white/[0.025] hover:border-white/25"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span
                  className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold ${
                    isActive
                      ? "bg-cyan-400 text-slate-950"
                      : isVisited
                        ? "bg-emerald-400/20 text-emerald-300"
                        : "bg-white/10 text-slate-300"
                  }`}
                >
                  {step.stepNumber}
                </span>
                <span className="font-sans text-[10px] font-semibold uppercase tracking-wide text-slate-300">
                  {actorLabel}
                </span>
              </div>
              <p className="mt-2 font-sans text-xs font-semibold leading-snug text-white">
                {step.title}
              </p>
            </button>
          );
        })}
      </div>

      {/* Mobile & Tablet (<lg): Vertical Stepped Timeline */}
      <div className="space-y-2 lg:hidden">
        {steps.map((step, idx) => {
          const isActive = idx === activeIndex;
          const isVisited = idx < activeIndex;
          const actorLabel = step.shortActor ?? step.actor;

          return (
            <button
              key={step.id}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveIndex(idx);
              }}
              aria-current={isActive ? "step" : undefined}
              className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                isActive
                  ? "border-cyan-400/70 bg-cyan-500/15"
                  : isVisited
                    ? "border-emerald-400/35 bg-emerald-500/[0.06]"
                    : "border-white/10 bg-white/[0.025]"
              }`}
            >
              <span
                className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${
                  isActive
                    ? "bg-cyan-400 text-slate-950"
                    : isVisited
                      ? "bg-emerald-400/20 text-emerald-300"
                      : "bg-white/10 text-slate-300"
                }`}
              >
                {step.stepNumber}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-sans text-[11px] font-medium text-slate-400">
                  {actorLabel}
                </p>
                <p className="font-sans text-xs font-semibold text-white">
                  {step.title}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Step Inspector Panel */}
      <div className="space-y-4 rounded-xl border border-white/10 bg-[#070b14] p-4 sm:p-5">
        <div>
          <h3 className="font-sans text-lg font-bold text-white">
            {activeStep.stepNumber}. {activeStep.title}
          </h3>
          <p className="mt-1 font-sans text-sm text-slate-300">
            {activeStep.shortSummary}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className={`${SURFACES.nestedCard} min-w-0 p-3.5`}>
            <p className="flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>What Happens</span>
            </p>
            <p className="mt-1.5 font-sans text-xs leading-relaxed text-slate-200 sm:text-sm">
              {activeStep.whatHappens}
            </p>
          </div>

          <div className={`${CALLOUT_TONES.cyan} min-w-0 p-3.5`}>
            <p className="flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Security Control</span>
            </p>
            <p className="mt-1.5 font-sans text-xs leading-relaxed text-slate-100 sm:text-sm">
              {activeStep.securityMechanism}
            </p>
          </div>

          <div className={`${CALLOUT_TONES.amber} min-w-0 p-3.5`}>
            <p className="flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-amber-300">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>What Can Go Wrong</span>
            </p>
            <p className="mt-1.5 font-sans text-xs leading-relaxed text-amber-100 sm:text-sm">
              {activeStep.riskAtThisStep}
            </p>
          </div>

          <div className={`${CALLOUT_TONES.emerald} min-w-0 p-3.5`}>
            <p className="flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>How It&apos;s Defended</span>
            </p>
            <p className="mt-1.5 font-sans text-xs leading-relaxed text-emerald-100 sm:text-sm">
              {activeStep.defenseAtThisStep}
            </p>
          </div>
        </div>

        {activeStep.technicalNote && (
          <div className="overflow-x-auto rounded-lg border border-white/10 bg-black/40 px-3 py-2">
            <p className="font-mono text-xs text-cyan-200">
              {activeStep.technicalNote}
            </p>
          </div>
        )}
      </div>

      {/* Subtle Conceptual Disclaimer */}
      <p className="flex items-start gap-2 font-sans text-xs text-slate-400">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
        <span>{disclaimer}</span>
      </p>
    </div>
  );
}
