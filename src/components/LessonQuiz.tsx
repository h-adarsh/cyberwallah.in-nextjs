"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  RotateCcw,
  XCircle,
} from "lucide-react";
import type { LessonQuizQuestion } from "@/data/curriculum";

interface LessonQuizProps {
  questions: LessonQuizQuestion[];
}

export function LessonQuiz({ questions }: LessonQuizProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctIndex,
  ).length;

  return (
    <section
      aria-labelledby="quiz-heading"
      className="ray-card ray-card-edge overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 p-5 sm:p-6">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls="lesson-quiz-panel"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex flex-1 items-center justify-between gap-3 text-left"
        >
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#22d3ee]">
              <HelpCircle className="h-4 w-4" aria-hidden="true" />
              <span>
                Optional Self-Check · Test Your Understanding ({questions.length} Questions)
              </span>
            </p>
            <h2
              id="quiz-heading"
              className="mt-1 text-base font-semibold tracking-tight text-white sm:text-lg"
            >
              {isOpen
                ? "Answer at your own pace — instant explanations below"
                : "Skip if you just want to read, or expand to check what stuck"}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {answeredCount > 0 && (
              <span className="rounded-full border border-[#59d499]/35 bg-[#59d499]/10 px-3 py-1 text-xs text-[#d1fae5]">
                Score:{" "}
                <strong className="text-[#59d499]">
                  {correctCount}/{questions.length}
                </strong>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/[0.08]">
              <span>{isOpen ? "Hide Quiz" : "Take Quiz"}</span>
              {isOpen ? (
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </span>
          </div>
        </button>

        {isOpen && answeredCount > 0 && (
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs text-[#9c9c9d] hover:text-white"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        )}
      </div>

      {isOpen && (
        <div
          id="lesson-quiz-panel"
          className="space-y-5 border-t border-white/10 px-5 pt-5 pb-6 sm:px-6"
        >
          {questions.map((q, qIdx) => {
            const picked = answers[q.id];
            const hasPicked = picked !== undefined;
            const isCorrect = picked === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-[#1b1c1e] bg-[#0b0c0e] p-4 sm:p-5"
              >
                <p className="text-sm font-semibold text-white">
                  {qIdx + 1}. {q.question}
                </p>

                <div className="mt-3 grid gap-2">
                  {q.options.map((option, optIdx) => {
                    const isSelected = picked === optIdx;
                    const isRightOption = optIdx === q.correctIndex;

                    let style =
                      "border-white/10 bg-[#090a0c] text-[#d4d4d8] hover:border-white/25 hover:text-white";
                    if (hasPicked && isRightOption) {
                      style =
                        "border-[#59d499]/60 bg-[#59d499]/12 text-white";
                    } else if (hasPicked && isSelected && !isRightOption) {
                      style =
                        "border-[#ff3d8b]/60 bg-[#ff3d8b]/12 text-[#fbcfe8]";
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${style}`}
                      >
                        <span>{option}</span>
                        {hasPicked && isRightOption && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#59d499]" />
                        )}
                        {hasPicked && isSelected && !isRightOption && (
                          <XCircle className="h-4 w-4 shrink-0 text-[#ff86b7]" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {hasPicked && (
                  <div
                    className={`mt-3 rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${
                      isCorrect
                        ? "border-[#59d499]/30 bg-[#59d499]/8 text-[#d1fae5]"
                        : "border-[#ff3d8b]/30 bg-[#ff3d8b]/8 text-[#fce7f3]"
                    }`}
                  >
                    <strong className="font-semibold">
                      {isCorrect ? "Correct! " : "Not quite — "}
                    </strong>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
