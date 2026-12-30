"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Clock,
  Compass,
  Eye,
  Layers,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { CyberwallahImage, type FallbackIconName } from "@/components/CyberwallahImage";
import { getImageDimensions } from "@/data/image-dimensions";
import {
  PLANNED_TOPICS,
  UNCOVERED_CATEGORIES,
  UNCOVERED_GUIDES,
  getUncoveredCategoryName,
  type UncoveredCategoryId,
  type UncoveredDifficulty,
} from "@/data/security-uncovered";
import { CALLOUT_TONES, EYEBROW_PILL, SURFACES, primaryCtaClass } from "@/lib/ui-tokens";

const DIFFICULTIES: Array<"All" | UncoveredDifficulty> = [
  "All",
  "Beginner",
  "Intermediate",
  "Advanced",
];

const CATEGORY_FALLBACK_ICONS: Record<UncoveredCategoryId, FallbackIconName> = {
  "everyday-technology": "smartphone",
  "modern-technologies": "cpu",
  "security-tools": "shield",
  "app-infrastructure": "network",
  cyberattacks: "alert",
  "security-operations": "activity",
};

export function SecurityUncoveredHub() {
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState<"All" | UncoveredDifficulty>("All");
  const [selectedCategory, setSelectedCategory] = useState<"all" | UncoveredCategoryId>("all");

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return UNCOVERED_GUIDES.filter((guide) => {
      if (selectedCategory !== "all" && guide.category !== selectedCategory) return false;
      if (difficulty !== "All" && guide.difficulty !== difficulty) return false;
      if (q) {
        const hay = [
          guide.title,
          guide.shortTitle,
          guide.directAnswer,
          ...guide.keywords,
          getUncoveredCategoryName(guide.category),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, difficulty, selectedCategory]);

  const matchingPlanned = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PLANNED_TOPICS.filter((topic) => {
      if (selectedCategory !== "all" && topic.category !== selectedCategory) return false;
      if (difficulty !== "All" && topic.difficulty !== difficulty) return false;
      if (q) {
        const hay = `${topic.title} ${topic.teaser} ${getUncoveredCategoryName(topic.category)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, difficulty, selectedCategory]);

  const featured = UNCOVERED_GUIDES[0];

  function handleSelectCategory(id: UncoveredCategoryId) {
    setSelectedCategory(id);
    const el = document.getElementById("guides");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="space-y-12">
      {/* 3-Pillar Intro Strip */}
      <div className="grid gap-3.5 sm:grid-cols-3">
        {[
          {
            icon: Eye,
            title: "See It",
            subtitle: "Architecture",
            desc: "Visual node-by-node diagrams showing every actor from browser or phone to backend.",
          },
          {
            icon: Layers,
            title: "Understand It",
            subtitle: "Step-by-Step Flow",
            desc: "Plain-English walkthroughs explaining what happens at each hop without jargon walls.",
          },
          {
            icon: ShieldCheck,
            title: "Secure It",
            subtitle: "Threats & Defenses",
            desc: "Real attack paths, practical limitations, and hands-on knowledge checks.",
          },
        ].map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className={`${SURFACES.primaryCardHover} flex min-w-0 flex-col p-4 sm:p-5`}
            >
              <div className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span className="font-sans text-sm font-bold text-white">
                  {pillar.title}
                </span>
                <span className="font-sans text-xs font-medium text-cyan-300">
                  · {pillar.subtitle}
                </span>
              </div>
              <p className="mt-2 font-sans text-xs leading-relaxed text-slate-300 sm:text-sm">
                {pillar.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* 3x2 Visual Category Grid */}
      <section aria-labelledby="category-grid-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2
              id="category-grid-heading"
              className="font-sans text-2xl font-bold tracking-tight text-white"
            >
              Where Would You Like to Start?
            </h2>
            <p className="mt-1 font-sans text-sm text-slate-300">
              Pick a track to filter interactive walkthroughs and upcoming guides.
            </p>
          </div>
          {selectedCategory !== "all" && (
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className="min-h-[40px] rounded-lg border border-cyan-400/50 bg-cyan-500/15 px-3 py-1.5 font-sans text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
            >
              All Categories
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {UNCOVERED_CATEGORIES.map((cat) => {
            const liveCount = UNCOVERED_GUIDES.filter((g) => g.category === cat.id).length;
            const upcomingCount = PLANNED_TOPICS.filter((t) => t.category === cat.id).length;
            const isSelected = selectedCategory === cat.id;
            const dims = getImageDimensions(cat.image.src);

            const statusLabel =
              liveCount > 0
                ? `${liveCount} Live ${liveCount === 1 ? "Guide" : "Guides"}`
                : `${upcomingCount} Coming Soon`;

            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleSelectCategory(cat.id)}
                className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border text-left transition ${
                  isSelected
                    ? "border-cyan-400/50 bg-cyan-500/[0.06] ring-1 ring-cyan-400/30"
                    : "border-white/10 bg-[#0b101b]/90 hover:border-white/25"
                }`}
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#060911]">
                  <CyberwallahImage
                    src={cat.image.src}
                    alt={cat.image.alt}
                    width={dims.width}
                    height={dims.height}
                    loading="eager"
                    decoding="async"
                    fallbackIcon={CATEGORY_FALLBACK_ICONS[cat.id]}
                    compact
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="min-w-0 font-sans text-base font-semibold text-white">
                        {cat.name}
                      </h3>
                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 font-sans text-[11px] font-semibold ${
                          liveCount > 0
                            ? "border-cyan-500/35 bg-cyan-500/12 text-cyan-200"
                            : "border-indigo-400/30 bg-indigo-500/10 text-indigo-200"
                        }`}
                      >
                        {statusLabel}
                      </span>
                    </div>
                    <p className="mt-1.5 font-sans text-xs leading-relaxed text-slate-300">
                      {cat.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Walkthrough Spotlight */}
      {featured && (
        <section
          aria-labelledby="featured-walkthrough-heading"
          className={`${SURFACES.primaryCard} p-5 sm:p-6`}
        >
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <span className={EYEBROW_PILL.cyan}>
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Featured Walkthrough · Interactive Flow
              </span>
              <h2
                id="featured-walkthrough-heading"
                className="font-sans text-2xl font-bold tracking-tight text-white"
              >
                {featured.title}
              </h2>
              <p className="font-sans text-sm leading-relaxed text-slate-300">
                Scan a ₹250 café QR code and follow your money in real time—seeing how SIM binding,
                on-device PIN encryption, and NPCI routing stop fraud before settlement.
              </p>
              <div className="pt-1">
                <Link
                  href={`/security-uncovered/${featured.slug}`}
                  className={primaryCtaClass("cyan")}
                >
                  <span>Start Interactive Walkthrough</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className={`${CALLOUT_TONES.cyan} space-y-2.5 p-4 lg:col-span-5`}>
              <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                Sample Flow Preview ({featured.flowSteps.length} Interactive Steps)
              </p>
              <div className="space-y-2">
                {featured.flowSteps.slice(0, 3).map((step) => (
                  <div
                    key={step.id}
                    className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#060911]/80 px-3 py-2"
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 font-mono text-[11px] font-bold text-cyan-200">
                      {step.stepNumber}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-sans text-xs font-semibold text-white">
                        {step.title}
                      </p>
                      <p className="truncate font-sans text-[11px] text-slate-400">
                        {step.actor}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="pt-1 font-sans text-[11px] font-medium text-cyan-200/80">
                + {featured.flowSteps.length - 3} more steps inside walkthrough
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Search, Difficulty & Published Guides */}
      <section
        id="guides"
        aria-label="Filter Security Uncovered guides"
        className="scroll-mt-24 space-y-5"
      >
        <div className={`${SURFACES.primaryCard} p-4 sm:p-5`}>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search Security Uncovered guides"
                placeholder="Search UPI, WAF, AI agents, MCP, prompt injection..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="ray-input min-h-[42px] w-full rounded-xl pr-10 pl-10 font-sans text-sm text-white placeholder-[#94a3b8]"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                  className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {DIFFICULTIES.map((diff) => {
                const active = difficulty === diff;
                return (
                  <button
                    key={diff}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDifficulty(diff)}
                    className={`min-h-[40px] rounded-lg border px-3 py-2 font-sans text-xs font-medium transition ${
                      active
                        ? "border-cyan-400/60 bg-cyan-500/15 text-cyan-200"
                        : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {diff}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Published Guides Grid */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-sans text-xl font-bold text-white">
                Published Interactive Guides ({filteredGuides.length})
              </h2>
              {selectedCategory !== "all" && (
                <span className="rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3 py-1 font-sans text-xs font-semibold text-cyan-200">
                  {getUncoveredCategoryName(selectedCategory)}
                </span>
              )}
            </div>
            {(query || difficulty !== "All" || selectedCategory !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setDifficulty("All");
                  setSelectedCategory("all");
                }}
                className="min-h-[40px] rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 font-sans text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-white"
              >
                All Categories / Reset
              </button>
            )}
          </div>

          {filteredGuides.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredGuides.map((guide) => (
                <article
                  key={guide.slug}
                  className={`${SURFACES.primaryCardHover} flex min-w-0 flex-col justify-between p-5`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 font-sans text-[11px] font-medium text-cyan-200">
                        {getUncoveredCategoryName(guide.category)}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-sans text-[11px] font-medium text-slate-300">
                        {guide.difficulty}
                      </span>
                    </div>

                    <h3 className="mt-3 font-sans text-lg font-semibold text-white">
                      <Link
                        href={`/security-uncovered/${guide.slug}`}
                        className="transition hover:text-cyan-300"
                      >
                        {guide.title}
                      </Link>
                    </h3>

                    <p className="mt-2 font-sans text-sm leading-relaxed text-slate-300">
                      {guide.directAnswer}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-3.5">
                    <div className="flex items-center gap-2 font-sans text-xs text-slate-400">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{guide.readTime}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-cyan-300">Interactive Flow</span>
                    </div>

                    <Link
                      href={`/security-uncovered/${guide.slug}`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 font-sans text-xs font-semibold text-cyan-300 transition hover:text-white"
                    >
                      <span>Open Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className={`${SURFACES.primaryCard} p-6 text-center`}>
              <p className="font-sans text-base font-medium text-white">
                No published guides in this filter yet.
              </p>
              <p className="mt-1 font-sans text-sm text-slate-400">
                {matchingPlanned.length > 0
                  ? "See the upcoming planned guides for this track below."
                  : "Try clearing your search or selecting All Categories."}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Up Next Roadmap (3x3 Grid of Non-clickable Planned Topics) */}
      <section aria-labelledby="roadmap-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-white/[0.08] pb-3">
          <div>
            <h2
              id="roadmap-heading"
              className="flex items-center gap-2 font-sans text-xl font-bold text-white"
            >
              <Compass className="h-5 w-5 text-indigo-300" aria-hidden="true" />
              <span>Up Next on Security Uncovered</span>
            </h2>
            <p className="mt-1 font-sans text-sm text-slate-400">
              Upcoming interactive walkthroughs across Security Tools, Infrastructure,
              Cyberattacks, and SOC Operations.
            </p>
          </div>
          <span className="font-sans text-xs font-semibold text-slate-400">
            {matchingPlanned.length} upcoming
          </span>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {matchingPlanned.map((topic) => (
            <div
              key={topic.title}
              className={`${SURFACES.nestedCard} flex min-w-0 flex-col justify-between p-4`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-sans text-[11px] font-medium text-slate-400">
                    {getUncoveredCategoryName(topic.category)}
                  </span>
                  <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-indigo-200">
                    Coming Soon
                  </span>
                </div>
                <h3 className="mt-2 font-sans text-sm font-semibold text-white">
                  {topic.title}
                </h3>
                <p className="mt-1.5 font-sans text-xs leading-relaxed text-slate-400">
                  {topic.teaser}
                </p>
              </div>
              <div className="mt-3 pt-1">
                <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-sans text-[11px] font-medium text-slate-300">
                  {topic.difficulty}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
