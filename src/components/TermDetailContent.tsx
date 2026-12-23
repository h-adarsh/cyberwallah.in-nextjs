"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Bookmark,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  GraduationCap,
  Lightbulb,
  ShieldAlert,
  Terminal,
} from "lucide-react";
import { FormattedText } from "@/components/FormattedText";
import { TermDiagram } from "@/components/TermDiagram";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";
import { getRelatedTerms } from "@/data/glossary";
import type { GlossaryTerm } from "@/types/glossary";

export interface MatchingCaseSummary {
  slug: string;
  title: string;
  vector: string;
}

interface TermDetailContentProps {
  term: GlossaryTerm;
  matchingCases?: MatchingCaseSummary[];
  isMastered?: boolean;
  isBookmarked?: boolean;
  onToggleMastered?: (slug: string) => void;
  onToggleBookmark?: (slug: string) => void;
  onSelectRelatedSlug?: (slug: string) => void;
  showPermalink?: boolean;
}

export function TermDetailContent({
  term,
  matchingCases = [],
  isMastered = false,
  isBookmarked = false,
  onToggleMastered,
  onToggleBookmark,
  onSelectRelatedSlug,
  showPermalink = false,
}: TermDetailContentProps) {
  const [copied, setCopied] = useState(false);
  const related = getRelatedTerms(term);
  const HeadingTag = showPermalink ? "h2" : "h1";

  const handleCopySnippet = async () => {
    if (!term.commandSnippet) return;
    try {
      await navigator.clipboard.writeText(term.commandSnippet.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Term Header */}
      <header className="border-b border-[#1b1c1e] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="ray-badge inline-flex h-6 w-6 items-center justify-center text-xs font-medium text-white">
              {term.letter}
            </span>
            <span className="text-[13px] font-medium text-[#9c9c9d]">
              {term.category}
            </span>
            <span className="text-[#2f3031]">·</span>
            <span className="ray-badge px-2 py-0.5 text-[11px] font-medium text-[#22d3ee]">
              {term.level}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onToggleMastered && (
              <button
                type="button"
                onClick={() => onToggleMastered(term.slug)}
                aria-pressed={isMastered}
                className={`inline-flex min-h-[40px] items-center gap-1.5 px-3 text-[12px] ${
                  isMastered ? "ray-btn-mist" : "ray-btn-dark"
                }`}
              >
                <CheckCircle2
                  className={`h-3.5 w-3.5 ${
                    isMastered ? "text-[#454647]" : "text-[#59d499]"
                  }`}
                  aria-hidden="true"
                />
                <span>{isMastered ? "Mastered" : "Mark Learned"}</span>
              </button>
            )}

            {onToggleBookmark && (
              <button
                type="button"
                onClick={() => onToggleBookmark(term.slug)}
                aria-pressed={isBookmarked}
                aria-label={isBookmarked ? "Remove bookmark" : "Bookmark term"}
                className={`inline-flex min-h-[40px] items-center gap-1.5 px-3 text-[12px] ${
                  isBookmarked ? "ray-btn-mist" : "ray-btn-dark"
                }`}
              >
                <Bookmark
                  className={`h-3.5 w-3.5 ${
                    isBookmarked ? "text-[#454647]" : "text-[#ff3d8b]"
                  }`}
                  aria-hidden="true"
                />
                <span>{isBookmarked ? "Saved" : "Save"}</span>
              </button>
            )}

            {showPermalink && (
              <Link
                href={getDictionaryTermHref(term.slug)}
                className="ray-btn-dark inline-flex min-h-[40px] items-center gap-1.5 px-3 text-[12px]"
                title="Open standalone SEO page"
              >
                <span>Open Page</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        <HeadingTag className="mt-4 text-2xl font-medium tracking-tight text-white sm:text-[32px] sm:leading-[1.15]">
          {term.term}
        </HeadingTag>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          {term.acronym && (
            <span className="font-sans text-[11px] font-semibold tracking-wide text-slate-400">
              {term.acronym}
            </span>
          )}
          {term.owaspRef && (
            <Link
              href="/owasp"
              className="ray-badge inline-flex min-h-[40px] items-center border border-[#ff3d8b]/40 bg-[#2a1220]/70 px-3 py-1.5 font-sans text-[11px] font-semibold tracking-wide text-[#ff86b7] transition-colors hover:text-white"
            >
              {term.owaspRef}
            </Link>
          )}
          {term.techTags && term.techTags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {term.techTags.map((tag) => (
                <span
                  key={tag}
                  className="ray-badge border border-[#242527] px-2 py-0.5 text-[11px] font-medium text-[#9c9c9d]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Muted Cyberpunk Brand-Tinted Callout (analogous to Raycast Ember Hush) */}
        <div
          className="mt-5 rounded-xl border border-[#ff3d8b]/25 p-4"
          style={{ backgroundColor: "rgba(42, 18, 32, 0.55)" }}
        >
          <p className="text-[11px] font-semibold tracking-[0.07em] text-[#ff3d8b] uppercase">
            In Plain English
          </p>
          <p className="mt-1.5 text-[16px] leading-relaxed font-normal text-white">
            <FormattedText text={term.plainEnglish} />
          </p>
        </div>
      </header>

      {/* Technical Definition */}
      <section>
        <h2 className="flex items-center gap-2 text-[13px] font-medium text-[#9c9c9d]">
          <Terminal className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />
          <span>Technical &amp; Exam Definition</span>
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-[#e6e6e6] sm:text-[16px]">
          <FormattedText text={term.technicalDefinition} />
        </p>
      </section>

      {/* Interactive Diagram */}
      {term.diagramId && (
        <TermDiagram key={term.diagramId} diagramId={term.diagramId} />
      )}

      {/* Terminal / Code Snippet */}
      {term.commandSnippet && (
        <section className="overflow-hidden rounded-xl border border-white/10 bg-[#060911]">
          <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0b101b] px-3.5 py-2">
            <span className="text-xs font-medium text-[#9c9c9d]">
              {term.commandSnippet.label}
            </span>
            <button
              type="button"
              onClick={handleCopySnippet}
              className="ray-btn-dark inline-flex min-h-[40px] items-center gap-1.5 px-3 py-1.5 text-xs"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-[#59d499]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#22d3ee] sm:text-sm">
            <code>{term.commandSnippet.code}</code>
          </pre>
        </section>
      )}

      {/* Real-World Example & Use Case */}
      <div className="grid gap-6 border-t border-[#1b1c1e] pt-6 sm:grid-cols-2">
        <section>
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#111214] ring-1 ring-[#242527]">
              <Lightbulb className="h-3.5 w-3.5 text-[#59d499]" aria-hidden="true" />
            </span>
            <h2 className="text-[13px] font-medium text-white">
              Real-World Examples of {term.term}
            </h2>
          </div>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#9c9c9d] sm:text-[15px]">
            <FormattedText text={term.realWorldExample} />
          </p>
        </section>

        <section>
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#111214] ring-1 ring-[#242527]">
              <Briefcase className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />
            </span>
            <h2 className="text-[13px] font-medium text-white">
              Where &amp; How It Is Used
            </h2>
          </div>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#9c9c9d] sm:text-[15px]">
            <FormattedText text={term.realWorldUseCase} />
          </p>
        </section>
      </div>

      {/* Exam & Interview Tip */}
      <section className="rounded-xl border border-[#242527] bg-[#111214] px-4 py-3.5">
        <h2 className="flex items-center gap-2 text-[12px] font-medium text-[#e6e6e6]">
          <GraduationCap className="h-4 w-4 text-[#ff3d8b]" aria-hidden="true" />
          <span>Exam &amp; Interview Quick Tip</span>
        </h2>
        <p className="mt-1.5 text-[14px] leading-relaxed text-[#9c9c9d]">
          <FormattedText text={term.examTip} />
        </p>
      </section>

      {/* Related Terms & Real Breaches */}
      {(related.length > 0 || matchingCases.length > 0) && (
        <section className="space-y-4 border-t border-[#1b1c1e] pt-5">
          <div>
            <h2 className="text-[12px] font-medium text-[#6a6b6c]">
              Related Terms &amp; Real Breaches
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {related.map((rel) =>
                onSelectRelatedSlug ? (
                  <button
                    key={rel.slug}
                    type="button"
                    onClick={() => onSelectRelatedSlug(rel.slug)}
                    className="ray-btn-dark inline-flex min-h-[40px] items-center px-3 py-1.5 text-[13px]"
                  >
                    {rel.term}
                  </button>
                ) : (
                  <Link
                    key={rel.slug}
                    href={getDictionaryTermHref(rel.slug)}
                    className="ray-btn-dark inline-flex min-h-[40px] items-center px-3 py-1.5 text-[13px]"
                  >
                    {rel.term}
                  </Link>
                ),
              )}
            </div>
          </div>

          {matchingCases.length > 0 && (
            <div className="space-y-2">
              <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[#22d3ee]">
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                <span>See It in a Real Breach Post-Mortem</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {matchingCases.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/cases/${c.slug}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#22d3ee]/25 bg-[#22d3ee]/[0.06] px-3 py-1.5 text-[13px] text-[#e4e4e7] transition-colors hover:border-[#22d3ee]/50 hover:text-white"
                  >
                    <span>{c.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
