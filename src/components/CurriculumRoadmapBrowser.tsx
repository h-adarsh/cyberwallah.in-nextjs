"use client";

import { useState } from "react";
import {
  Activity,
  ArrowRight,
  Binary,
  BookOpen,
  Clock,
  Cpu,
  FileCode2,
  FlaskConical,
  GitFork,
  Globe,
  GraduationCap,
  Layers,
  MailCheck,
  Network,
  Search,
  ShieldCheck,
  Terminal,
  X,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { CURRICULUM_MODULES } from "@/data/curriculum";

type ActiveModuleId = "module-1" | "module-2";

const MODULE_ICONS: Record<string, (typeof BookOpen)[]> = {
  "module-1": [
    Layers,
    Cpu,
    Network,
    Network,
    Terminal,
    GitFork,
    Activity,
    Zap,
    Binary,
    ShieldCheck,
    BookOpen,
    BookOpen,
    Binary,
    Layers,
    Network,
  ],
  "module-2": [
    Activity,
    Search,
    Globe,
    MailCheck,
    FileCode2,
    FileCode2,
    Zap,
    Layers,
    ShieldCheck,
    Zap,
  ],
};

const MODULE_CARD_SUMMARIES: Record<
  ActiveModuleId,
  { moduleLabel: string; title: string; blurb: string }
> = {
  "module-1": {
    moduleLabel: "MODULE 01",
    title: "Computer Networks: From fetch() to Physical Wire",
    blurb:
      "Sockets, IPv4 & MAC addresses, DHCP, CIDR subnet math, 3D ARP gateways, multi-hop NAT routing, ICMP, UDP/TCP anatomy, handshakes, and Netcat.",
  },
  "module-2": {
    moduleLabel: "MODULE 02",
    title: "Transport Reliability, DNS & HTTP/2–3 Protocols",
    blurb:
      "TCP Flow & Congestion Control (rwnd/cwnd), Wireshark traces, recursive DNS & SPF/DKIM/DMARC/PTR, HTTP/1.1 HoL & Slowloris, HTTP/2 binary frames & HPACK, and QUIC.",
  },
};

export function CurriculumRoadmapBrowser() {
  const [activeModuleId, setActiveModuleId] = useState<ActiveModuleId>("module-1");
  const [query, setQuery] = useState<string>("");
  const [labsOnly, setLabsOnly] = useState<boolean>(false);

  const activeModule =
    CURRICULUM_MODULES.find((mod) => mod.id === activeModuleId) ??
    CURRICULUM_MODULES[0];

  const icons = MODULE_ICONS[activeModule.id] ?? [];
  const normalizedQuery = query.trim().toLowerCase();

  const indexedLessons = activeModule.lessons.map((lesson, originalIndex) => ({
    lesson,
    originalIndex,
  }));

  const filteredLessons = indexedLessons.filter(({ lesson }) => {
    if (labsOnly && !lesson.labId) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      lesson.number,
      lesson.title,
      lesson.subtitle,
      lesson.labTitle ?? "",
      ...lesson.relatedGlossarySlugs,
      ...lesson.jargonDecoder.map((j) => `${j.term} ${j.plainEnglish}`),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const activeLabCount = activeModule.lessons.filter((l) => Boolean(l.labId)).length;

  function handleSelectModule(modId: ActiveModuleId) {
    setActiveModuleId(modId);
  }

  return (
    <div className="space-y-8">
      {/* 2 Side-by-Side Interactive Module Selector Cards */}
      <div
        role="tablist"
        aria-label="Choose curriculum module"
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        {CURRICULUM_MODULES.map((mod) => {
          const modId = mod.id as ActiveModuleId;
          const isSelected = activeModuleId === modId;
          const cardMeta = MODULE_CARD_SUMMARIES[modId];
          const isModule1 = modId === "module-1";
          const lessonCount = mod.lessons.length;
          const labCount = mod.lessons.filter((l) => Boolean(l.labId)).length;

          return (
            <button
              key={mod.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectModule(modId)}
              className={`ray-card flex flex-col justify-between p-5 text-left transition-all sm:p-6 ${
                isSelected
                  ? isModule1
                    ? "border-[#22d3ee] bg-[#22d3ee]/[0.06] ring-2 ring-[#22d3ee]/40"
                    : "border-[#ff3d8b] bg-[#ff3d8b]/[0.06] ring-2 ring-[#ff3d8b]/40"
                  : "hover:border-white/30 hover:bg-white/[0.02]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`truncate font-sans text-[11px] font-semibold uppercase tracking-[0.06em] ${
                      isModule1 ? "text-[#22d3ee]" : "text-[#ff86b7]"
                    }`}
                  >
                    {cardMeta.moduleLabel} · {lessonCount} LESSONS
                    <span className="hidden sm:inline"> · {labCount} LABS</span>
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 font-sans text-[11px] font-medium ${
                      isSelected
                        ? isModule1
                          ? "bg-[#22d3ee]/20 text-[#67e8f9]"
                          : "bg-[#ff3d8b]/20 text-[#ff86b7]"
                        : "bg-white/5 text-slate-300"
                    }`}
                  >
                    {isSelected ? "Active" : "Switch"}
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-medium tracking-tight text-white">
                  {cardMeta.title}
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-[#b4b4b8]">
                  {cardMeta.blurb}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Module Outcome + Filter Bar + Lessons */}
      <section
        id={`${activeModule.id}-roadmap`}
        aria-labelledby={`${activeModule.id}-heading`}
        className="space-y-6"
      >
        <div className="ray-card ray-card-edge space-y-4 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#59d499]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>
                {activeModule.id === "module-1" ? "MODULE 1" : "MODULE 2"} OUTCOME · HANDS-ON NETWORKING
              </span>
            </p>
            <span className="font-sans text-[11px] font-semibold tracking-wide text-slate-400">
              {activeModule.lessons.length} Lessons · {activeLabCount} Interactive Labs
            </span>
          </div>
          <h2 id={`${activeModule.id}-heading`} className="sr-only">
            {activeModule.title}
          </h2>
          <p className="max-w-5xl text-sm leading-[1.7] text-[#e4e4e7]">
            {activeModule.outcome}
          </p>
        </div>

        {/* Keyword Search + Interactive Labs Only Filter Bar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#78797b]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${activeModule.id === "module-1" ? "Module 1" : "Module 2"} topics (e.g. DNS, ARP, HPACK)...`}
              aria-label="Filter lessons by keyword"
              className="min-h-[42px] w-full rounded-xl border border-white/15 bg-[#090a0c] py-2 pr-9 pl-10 text-sm text-white placeholder-[#78797b] transition-colors focus:border-[#22d3ee]/60 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search query"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#9c9c9d] hover:text-white"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              aria-pressed={labsOnly}
              onClick={() => setLabsOnly((prev) => !prev)}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                labsOnly
                  ? "border-[#ff3d8b]/50 bg-[#ff3d8b]/15 text-[#ff86b7]"
                  : "border-white/15 bg-[#090a0c] text-[#b4b4b8] hover:border-white/30 hover:text-white"
              }`}
            >
              <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Interactive Labs Only</span>
            </button>

            <span className="font-sans text-[11px] font-semibold tracking-wide text-slate-400">
              Showing {filteredLessons.length} of {activeModule.lessons.length}
            </span>
          </div>
        </div>

        {/* Clickable Lesson Rows */}
        {filteredLessons.length > 0 ? (
          <ol className="space-y-3.5">
            {filteredLessons.map(({ lesson, originalIndex }) => {
              const Icon = icons[originalIndex] ?? BookOpen;
              return (
                <li key={lesson.slug}>
                  <Link
                    href={`/learn/${lesson.slug}`}
                    className="ray-card group flex flex-col justify-between gap-4 p-5 transition-all hover:border-[#22d3ee]/50 hover:bg-white/[0.025] sm:p-6 md:flex-row md:items-center"
                  >
                    <div className="max-w-4xl space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5 text-xs">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22d3ee]/30 bg-[#22d3ee]/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold tracking-wide text-[#67e8f9]">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          Lesson {lesson.number}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#9c9c9d]">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {lesson.readTime}
                        </span>
                        {lesson.labTitle && (
                          <span className="rounded-md border border-[#ff3d8b]/30 bg-[#ff3d8b]/10 px-2 py-0.5 text-[11px] font-medium text-[#ff86b7]">
                            {lesson.labTitle}
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg font-medium text-white transition-colors group-hover:text-[#22d3ee] sm:text-xl">
                        {lesson.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-[#b4b4b8]">
                        {lesson.subtitle}
                      </p>
                    </div>

                    <div className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#d4d4d8] transition-colors group-hover:text-[#22d3ee]">
                      <span>Start Lesson</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ol>
        ) : (
          <div className="ray-card flex flex-col items-center justify-center gap-3 p-8 text-center">
            <p className="text-sm text-[#b4b4b8]">
              No lessons in this module match your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setLabsOnly(false);
              }}
              className="ray-btn-dark rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-white hover:border-white/30"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
