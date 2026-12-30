"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CyberwallahImage } from "@/components/CyberwallahImage";

type PreviewTabId = "basics" | "storyboard" | "flashcard";

export interface HomeProductPreviewProps {
  basicsTab: {
    image: string;
    alt: string;
    width: number;
    height: number;
    title: string;
    caption: string;
    href: string;
  };
  storyboardTab: {
    image: string;
    alt: string;
    width: number;
    height: number;
    title: string;
    caption: string;
    href: string;
  };
  flashcardTab: {
    category: string;
    level: string;
    term: string;
    question: string;
    plainEnglish: string;
    analogy: string;
    simpleDefense: string;
    href: string;
  };
}

const TABS: { id: PreviewTabId; label: string }[] = [
  { id: "basics", label: "Visual Basics" },
  { id: "storyboard", label: "Breach Storyboard" },
  { id: "flashcard", label: "Quick Flashcard" },
];

export function HomeProductPreview({
  basicsTab,
  storyboardTab,
  flashcardTab,
}: HomeProductPreviewProps) {
  const [activeTab, setActiveTab] = useState<PreviewTabId>("basics");
  const [revealed, setRevealed] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    let nextIdx: number | null = null;
    if (event.key === "ArrowRight") {
      nextIdx = (idx + 1) % TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIdx = (idx - 1 + TABS.length) % TABS.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = TABS.length - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      const targetTab = TABS[nextIdx];
      setActiveTab(targetTab.id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#0b101b]/95 shadow-2xl shadow-black/50 backdrop-blur-xl">
      {/* Browser / App Frame Header + Tabs */}
      <div className="flex flex-col gap-3 border-b border-white/[0.08] bg-[#080c15] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="hidden items-center gap-2 sm:flex">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" aria-hidden="true" />
          <span className="ml-2 font-sans text-xs font-medium text-slate-400">
            cyberwallah.in preview
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Preview Cyberwallah interactive formats"
          className="grid grid-cols-3 gap-1.5 rounded-xl border border-white/10 bg-[#060911] p-1 sm:inline-flex"
        >
          {TABS.map((tab, idx) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`home-preview-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`home-preview-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`min-h-[42px] rounded-lg px-2 py-2 text-center font-sans text-xs font-semibold leading-tight transition sm:px-3.5 ${
                  selected
                    ? "bg-cyan-500/15 text-cyan-200 ring-1 ring-cyan-400/40"
                    : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Panel 1: Visual Basics */}
      <div
        id="home-preview-panel-basics"
        role="tabpanel"
        aria-labelledby="home-preview-tab-basics"
        hidden={activeTab !== "basics"}
      >
        <div className="aspect-[16/9] w-full overflow-hidden bg-[#070b14]">
          <CyberwallahImage
            src={basicsTab.image}
            alt={basicsTab.alt}
            width={basicsTab.width}
            height={basicsTab.height}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            fallbackIcon="network"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col gap-3 border-t border-white/[0.08] bg-[#080c15] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="min-w-0">
            <p className="font-sans text-sm font-semibold text-white">
              {basicsTab.title}
            </p>
            <p className="mt-0.5 font-sans text-xs text-slate-400">
              {basicsTab.caption} · Click any diagram inside lessons &amp; cases to zoom
            </p>
          </div>
          <Link
            href={basicsTab.href}
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-500 px-4 py-2 font-sans text-xs font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
          >
            <span>Open Lesson</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Panel 2: Breach Storyboard */}
      <div
        id="home-preview-panel-storyboard"
        role="tabpanel"
        aria-labelledby="home-preview-tab-storyboard"
        hidden={activeTab !== "storyboard"}
      >
        <div className="aspect-[16/9] w-full overflow-hidden bg-[#070b14]">
          <CyberwallahImage
            src={storyboardTab.image}
            alt={storyboardTab.alt}
            width={storyboardTab.width}
            height={storyboardTab.height}
            loading="lazy"
            decoding="async"
            fallbackIcon="alert"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col gap-3 border-t border-white/[0.08] bg-[#080c15] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="min-w-0">
            <p className="font-sans text-sm font-semibold text-white">
              {storyboardTab.title}
            </p>
            <p className="mt-0.5 font-sans text-xs text-slate-400">
              {storyboardTab.caption} · Click any diagram inside lessons &amp; cases to zoom
            </p>
          </div>
          <Link
            href={storyboardTab.href}
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-500 px-4 py-2 font-sans text-xs font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
          >
            <span>Read Breach Breakdown</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Panel 3: Quick Flashcard */}
      <div
        id="home-preview-panel-flashcard"
        role="tabpanel"
        aria-labelledby="home-preview-tab-flashcard"
        hidden={activeTab !== "flashcard"}
      >
        <div className="flex min-h-[280px] flex-col justify-center bg-[#070b14] bg-[radial-gradient(ellipse_75%_65%_at_50%_45%,rgba(34,211,238,0.10),rgba(99,102,241,0.08)_55%,transparent_88%)] p-4 sm:p-6 md:aspect-[16/9]">
          <div className="mx-auto flex w-full max-w-2xl flex-col justify-between rounded-2xl border border-white/15 bg-[#0b101b]/95 p-5 shadow-2xl shadow-cyan-500/10 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                  {flashcardTab.category}
                </span>
                <span className="inline-flex items-center rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-1 font-sans text-[11px] font-medium text-indigo-200">
                  {flashcardTab.level}
                </span>
              </div>

              {revealed && (
                <button
                  type="button"
                  onClick={() => setRevealed(false)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-1.5 font-sans text-xs font-medium text-slate-200 transition hover:border-white/25 hover:bg-white/[0.08]"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                  <span>Show Question</span>
                </button>
              )}
            </div>

            {!revealed ? (
              <div className="mt-5 space-y-4">
                <div className="space-y-2">
                  <p className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Can you explain this concept in plain English?
                  </p>
                  <h3 className="font-sans text-xl font-bold leading-snug text-white sm:text-2xl">
                    {flashcardTab.term}
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-slate-300 sm:text-base">
                    {flashcardTab.question}
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setRevealed(true)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 font-sans text-xs font-semibold text-cyan-200 transition hover:border-cyan-300/60 hover:bg-cyan-500/25 sm:text-sm"
                  >
                    <Sparkles className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                    <span>Reveal Simple Answer</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <div>
                  <h3 className="font-sans text-base font-bold text-white sm:text-lg">
                    {flashcardTab.term}
                  </h3>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-slate-200">
                    {flashcardTab.plainEnglish}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-amber-400/20 bg-amber-500/[0.06] p-3.5">
                    <p className="flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                      <Lightbulb className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Everyday Analogy</span>
                    </p>
                    <p className="mt-1.5 font-sans text-xs leading-relaxed text-slate-200 sm:text-[13px]">
                      {flashcardTab.analogy}
                    </p>
                  </div>

                  <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/[0.06] p-3.5">
                    <p className="flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Simple Defense</span>
                    </p>
                    <p className="mt-1.5 font-sans text-xs leading-relaxed text-slate-200 sm:text-[13px]">
                      {flashcardTab.simpleDefense}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/[0.08] bg-[#080c15] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-white">
              <BookOpen className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <span>Interactive Study Flashcards &amp; Exam Traps</span>
            </p>
            <p className="mt-0.5 font-sans text-xs text-slate-400">
              Practice key terms in plain English—zero login needed.
            </p>
          </div>
          <Link
            href={flashcardTab.href}
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-500 px-4 py-2 font-sans text-xs font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
          >
            <span>Explore Dictionary</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
