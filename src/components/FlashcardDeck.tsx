"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Shuffle,
} from "lucide-react";
import { FormattedText } from "@/components/FormattedText";
import type { GlossaryTerm } from "@/types/glossary";

interface FlashcardDeckProps {
  terms: GlossaryTerm[];
  masteredSlugs: Set<string>;
  onToggleMastered: (slug: string) => void;
}

export function FlashcardDeck({
  terms,
  masteredSlugs,
  onToggleMastered,
}: FlashcardDeckProps) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);

  if (terms.length === 0) {
    return (
      <div className="ray-card p-10 text-center">
        <p className="text-base font-medium text-white">
          No flashcards match your current filter
        </p>
        <p className="mt-1 text-sm text-[#9c9c9d]">
          Clear your search or category filter to revise from all terms.
        </p>
      </div>
    );
  }

  const orderedTerms = shuffledOrder
    ? shuffledOrder
        .map((slug) => terms.find((t) => t.slug === slug))
        .filter((t): t is GlossaryTerm => Boolean(t))
    : terms;

  const activeList = orderedTerms.length > 0 ? orderedTerms : terms;
  const safeIndex = index >= activeList.length ? 0 : index;
  const current = activeList[safeIndex];
  const isMastered = masteredSlugs.has(current.slug);

  const goNext = () => {
    setFlipped(false);
    setIndex((prev) => (prev + 1 >= activeList.length ? 0 : prev + 1));
  };

  const goPrev = () => {
    setFlipped(false);
    setIndex((prev) => (prev - 1 < 0 ? activeList.length - 1 : prev - 1));
  };

  const handleShuffle = () => {
    const slugs = activeList.map((t) => t.slug);
    for (let i = slugs.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [slugs[i], slugs[j]] = [slugs[j], slugs[i]];
    }
    setShuffledOrder(slugs);
    setIndex(0);
    setFlipped(false);
  };

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[13px] text-[#9c9c9d]">
          Card <strong className="font-medium text-white">{safeIndex + 1}</strong> of{" "}
          <strong className="font-medium text-white">{activeList.length}</strong> ·{" "}
          <span className="text-[#59d499]">
            {activeList.filter((t) => masteredSlugs.has(t.slug)).length} mastered in this deck
          </span>
        </p>
        <button
          type="button"
          onClick={handleShuffle}
          className="ray-btn-dark inline-flex min-h-[34px] items-center gap-1.5 px-3 text-[12px]"
        >
          <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Shuffle Deck</span>
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-5 h-1.5 w-full overflow-hidden rounded-full bg-[#111214]">
        <div
          className="h-full transition-all duration-300"
          style={{
            width: `${Math.round(((safeIndex + 1) / activeList.length) * 100)}%`,
            background: "linear-gradient(90deg, #ff3d8b, #22d3ee)",
          }}
        />
      </div>

      {/* Tactile Key-Shadow Flip Card */}
      <div
        className="ray-card p-6 sm:p-8"
        style={
          flipped
            ? {
                boxShadow:
                  "rgba(255,255,255,0.08) 0px 1px 0px 0px inset, rgba(34,211,238,0.45) 0px 0px 0px 1px, rgba(0,0,0,0.3) 0px -1px 0px 0px inset",
              }
            : undefined
        }
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-[12px] font-medium text-[#9c9c9d]">
            {current.category} · {current.level}
          </span>
          <span
            className={`ray-badge px-2 py-0.5 text-[11px] font-medium ${
              isMastered ? "text-[#59d499]" : "text-[#9c9c9d]"
            }`}
          >
            {isMastered ? "Mastered" : "Reviewing"}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setFlipped((prev) => !prev)}
          aria-expanded={flipped}
          className="mt-5 block w-full rounded-xl py-4 text-left transition-colors"
        >
          {!flipped ? (
            <div className="py-6 text-center">
              <p className="text-[12px] font-medium text-slate-400">
                Tap card to reveal explanation
              </p>
              <h3 className="mt-3 text-2xl font-medium tracking-tight text-white sm:text-3xl">
                {current.term}
              </h3>
              {current.acronym && (
                <p className="mt-1.5 font-sans text-[11px] font-semibold tracking-wide text-[#22d3ee]">
                  {current.acronym}
                </p>
              )}
              <span className="ray-btn-dark mt-6 inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px]">
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Flip Answer</span>
              </span>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.07em] text-[#ff3d8b] uppercase">
                  Plain English
                </p>
                <p className="mt-1 text-base leading-relaxed text-white">
                  <FormattedText text={current.plainEnglish} />
                </p>
              </div>
              <div className="border-t border-[#1b1c1e] pt-3">
                <p className="text-[11px] font-semibold tracking-[0.07em] text-[#59d499] uppercase">
                  Real-World Example
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#9c9c9d]">
                  <FormattedText text={current.realWorldExample} />
                </p>
              </div>
              <div className="rounded-lg border border-[#242527] bg-[#111214] p-3">
                <p className="text-[11px] font-semibold tracking-[0.07em] text-[#22d3ee] uppercase">
                  Exam Tip
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#e6e6e6] sm:text-sm">
                  <FormattedText text={current.examTip} />
                </p>
              </div>
            </div>
          )}
        </button>

        {/* Action Footer */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#1b1c1e] pt-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous flashcard"
              className="ray-btn-dark inline-flex min-h-[38px] items-center gap-1 px-3 text-[13px]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next flashcard"
              className="ray-btn-dark inline-flex min-h-[38px] items-center gap-1 px-3 text-[13px]"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              if (!isMastered) onToggleMastered(current.slug);
              goNext();
            }}
            className="ray-btn-mist inline-flex min-h-[38px] items-center gap-1.5 px-4 text-[13px]"
          >
            <CheckCircle2 className="h-4 w-4 text-[#454647]" aria-hidden="true" />
            <span>{isMastered ? "Mastered · Next" : "Got It · Next"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
