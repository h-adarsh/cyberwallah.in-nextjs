"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import type { CaseDiagram } from "@/data/cases";
import { InlineCodeText } from "@/components/InlineCodeText";

interface CaseAttackDiagramProps {
  diagram: CaseDiagram;
}

export function CaseAttackDiagram({ diagram }: CaseAttackDiagramProps) {
  const [mode, setMode] = useState<"attack" | "defense">("attack");
  const [stepIndex, setStepIndex] = useState(0);

  const totalSteps = diagram.attackSteps.length;
  const activeStep = diagram.attackSteps[stepIndex] ?? diagram.attackSteps[0];
  const blockedIndex = diagram.nodes.findIndex(
    (n) => n.id === diagram.defenseControl.blockedAtNodeId,
  );

  return (
    <section
      aria-label="Interactive Attack and Defense Diagram"
      className="ray-card ray-card-edge p-5 sm:p-6"
    >
      {/* Header + Mode Switch */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#22d3ee]">
            Interactive Kill-Chain Diagram
          </p>
          <h3 className="mt-1 text-base font-semibold text-white">
            {diagram.title}
          </h3>
        </div>

        <div
          role="group"
          aria-label="Diagram mode"
          className="inline-flex w-fit rounded-lg border border-white/10 bg-[#090a0c] p-1"
        >
          <button
            type="button"
            onClick={() => setMode("attack")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              mode === "attack"
                ? "bg-[#ff3d8b]/20 text-[#ff86b7] ring-1 ring-[#ff3d8b]/40"
                : "text-[#9c9c9d] hover:text-white"
            }`}
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            Attack Mode
          </button>
          <button
            type="button"
            onClick={() => setMode("defense")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              mode === "defense"
                ? "bg-[#59d499]/20 text-[#59d499] ring-1 ring-[#59d499]/40"
                : "text-[#9c9c9d] hover:text-white"
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Defense Mode
          </button>
        </div>
      </div>

      {/* Node Flow */}
      <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-4 sm:gap-2">
        {diagram.nodes.map((node, idx) => {
          const isAttackActive =
            mode === "attack" && activeStep?.activeNodeId === node.id;
          const activeIdx = diagram.nodes.findIndex(
            (n) => n.id === activeStep?.activeNodeId,
          );
          const isCompromised = mode === "attack" && idx <= activeIdx;
          const isDefenseShield =
            mode === "defense" &&
            node.id === diagram.defenseControl.blockedAtNodeId;
          const isBlockedDownstream =
            mode === "defense" && blockedIndex !== -1 && idx > blockedIndex;

          let cardClass =
            "border-white/10 bg-[#0b0c0e] text-[#c7c7c9]";
          if (isAttackActive) {
            cardClass =
              "border-[#ff3d8b]/70 bg-[#ff3d8b]/12 text-white shadow-[0_0_24px_rgba(255,61,139,0.16)]";
          } else if (isCompromised) {
            cardClass = "border-[#ff3d8b]/30 bg-[#ff3d8b]/5 text-[#f4f4f5]";
          } else if (isDefenseShield) {
            cardClass =
              "border-[#59d499]/70 bg-[#59d499]/12 text-white shadow-[0_0_24px_rgba(89,212,153,0.16)]";
          } else if (isBlockedDownstream) {
            cardClass =
              "border-white/5 bg-[#090a0c] text-[#6b6b70] opacity-65";
          }

          return (
            <div key={node.id} className="flex flex-col sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => {
                  const foundStep = diagram.attackSteps.findIndex(
                    (s) => s.activeNodeId === node.id,
                  );
                  if (foundStep !== -1) {
                    setMode("attack");
                    setStepIndex(foundStep);
                  }
                }}
                className={`relative flex-1 rounded-xl border p-3.5 text-left transition-all ${cardClass}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-[#9c9c9d]">
                    Step {idx + 1}
                  </span>
                  {isDefenseShield && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#59d499]/20 px-2 py-0.5 text-[10px] font-medium text-[#59d499]">
                      <ShieldCheck className="h-3 w-3" />
                      Blocked
                    </span>
                  )}
                  {isAttackActive && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#ff3d8b]/20 px-2 py-0.5 text-[10px] font-medium text-[#ff86b7]">
                      Active
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm font-medium leading-snug">
                  {node.label}
                </p>
                <p className="mt-0.5 text-xs text-[#9c9c9d]">{node.sublabel}</p>
              </button>

              {idx < diagram.nodes.length - 1 && (
                <div className="flex items-center justify-center py-1 sm:px-1 sm:py-0">
                  <ArrowDown className="h-4 w-4 text-[#52525b] sm:hidden" />
                  <ArrowRight className="hidden h-4 w-4 text-[#52525b] sm:block" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Explanation & Controls */}
      {mode === "attack" ? (
        <div className="mt-4 flex flex-col gap-3 rounded-xl border border-[#1b1c1e] bg-[#0b0c0e] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#ff86b7]">
              Attack Step {stepIndex + 1} of {totalSteps}
            </p>
            <p className="text-sm leading-relaxed text-[#e4e4e7]">
              {activeStep?.explanation ? (
                <InlineCodeText text={activeStep.explanation} />
              ) : null}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
              disabled={stepIndex === 0}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Prev
            </button>
            <button
              type="button"
              onClick={() =>
                setStepIndex((i) => Math.min(totalSteps - 1, i + 1))
              }
              disabled={stepIndex >= totalSteps - 1}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
            {stepIndex > 0 && (
              <button
                type="button"
                aria-label="Reset attack playback"
                onClick={() => setStepIndex(0)}
                className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-[#9c9c9d] hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-4 rounded-xl border border-[#59d499]/30 bg-[#59d499]/8 p-4">
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#59d499]">
            <ShieldCheck className="h-4 w-4" />
            {diagram.defenseControl.controlName}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#e4e4e7]">
            <InlineCodeText text={diagram.defenseControl.explanation} />
          </p>
        </div>
      )}
    </section>
  );
}
