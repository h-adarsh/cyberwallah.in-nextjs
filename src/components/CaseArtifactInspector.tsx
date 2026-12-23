"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Code2, Eye, ShieldCheck } from "lucide-react";
import type { CaseArtifact } from "@/data/cases";
import { InlineCodeText } from "@/components/InlineCodeText";

interface CaseArtifactInspectorProps {
  artifact: CaseArtifact;
}

export function CaseArtifactInspector({
  artifact,
}: CaseArtifactInspectorProps) {
  const [selectedLine, setSelectedLine] = useState<number | null>(null);
  const [spottedLines, setSpottedLines] = useState<Record<number, boolean>>({});
  const [showFix, setShowFix] = useState(false);

  const totalFlaws = artifact.lines.filter((l) => l.isVulnerable).length;
  const foundFlaws = artifact.lines.filter(
    (l, idx) => l.isVulnerable && spottedLines[idx],
  ).length;

  function handleLineClick(index: number) {
    setSelectedLine(index);
    setSpottedLines((prev) => ({ ...prev, [index]: true }));
  }

  const activeLine =
    selectedLine !== null ? artifact.lines[selectedLine] : null;

  return (
    <section
      aria-label="Spot the Flaw Artifact Inspector"
      className="ray-card ray-card-edge min-w-0 p-5 sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#ff86b7]">
            Hands-On Code &amp; Config Lab
          </p>
          <h3 className="mt-1 text-base font-semibold text-white">
            {artifact.title}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-[#c7c7c9]">
            Flaws spotted:{" "}
            <strong className="font-semibold text-[#22d3ee]">
              {foundFlaws}/{totalFlaws}
            </strong>
          </span>
          <button
            type="button"
            onClick={() => setShowFix((v) => !v)}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              showFix
                ? "border-[#59d499]/40 bg-[#59d499]/15 text-[#59d499]"
                : "border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.08]"
            }`}
          >
            {showFix ? (
              <>
                <Code2 className="h-3.5 w-3.5" />
                Back to Vulnerable Snippet
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                View Hardened Fix
              </>
            )}
          </button>
        </div>
      </div>

      {!showFix ? (
        <div className="mt-4">
          <div className="mb-3 rounded-xl border border-[#22d3ee]/20 bg-[#22d3ee]/[0.06] px-4 py-3 text-sm leading-relaxed text-[#e4e4e7]">
            <span className="font-semibold text-[#67e8f9]">Your Mission: </span>
            {artifact.challengePrompt}
          </div>

          <div className="overflow-hidden rounded-xl border border-[#1b1c1e] bg-[#090a0c]">
            <div className="flex items-center justify-between border-b border-[#1b1c1e] px-4 py-2 text-xs text-[#9c9c9d]">
              <span className="font-mono text-[#c7c7c9]">{artifact.fileName}</span>
              <span>Click any line to inspect</span>
            </div>

            <div className="overflow-x-auto">
              <div
                style={{ fontVariantLigatures: "none" }}
                className="min-w-full w-max divide-y divide-white/[0.04] font-mono text-xs sm:text-[13px]"
              >
                {artifact.lines.map((line, idx) => {
                  const isSelected = selectedLine === idx;
                  const wasChecked = Boolean(spottedLines[idx]);
                  let rowStyle = "hover:bg-white/[0.04] text-[#d4d4d8]";
                  if (wasChecked && line.isVulnerable) {
                    rowStyle =
                      "bg-[#ff3d8b]/12 text-white border-l-2 border-l-[#ff3d8b]";
                  } else if (wasChecked && !line.isVulnerable) {
                    rowStyle = "bg-white/[0.03] text-[#a1a1aa]";
                  } else if (isSelected) {
                    rowStyle = "bg-white/[0.06] text-white";
                  }

                  return (
                    <button
                      key={`${idx}-${line.code}`}
                      type="button"
                      onClick={() => handleLineClick(idx)}
                      className={`flex min-h-[40px] w-full items-start gap-3 px-4 py-2.5 text-left transition-colors ${rowStyle}`}
                    >
                      <span className="w-5 shrink-0 select-none text-right text-slate-400">
                        {idx + 1}
                      </span>
                      <code className="flex-1 whitespace-pre">
                        {line.code}
                      </code>
                      {wasChecked && line.isVulnerable && (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ff6ea8]" />
                      )}
                      {wasChecked && !line.isVulnerable && (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#59d499]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {activeLine && (
            <div
              className={`mt-3 rounded-xl border p-3.5 text-sm leading-relaxed ${
                activeLine.isVulnerable
                  ? "border-[#ff3d8b]/35 bg-[#ff3d8b]/10 text-[#f4f4f5]"
                  : "border-white/10 bg-[#0b0c0e] text-[#c7c7c9]"
              }`}
            >
              <p
                className={`text-xs font-medium ${
                  activeLine.isVulnerable ? "text-[#ff86b7]" : "text-[#59d499]"
                }`}
              >
                Line {selectedLine! + 1} ·{" "}
                {activeLine.isVulnerable
                  ? "Security Flaw Spotted"
                  : "Safe Line — Not the Root Flaw"}
              </p>
              <p className="mt-1">
                <InlineCodeText text={activeLine.explanation} />
              </p>
              {!activeLine.isVulnerable && foundFlaws < totalFlaws && (
                <p className="mt-1.5 text-xs text-[#9c9c9d]">
                  Keep looking — {totalFlaws - foundFlaws} vulnerable{" "}
                  {totalFlaws - foundFlaws === 1 ? "line" : "lines"} remaining above.
                </p>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-4 overflow-hidden rounded-xl border border-[#59d499]/30 bg-[#090a0c]">
          <div className="flex items-center justify-between border-b border-[#59d499]/20 bg-[#59d499]/8 px-4 py-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#59d499]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Hardened {artifact.fileName}
            </span>
            <span className="text-[#9c9c9d]">Production defense pattern</span>
          </div>
          <pre
            style={{ fontVariantLigatures: "none" }}
            className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#e4e4e7] sm:text-[13px]"
          >
            <code>{artifact.fixedCode}</code>
          </pre>
        </div>
      )}
    </section>
  );
}
