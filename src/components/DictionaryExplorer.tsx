"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Layers,
  Scale,
  Search,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { CompareTraps } from "@/components/CompareTraps";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { FormattedText } from "@/components/FormattedText";
import { TermDetailContent } from "@/components/TermDetailContent";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";
import CopyLinkButton from "@/components/CopyLinkButton";
import {
  ALPHABET,
  GLOSSARY_CATEGORIES,
  GLOSSARY_TERMS,
  TECH_TAGS,
} from "@/data/glossary";
import {
  filterAndRankTerms,
  findSearchEnterTarget,
  matchesFilterCriteria,
} from "@/lib/dictionary-search";
import type {
  AlphabetLetter,
  GlossaryCategory,
  TechTag,
} from "@/types/glossary";

type StudioMode = "dictionary" | "flashcards" | "compare";

const MASTERED_KEY = "cyberwallah_mastered_v1";
const SAVED_KEY = "cyberwallah_saved_v1";
const STORAGE_EVENT = "cyberwallah-storage-update";

function subscribeToPopState(callback: () => void) {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

function getLetterFromUrl(): AlphabetLetter | null {
  const param = new URLSearchParams(window.location.search)
    .get("letter")
    ?.toUpperCase();
  if (param && ALPHABET.includes(param as AlphabetLetter)) {
    return param as AlphabetLetter;
  }
  return null;
}

function getQueryFromUrl(): string {
  return new URLSearchParams(window.location.search).get("q") ?? "";
}

function syncSearchParamsInUrl(updates: {
  q?: string;
  letter?: AlphabetLetter | "ALL";
}) {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  if (updates.q !== undefined) {
    if (updates.q.trim()) url.searchParams.set("q", updates.q);
    else url.searchParams.delete("q");
  }
  if (updates.letter !== undefined) {
    if (updates.letter === "ALL") url.searchParams.delete("letter");
    else url.searchParams.set("letter", updates.letter);
  }
  window.history.replaceState(null, "", url.toString());
}

function subscribeToStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function readSlugSetJson(key: string): string {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ?? "[]";
  } catch {
    return "[]";
  }
}

function toggleSlugInStorage(key: string, slug: string) {
  try {
    const current = new Set<string>(JSON.parse(readSlugSetJson(key)) as string[]);
    if (current.has(slug)) current.delete(slug);
    else current.add(slug);
    window.localStorage.setItem(key, JSON.stringify([...current]));
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // Ignore storage limits
  }
}

export function DictionaryExplorer() {
  const urlLetter = useSyncExternalStore(
    subscribeToPopState,
    getLetterFromUrl,
    () => null,
  );
  const urlQuery = useSyncExternalStore(
    subscribeToPopState,
    getQueryFromUrl,
    () => "",
  );

  const masteredRaw = useSyncExternalStore(
    subscribeToStorage,
    () => readSlugSetJson(MASTERED_KEY),
    () => "[]",
  );
  const savedRaw = useSyncExternalStore(
    subscribeToStorage,
    () => readSlugSetJson(SAVED_KEY),
    () => "[]",
  );

  const masteredSlugs = useMemo(
    () => new Set<string>(JSON.parse(masteredRaw) as string[]),
    [masteredRaw],
  );
  const savedSlugs = useMemo(
    () => new Set<string>(JSON.parse(savedRaw) as string[]),
    [savedRaw],
  );

  const [mode, setMode] = useState<StudioMode>("dictionary");
  const [overrideQuery, setOverrideQuery] = useState<string | null>(null);
  const query = overrideQuery ?? urlQuery;
  const [overrideLetter, setOverrideLetter] = useState<
    AlphabetLetter | "ALL" | null
  >(null);
  const selectedLetter: AlphabetLetter | "ALL" =
    overrideLetter ?? urlLetter ?? "ALL";

  const [selectedCategory, setSelectedCategory] = useState<
    GlossaryCategory | "ALL"
  >("ALL");
  const [selectedTech, setSelectedTech] = useState<TechTag | "ALL">("ALL");
  const [onlySaved, setOnlySaved] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [draftTech, setDraftTech] = useState<TechTag | "ALL">("ALL");
  const [draftCategory, setDraftCategory] = useState<GlossaryCategory | "ALL">("ALL");
  const [draftLetter, setDraftLetter] = useState<AlphabetLetter | "ALL">("ALL");
  const [selectedSlug, setSelectedSlug] = useState<string>("cia-triad");
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [pagination, setPagination] = useState<{ key: string; limit: number }>({
    key: "",
    limit: 30,
  });

  const searchInputRef = useRef<HTMLInputElement>(null);
  const firstCardButtonRef = useRef<HTMLButtonElement>(null);
  const detailPaneRef = useRef<HTMLDivElement>(null);
  const modalDialogRef = useRef<HTMLDivElement>(null);
  const lastFocusedTriggerRef = useRef<HTMLElement | null>(null);

  const updateQuery = useCallback((nextQuery: string) => {
    setOverrideQuery(nextQuery);
    syncSearchParamsInUrl({ q: nextQuery });
  }, []);

  const filteredTerms = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return filterAndRankTerms(GLOSSARY_TERMS, {
      normalizedQuery,
      letter: selectedLetter,
      category: selectedCategory,
      tech: selectedTech,
      onlySaved,
      savedSlugs,
    });
  }, [
    query,
    selectedLetter,
    selectedCategory,
    selectedTech,
    onlySaved,
    savedSlugs,
  ]);

  const exactEnterTarget = useMemo(
    () => findSearchEnterTarget(filteredTerms, query),
    [filteredTerms, query],
  );

  const draftMatchCount = useMemo(() => {
    if (!isFilterOpen) return filteredTerms.length;
    const normalizedQuery = query.trim().toLowerCase();
    let count = 0;
    for (const item of GLOSSARY_TERMS) {
      if (
        matchesFilterCriteria(item, {
          normalizedQuery,
          letter: draftLetter,
          category: draftCategory,
          tech: draftTech,
          onlySaved,
          savedSlugs,
        })
      ) {
        count += 1;
      }
    }
    return count;
  }, [
    isFilterOpen,
    filteredTerms.length,
    query,
    draftLetter,
    draftCategory,
    draftTech,
    onlySaved,
    savedSlugs,
  ]);

  const activeAdvancedFilterCount =
    (selectedTech !== "ALL" ? 1 : 0) +
    (selectedCategory !== "ALL" ? 1 : 0) +
    (selectedLetter !== "ALL" ? 1 : 0);

  const handleToggleFilters = () => {
    if (!isFilterOpen) {
      setDraftTech(selectedTech);
      setDraftCategory(selectedCategory);
      setDraftLetter(selectedLetter);
    }
    setIsFilterOpen((prev) => !prev);
  };

  const handleApplyFilters = () => {
    setSelectedTech(draftTech);
    setSelectedCategory(draftCategory);
    setOverrideLetter(draftLetter);
    setIsFilterOpen(false);
  };

  const handleResetDraftFilters = () => {
    setDraftTech("ALL");
    setDraftCategory("ALL");
    setDraftLetter("ALL");
  };

  const filterKey = `${query}|${selectedLetter}|${selectedCategory}|${selectedTech}|${onlySaved}`;
  const visibleLimit = pagination.key === filterKey ? pagination.limit : 30;
  const displayedTerms = useMemo(
    () => filteredTerms.slice(0, visibleLimit),
    [filteredTerms, visibleLimit],
  );

  const activeTerm = useMemo(() => {
    return (
      GLOSSARY_TERMS.find((t) => t.slug === selectedSlug) ??
      filteredTerms[0] ??
      GLOSSARY_TERMS[0]
    );
  }, [filteredTerms, selectedSlug]);

  const activeFilteredIndex = useMemo(() => {
    if (!activeTerm) return -1;
    return filteredTerms.findIndex((t) => t.slug === activeTerm.slug);
  }, [filteredTerms, activeTerm]);

  const prevFilteredTerm =
    activeFilteredIndex > 0 ? filteredTerms[activeFilteredIndex - 1] : null;
  const nextFilteredTerm =
    activeFilteredIndex >= 0 && activeFilteredIndex < filteredTerms.length - 1
      ? filteredTerms[activeFilteredIndex + 1]
      : null;

  const closeInspector = useCallback((restoreFocus = true) => {
    setIsInspectorOpen(false);
    if (restoreFocus) {
      const trigger = lastFocusedTriggerRef.current;
      window.requestAnimationFrame(() => {
        if (trigger && document.contains(trigger)) {
          trigger.focus({ preventScroll: true });
        }
      });
    }
  }, []);

  const handleSelectTerm = useCallback(
    (slug: string, openDrawer = true, triggerEl?: HTMLElement | null) => {
      if (openDrawer && !isInspectorOpen) {
        lastFocusedTriggerRef.current =
          triggerEl ??
          (document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null);
      }
      setSelectedSlug(slug);
      setMode("dictionary");
      if (openDrawer) {
        setIsInspectorOpen(true);
      }
      window.requestAnimationFrame(() => {
        detailPaneRef.current?.scrollTo({ top: 0, behavior: "instant" });
      });
    },
    [isInspectorOpen],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isInspectorOpen) {
        event.preventDefault();
        closeInspector(true);
        return;
      }

      if (
        !isInspectorOpen &&
        event.key === "ArrowDown" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        document.activeElement === searchInputRef.current &&
        mode === "dictionary" &&
        filteredTerms.length > 0
      ) {
        event.preventDefault();
        event.stopPropagation();
        const firstCard = firstCardButtonRef.current;
        if (firstCard) {
          firstCard.focus();
          firstCard.scrollIntoView({ block: "nearest" });
        }
        return;
      }

      if (isInspectorOpen && event.key === "Tab" && modalDialogRef.current) {
        const focusables = Array.from(
          modalDialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (
            active === first ||
            active === modalDialogRef.current ||
            !modalDialogRef.current.contains(active)
          ) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !modalDialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
        return;
      }

      if (isInspectorOpen && !event.metaKey && !event.ctrlKey && !event.altKey) {
        if (event.key === "ArrowLeft" && prevFilteredTerm) {
          event.preventDefault();
          handleSelectTerm(prevFilteredTerm.slug, true);
          return;
        }
        if (event.key === "ArrowRight" && nextFilteredTerm) {
          event.preventDefault();
          handleSelectTerm(nextFilteredTerm.slug, true);
          return;
        }
      }

      const isSlash =
        event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey;

      if (isSlash) {
        const target = event.target as HTMLElement | null;
        const tag = target?.tagName;
        if (
          tag !== "INPUT" &&
          tag !== "TEXTAREA" &&
          tag !== "SELECT" &&
          !target?.isContentEditable
        ) {
          event.preventDefault();
          if (isInspectorOpen) {
            closeInspector(false);
          }
          if (mode === "compare") {
            setMode("dictionary");
            window.requestAnimationFrame(() => searchInputRef.current?.focus());
          } else {
            searchInputRef.current?.focus();
          }
        }
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [
    isInspectorOpen,
    mode,
    prevFilteredTerm,
    nextFilteredTerm,
    closeInspector,
    handleSelectTerm,
    filteredTerms.length,
  ]);

  useEffect(() => {
    if (!isInspectorOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    modalDialogRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isInspectorOpen]);

  const letterCounts = useMemo(() => {
    const counts = new Map<AlphabetLetter, number>();
    for (const letter of ALPHABET) counts.set(letter, 0);
    for (const term of GLOSSARY_TERMS) {
      counts.set(term.letter, (counts.get(term.letter) ?? 0) + 1);
    }
    return counts;
  }, []);

  const resetFilters = () => {
    setOverrideQuery("");
    setOverrideLetter("ALL");
    syncSearchParamsInUrl({ q: "", letter: "ALL" });
    setSelectedCategory("ALL");
    setSelectedTech("ALL");
    setDraftLetter("ALL");
    setDraftCategory("ALL");
    setDraftTech("ALL");
    setOnlySaved(false);
    setIsFilterOpen(false);
    searchInputRef.current?.focus();
  };

  const handleOpenTermFromCompare = (slug: string) => {
    setOverrideQuery("");
    setOverrideLetter("ALL");
    syncSearchParamsInUrl({ q: "", letter: "ALL" });
    setSelectedCategory("ALL");
    setSelectedTech("ALL");
    setDraftLetter("ALL");
    setDraftCategory("ALL");
    setDraftTech("ALL");
    setOnlySaved(false);
    setIsFilterOpen(false);
    setSelectedSlug(slug);
    setMode("dictionary");
    setIsInspectorOpen(true);
  };

  return (
    <section
      id="dictionary-studio"
      aria-labelledby="dictionary-heading"
      className="w-full scroll-mt-6"
    >
      {/* Mode Switcher + Progress Pill */}
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div
          className="grid grid-cols-3 gap-1.5 rounded-xl border border-white/10 bg-[#080c15] p-1 sm:inline-flex sm:items-center sm:gap-2 sm:border-0 sm:bg-transparent sm:p-0"
          role="tablist"
          aria-label="Study modes"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "dictionary"}
            onClick={() => setMode("dictionary")}
            className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg px-2 py-2 font-sans text-xs transition sm:rounded-xl sm:px-3.5 sm:text-[13px] ${
              mode === "dictionary"
                ? "border border-cyan-400/45 bg-cyan-500/15 font-semibold text-cyan-200 shadow-sm shadow-cyan-500/10"
                : "border border-transparent bg-transparent font-medium text-slate-300 hover:bg-white/[0.05] hover:text-white sm:border-white/12 sm:bg-white/[0.04] sm:hover:border-white/25"
            }`}
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
            <span className="sm:hidden">Dictionary</span>
            <span className="hidden sm:inline">Dictionary Studio</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === "flashcards"}
            onClick={() => setMode("flashcards")}
            className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg px-2 py-2 font-sans text-xs transition sm:rounded-xl sm:px-3.5 sm:text-[13px] ${
              mode === "flashcards"
                ? "border border-cyan-400/45 bg-cyan-500/15 font-semibold text-cyan-200 shadow-sm shadow-cyan-500/10"
                : "border border-transparent bg-transparent font-medium text-slate-300 hover:bg-white/[0.05] hover:text-white sm:border-white/12 sm:bg-white/[0.04] sm:hover:border-white/25"
            }`}
          >
            <Layers className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
            <span className="sm:hidden">Flashcards</span>
            <span className="hidden sm:inline">Flashcard Revision</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === "compare"}
            onClick={() => setMode("compare")}
            className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg px-2 py-2 font-sans text-xs transition sm:rounded-xl sm:px-3.5 sm:text-[13px] ${
              mode === "compare"
                ? "border border-cyan-400/45 bg-cyan-500/15 font-semibold text-cyan-200 shadow-sm shadow-cyan-500/10"
                : "border border-transparent bg-transparent font-medium text-slate-300 hover:bg-white/[0.05] hover:text-white sm:border-white/12 sm:bg-white/[0.04] sm:hover:border-white/25"
            }`}
          >
            <Scale className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
            <span className="sm:hidden">Exam Traps</span>
            <span className="hidden sm:inline">Compare Exam Traps</span>
          </button>
        </div>

        {/* Quiet Mastery Metadata Pill */}
        <div className="ray-card-edge inline-flex items-center gap-3 px-3.5 py-2 text-[13px] text-slate-300">
          <span className="inline-flex items-center gap-1.5 text-white">
            <CheckCircle2
              className="h-3.5 w-3.5 text-[#59d499]"
              aria-hidden="true"
            />
            <span className="font-medium">{masteredSlugs.size}</span>
            <span className="text-slate-300">/ {GLOSSARY_TERMS.length} Mastered</span>
          </span>
          <span aria-hidden="true" className="text-slate-500">|</span>
          <span>
            Showing <strong className="font-medium text-white">{filteredTerms.length}</strong>
          </span>
        </div>
      </div>

      <h2 id="dictionary-heading" className="visually-hidden">
        Cyberwallah Interactive A–Z Dictionary Studio
      </h2>

      {/* Command Search & Filter Well */}
      {mode !== "compare" && (
        <div className="ray-card mb-6 p-4 sm:p-5">
          <search>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (exactEnterTarget) {
                  handleSelectTerm(
                    exactEnterTarget.slug,
                    true,
                    searchInputRef.current,
                  );
                }
              }}
              className="flex flex-col gap-3 lg:flex-row lg:items-center"
            >
              <div className="relative flex-1">
                <label htmlFor="dictionary-search" className="visually-hidden">
                  Search cybersecurity and networking terms
                </label>
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  id="dictionary-search"
                  name="q"
                  type="search"
                  value={query}
                  onChange={(e) => updateQuery(e.target.value)}
                  placeholder={`Search ${GLOSSARY_TERMS.length} terms (e.g. Shift-Left, Prompt Injection, IDOR, PAM, CIDR)`}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="search"
                  className="ray-input w-full appearance-none py-2.5 pr-9 pl-10 text-[15px] caret-white outline-none focus:outline-none focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      updateQuery("");
                      searchInputRef.current?.focus();
                    }}
                    aria-label="Clear search text"
                    className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#9c9c9d] hover:bg-[#1b1c1e] hover:text-white"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setOnlySaved((prev) => !prev)}
                  aria-pressed={onlySaved}
                  className={`inline-flex min-h-[42px] items-center gap-1.5 px-3.5 text-[13px] ${
                    onlySaved ? "ray-btn-mist" : "ray-btn-dark"
                  }`}
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${
                      onlySaved ? "text-[#454647]" : "text-[#ff3d8b]"
                    }`}
                    aria-hidden="true"
                  />
                  <span>Saved ({savedSlugs.size})</span>
                </button>

                <button
                  type="button"
                  onClick={handleToggleFilters}
                  aria-expanded={isFilterOpen}
                  aria-controls="dictionary-filters-panel"
                  className={`inline-flex min-h-[42px] items-center gap-1.5 px-3.5 text-[13px] ${
                    isFilterOpen || activeAdvancedFilterCount > 0
                      ? "ray-btn-mist"
                      : "ray-btn-dark"
                  }`}
                >
                  <SlidersHorizontal
                    className={`h-3.5 w-3.5 ${
                      isFilterOpen || activeAdvancedFilterCount > 0
                        ? "text-[#454647]"
                        : "text-[#22d3ee]"
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    Filters
                    {activeAdvancedFilterCount > 0
                      ? ` (${activeAdvancedFilterCount})`
                      : ""}
                  </span>
                </button>
              </div>
            </form>
          </search>

          {/* Compact Active Filter Summary Bar when Filter Panel is Closed */}
          {!isFilterOpen && activeAdvancedFilterCount > 0 && (
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#1b1c1e] pt-3 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[#9c9c9d]">Active filters:</span>
                {selectedTech !== "ALL" && (
                  <span className="rounded-[6px] border border-[#ff3d8b]/40 bg-[#2a1220] px-2.5 py-1 font-medium text-white">
                    Type: {selectedTech}
                  </span>
                )}
                {selectedCategory !== "ALL" && (
                  <span className="rounded-[6px] border border-[#22d3ee]/40 bg-[#0d242a] px-2.5 py-1 font-medium text-white">
                    Topic: {selectedCategory}
                  </span>
                )}
                {selectedLetter !== "ALL" && (
                  <span className="rounded-[6px] border border-[#ff3d8b]/40 bg-[#2a1220] px-2.5 py-1 font-sans font-medium text-white">
                    Letter: {selectedLetter}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedTech("ALL");
                  setSelectedCategory("ALL");
                  setOverrideLetter("ALL");
                }}
                className="text-xs font-medium text-[#22d3ee] hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}

          {/* Collapsible Full-Width Filter Panel (Apply via OK) */}
          {isFilterOpen && (
            <div
              id="dictionary-filters-panel"
              className="mt-4 w-full space-y-5 border-t border-[#1b1c1e] pt-4"
            >
              {/* Application Type Strip (Full-Width Stretch) */}
              <div role="group" aria-label="Filter by application type">
                <p className="mb-2 text-xs font-medium tracking-[0.04em] text-[#9c9c9d] uppercase">
                  Application Type
                </p>
                <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-9">
                  <button
                    type="button"
                    onClick={() => setDraftTech("ALL")}
                    aria-pressed={draftTech === "ALL"}
                    className={`min-h-[36px] w-full rounded-[7px] px-2.5 text-center text-[13px] font-medium transition-colors ${
                      draftTech === "ALL"
                        ? "bg-[#e6e6e6] text-[#454647]"
                        : "border border-[#242527] bg-[#111214] text-[#9c9c9d] hover:text-white"
                    }`}
                  >
                    All Types
                  </button>
                  {TECH_TAGS.map((tech) => {
                    const active = draftTech === tech;
                    return (
                      <button
                        key={tech}
                        type="button"
                        onClick={() => setDraftTech(tech)}
                        aria-pressed={active}
                        className={`min-h-[36px] w-full truncate rounded-[7px] px-2.5 text-center text-[13px] font-medium transition-colors ${
                          active
                            ? "bg-[#2a1220] text-white ring-1 ring-[#ff3d8b]/60"
                            : "border border-[#242527] bg-[#111214] text-[#9c9c9d] hover:text-white"
                        }`}
                      >
                        {tech}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Topic Strip (Full-Width Stretch) */}
              <div role="group" aria-label="Filter by security topic">
                <p className="mb-2 text-xs font-medium tracking-[0.04em] text-[#9c9c9d] uppercase">
                  Topic
                </p>
                <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                  <button
                    type="button"
                    onClick={() => setDraftCategory("ALL")}
                    aria-pressed={draftCategory === "ALL"}
                    className={`min-h-[36px] w-full rounded-[7px] px-2.5 text-center text-[13px] font-medium transition-colors ${
                      draftCategory === "ALL"
                        ? "bg-[#e6e6e6] text-[#454647]"
                        : "border border-[#242527] bg-[#111214] text-[#9c9c9d] hover:text-white"
                    }`}
                  >
                    All Topics
                  </button>
                  {GLOSSARY_CATEGORIES.map((category) => {
                    const active = draftCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setDraftCategory(category)}
                        aria-pressed={active}
                        className={`min-h-[36px] w-full truncate rounded-[7px] px-2.5 text-center text-[13px] font-medium transition-colors ${
                          active
                            ? "bg-[#0d242a] text-white ring-1 ring-[#22d3ee]/60"
                            : "border border-[#242527] bg-[#111214] text-[#9c9c9d] hover:text-white"
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* A–Z Alphabetical Strip (Full-Width Stretch) */}
              <div role="group" aria-label="Filter by starting letter A to Z">
                <p className="mb-2 text-xs font-medium tracking-[0.04em] text-[#9c9c9d] uppercase">
                  Alphabetical Order (A–Z)
                </p>
                <div className="grid w-full grid-cols-7 gap-1.5 sm:grid-cols-9 lg:grid-cols-[minmax(48px,auto)_repeat(26,minmax(0,1fr))]">
                  <button
                    type="button"
                    onClick={() => setDraftLetter("ALL")}
                    aria-pressed={draftLetter === "ALL"}
                    className={`min-h-[34px] w-full rounded-[6px] px-2 text-center text-xs font-medium transition-colors ${
                      draftLetter === "ALL"
                        ? "bg-[#e6e6e6] text-[#454647]"
                        : "border border-[#242527] bg-[#111214] text-[#9c9c9d] hover:text-white"
                    }`}
                  >
                    A–Z
                  </button>
                  {ALPHABET.map((letter) => {
                    const count = letterCounts.get(letter) ?? 0;
                    const active = draftLetter === letter;
                    return (
                      <button
                        key={letter}
                        type="button"
                        disabled={count === 0}
                        onClick={() => setDraftLetter(letter)}
                        aria-pressed={active}
                        title={`${letter} (${count} terms)`}
                        className={`inline-flex h-[34px] w-full items-center justify-center rounded-[6px] text-xs font-medium transition-colors disabled:opacity-40 ${
                          active
                            ? "bg-[#2a1220] text-white ring-1 ring-[#ff3d8b]/60"
                            : "border border-[#242527] bg-[#111214] text-[#9c9c9d] hover:text-white"
                        }`}
                      >
                        {letter}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Filter Actions Row (Reset / Preview / Cancel / OK) */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1b1c1e] pt-4">
                <div className="flex items-center gap-4 text-xs sm:text-sm">
                  <span className="text-[#9c9c9d]">
                    Preview:{" "}
                    <strong className="font-medium text-white">
                      {draftMatchCount}
                    </strong>{" "}
                    matching terms
                  </span>
                  <button
                    type="button"
                    onClick={handleResetDraftFilters}
                    className="text-xs font-medium text-[#9c9c9d] transition-colors hover:text-white"
                  >
                    Reset selection
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsFilterOpen(false)}
                    className="ray-btn-dark inline-flex min-h-[38px] items-center px-4 text-xs sm:text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleApplyFilters}
                    className="ray-btn-mist inline-flex min-h-[38px] items-center px-6 text-xs font-semibold sm:text-sm"
                  >
                    OK
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Mode Views */}
      {mode === "compare" ? (
        <CompareTraps onOpenTermSlug={handleOpenTermFromCompare} />
      ) : mode === "flashcards" ? (
        <FlashcardDeck
          terms={filteredTerms}
          masteredSlugs={masteredSlugs}
          onToggleMastered={(slug) => toggleSlugInStorage(MASTERED_KEY, slug)}
        />
      ) : filteredTerms.length === 0 ? (
        <div className="ray-card p-10 text-center">
          <p className="text-base font-medium text-white">No matching terms found</p>
          <p className="mt-1 text-sm text-[#9c9c9d]">
            Try another keyword (like &quot;RSA&quot;, &quot;IDOR&quot;, &quot;Passkeys&quot;, &quot;CIDR&quot;) or reset your filters.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="ray-btn-mist inline-flex min-h-[38px] items-center px-4 text-[13px]"
            >
              Reset all filters
            </button>
            <Link
              href={
                query.trim()
                  ? `/feedback?topic=${encodeURIComponent(query.trim())}`
                  : "/feedback"
              }
              className="ray-btn-dark inline-flex min-h-[38px] items-center gap-1.5 px-4 text-[13px] font-medium"
            >
              <span>Request this term</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : (
        /* Bento Card Matrix */
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9c9c9d] sm:text-sm">
            <span>
              Showing <strong className="font-medium text-white">{displayedTerms.length}</strong> of{" "}
              <strong className="font-medium text-white">{filteredTerms.length}</strong> matching terms
            </span>
            <span>
              {exactEnterTarget ? (
                <>
                  Press{" "}
                  <kbd className="rounded border border-[#2f3031] bg-[#111214] px-1.5 py-0.5 font-mono text-[11px] text-white">
                    Enter
                  </kbd>{" "}
                  to open{" "}
                  <strong className="font-medium text-[#22d3ee]">
                    {exactEnterTarget.term}
                  </strong>
                </>
              ) : (
                "Click any card to open a quick study popup"
              )}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {displayedTerms.map((item, index) => {
              const isSelected = activeTerm?.slug === item.slug && isInspectorOpen;
              const isMastered = masteredSlugs.has(item.slug);
              const isSaved = savedSlugs.has(item.slug);

              return (
                <article
                  key={item.slug}
                  className="ray-card group relative flex flex-col justify-between p-5 transition-all hover:-translate-y-0.5 hover:border-cyan-500/30 has-[>button:focus-visible]:outline-2 has-[>button:focus-visible]:outline-[#22d3ee]"
                  style={
                    isSelected
                      ? {
                          boxShadow:
                            "rgba(255,255,255,0.06) 0px 1px 0px 0px inset, rgba(255,61,139,0.5) 0px 0px 0px 1px, rgba(0,0,0,0.3) 0px -1px 0px 0px inset",
                        }
                      : undefined
                  }
                >
                  <button
                    ref={index === 0 ? firstCardButtonRef : undefined}
                    type="button"
                    onClick={(e) => handleSelectTerm(item.slug, true, e.currentTarget)}
                    aria-label={`Inspect ${item.term}`}
                    className="absolute inset-0 z-0 cursor-pointer rounded-[inherit] focus:outline-none"
                  />

                  <div className="pointer-events-none relative">
                    {/* Top Metadata & Quick Actions */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="ray-badge inline-flex h-6 w-6 items-center justify-center font-sans text-[11px] font-semibold tracking-wide text-white">
                          {item.letter}
                        </span>
                        <span className="rounded-[5px] border border-white/10 bg-white/[0.04] px-2 py-0.5 font-sans text-[11px] font-semibold tracking-wide text-[#d4d4d8]">
                          {item.category}
                        </span>
                        {item.owaspRef && (
                          <span className="rounded-[5px] border border-[#ff3d8b]/35 bg-[#2a1220]/70 px-2 py-0.5 font-sans text-[11px] font-semibold tracking-wide text-[#ff86b7]">
                            {item.owaspRef}
                          </span>
                        )}
                      </div>

                      <div className="pointer-events-auto relative z-10 flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => toggleSlugInStorage(SAVED_KEY, item.slug)}
                          aria-label={isSaved ? `Remove ${item.term} from saved` : `Save ${item.term}`}
                          aria-pressed={isSaved}
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-[7px] border transition-colors ${
                            isSaved
                              ? "border-[#ff3d8b]/50 bg-[#ff3d8b]/15 text-[#ff3d8b]"
                              : "border-[#242527] bg-[#111214] text-[#9c9c9d] hover:text-white"
                          }`}
                        >
                          <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleSlugInStorage(MASTERED_KEY, item.slug)}
                          aria-label={
                            isMastered ? `Unmark ${item.term} mastered` : `Mark ${item.term} mastered`
                          }
                          aria-pressed={isMastered}
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-[7px] border transition-colors ${
                            isMastered
                              ? "border-[#59d499]/50 bg-[#59d499]/15 text-[#59d499]"
                              : "border-[#242527] bg-[#111214] text-[#9c9c9d] hover:text-white"
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {/* Title & Acronym */}
                    <div className="mt-3.5">
                      <h3 className="text-lg font-medium tracking-tight text-white transition-colors group-hover:text-[#22d3ee]">
                        {item.term}
                      </h3>
                      {item.acronym && (
                        <p className="mt-0.5 font-sans text-[11px] font-semibold tracking-wide text-slate-400">
                          {item.acronym}
                        </p>
                      )}
                    </div>

                    {/* Plain English Definition Preview */}
                    <p className="mt-2.5 line-clamp-3 text-sm leading-[1.65] text-[#d4d4d8]">
                      <FormattedText text={item.plainEnglish} />
                    </p>
                  </div>

                  {/* Card Footer Pills + Open Trigger */}
                  <div className="pointer-events-none relative mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {item.diagramId && (
                        <span className="inline-flex items-center gap-1 rounded-[5px] border border-[#22d3ee]/30 bg-[#22d3ee]/10 px-2 py-0.5 font-sans text-[11px] font-semibold tracking-wide text-[#22d3ee]">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          Diagram
                        </span>
                      )}
                      {item.commandSnippet && (
                        <span className="inline-flex items-center gap-1 rounded-[5px] border border-white/10 bg-white/[0.04] px-2 py-0.5 font-sans text-[11px] font-semibold tracking-wide text-[#e6e6e6]">
                          <Terminal className="h-3 w-3 text-[#59d499]" aria-hidden="true" />
                          CLI
                        </span>
                      )}
                      {!item.diagramId && !item.commandSnippet && item.techTags?.[0] && (
                        <span className="rounded-[5px] border border-white/10 bg-white/[0.04] px-2 py-0.5 font-sans text-[11px] font-semibold tracking-wide text-slate-400">
                          {item.techTags[0]}
                        </span>
                      )}
                    </div>

                    <span className="inline-flex items-center gap-1 font-sans text-[11px] font-semibold tracking-wide text-slate-300 transition-colors group-hover:text-white">
                      <span>Quick View</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Load More Control */}
          {filteredTerms.length > visibleLimit && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() =>
                  setPagination({
                    key: filterKey,
                    limit: visibleLimit + 30,
                  })
                }
                className="ray-btn-mist inline-flex min-h-[40px] items-center gap-2 px-5 text-sm font-medium"
              >
                <span>
                  Load 30 More ({filteredTerms.length - visibleLimit} remaining)
                </span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Centered Scrollable Term Popup Modal */}
      {isInspectorOpen && activeTerm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div
            className="fixed inset-0 bg-[#060911]/80 backdrop-blur-sm"
            onClick={() => closeInspector(true)}
            aria-hidden="true"
          />

          <div
            ref={modalDialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeTerm.term} quick view`}
            className="relative z-10 flex max-h-[84vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0b101b] shadow-2xl outline-none"
          >
            {/* Sticky Popup Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#0b101b]/95 px-4 py-3 backdrop-blur-md sm:px-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!prevFilteredTerm}
                  onClick={() =>
                    prevFilteredTerm && handleSelectTerm(prevFilteredTerm.slug, true)
                  }
                  aria-label="Previous filtered term"
                  className="ray-btn-dark inline-flex min-h-[34px] items-center gap-1 px-2.5 text-xs disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Prev</span>
                </button>
                <button
                  type="button"
                  disabled={!nextFilteredTerm}
                  onClick={() =>
                    nextFilteredTerm && handleSelectTerm(nextFilteredTerm.slug, true)
                  }
                  aria-label="Next filtered term"
                  className="ray-btn-dark inline-flex min-h-[34px] items-center gap-1 px-2.5 text-xs disabled:opacity-40"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                {activeFilteredIndex >= 0 && (
                  <span className="ml-1 font-sans text-[11px] font-semibold tracking-wide text-slate-400">
                    {activeFilteredIndex + 1} / {filteredTerms.length}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <CopyLinkButton
                  url={getDictionaryTermHref(activeTerm.slug)}
                  className="min-h-[34px] px-3 text-xs"
                />
                <Link
                  href={getDictionaryTermHref(activeTerm.slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ray-btn-dark inline-flex min-h-[34px] items-center gap-1.5 px-3 text-xs"
                >
                  <span>Open in New Page</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => closeInspector(true)}
                  aria-label="Close popup"
                  className="ray-btn-mist inline-flex min-h-[34px] items-center gap-1 px-3 text-xs font-medium"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            {/* Scrollable Popup Body */}
            <div
              ref={detailPaneRef}
              className="min-w-0 flex-1 overflow-y-auto p-5 sm:p-6"
            >
              <TermDetailContent
                term={activeTerm}
                isMastered={masteredSlugs.has(activeTerm.slug)}
                isBookmarked={savedSlugs.has(activeTerm.slug)}
                onToggleMastered={(slug) =>
                  toggleSlugInStorage(MASTERED_KEY, slug)
                }
                onToggleBookmark={(slug) =>
                  toggleSlugInStorage(SAVED_KEY, slug)
                }
                onSelectRelatedSlug={(slug) => handleSelectTerm(slug, true)}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
