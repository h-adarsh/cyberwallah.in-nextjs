"use client";

import { useState } from "react";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import type { KnowledgeCheckQuestion } from "@/data/security-uncovered";
import { CALLOUT_TONES, SURFACES } from "@/lib/ui-tokens";

export function UncoveredKnowledgeCheck({
  questions,
}: {
  questions: KnowledgeCheckQuestion[];
}) {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctIndex,
  ).length;

  return (
    <div className={`${SURFACES.primaryCard} space-y-5 p-5 sm:p-6`}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div>
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Test Your Understanding
          </p>
          <p className="mt-1 font-sans text-xs text-slate-300">
            {answeredCount === questions.length
              ? `Score: ${correctCount} of ${questions.length} correct`
              : `${answeredCount} of ${questions.length} answered`}
          </p>
        </div>

        {answeredCount > 0 && (
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 font-sans text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Try Again</span>
          </button>
        )}
      </div>

      <div className="space-y-5">
        {questions.map((q, qIdx) => {
          const selected = answers[q.id];
          const hasAnswered = selected !== undefined;
          const isCorrect = selected === q.correctIndex;

          return (
            <div key={q.id} className="space-y-2.5">
              <p className="font-sans text-sm font-semibold text-white">
                {qIdx + 1}. {q.question}
              </p>

              <div className="space-y-2">
                {q.options.map((opt, optIdx) => {
                  const isThis = selected === optIdx;
                  const isRightOpt = optIdx === q.correctIndex;
                  let style =
                    "border-white/10 bg-white/[0.025] text-slate-200 hover:border-cyan-400/40 hover:text-white";
                  if (hasAnswered) {
                    if (isRightOpt) {
                      style =
                        "border-emerald-400/55 bg-emerald-500/15 text-emerald-100";
                    } else if (isThis) {
                      style =
                        "border-rose-400/55 bg-rose-500/15 text-rose-100";
                    } else {
                      style = "border-white/10 bg-white/[0.02] text-slate-400";
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={isThis}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                      }
                      className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left font-sans text-xs transition sm:text-sm ${style}`}
                    >
                      <span>{opt}</span>
                      {hasAnswered && isRightOpt && (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-emerald-300"
                          aria-hidden="true"
                        />
                      )}
                      {hasAnswered && isThis && !isRightOpt && (
                        <XCircle
                          className="h-4 w-4 shrink-0 text-rose-300"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <div
                  className={`${
                    isCorrect ? CALLOUT_TONES.emerald : CALLOUT_TONES.amber
                  } p-3.5 font-sans text-xs leading-relaxed text-slate-100`}
                >
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
