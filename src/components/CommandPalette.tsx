"use client";

import {
  ArrowRight,
  CornerDownLeft,
  Loader2,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { SearchCategory, SearchIndexItem } from "@/lib/search-types";

const CATEGORIES: ("All" | SearchCategory)[] = [
  "All",
  "Basics",
  "Dictionary",
  "Lessons",
  "OWASP",
  "ASVS",
  "Cases",
  "Standards",
  "Diagrams",
  "Uncovered",
  "Roadmaps",
];

const POPULAR_STARTERS: SearchIndexItem[] = [
  {
    id: "pop-how-data-travels",
    title: "How Data Travels",
    subtitle:
      "Follow a message from tapping Send through Wi-Fi routers and undersea cables.",
    category: "Basics",
    href: "/basics/networks/how-data-travels",
    badge: "Networks 1.1",
  },
  {
    id: "pop-bola-idor",
    title: "Broken Object Level Authorization (BOLA / IDOR)",
    subtitle:
      "What happens when changing an ID in a URL exposes someone else's account.",
    category: "Dictionary",
    href: "/dictionary/bola-idor",
    badge: "API1 · Web Security",
  },
  {
    id: "pop-litellm",
    title: "LiteLLM PyPI & Docker Hub Supply Chain Compromise",
    subtitle:
      "How a poisoned package version harvested developer & CI secrets globally.",
    category: "Cases",
    href: "/cases/litellm-pypi-supply-chain",
    badge: "Breach Case",
  },
  {
    id: "pop-dpdpa",
    title: "DPDPA: Foundations & The 4 Characters",
    subtitle:
      "Meet Principal, Fiduciary, Processor & Consent Manager under India's privacy law.",
    category: "Basics",
    href: "/basics/dpdpa/foundations-and-characters",
    badge: "DPDPA 1",
  },
  {
    id: "pop-asvs-hub",
    title: "OWASP ASVS v5.0.0 Hub",
    subtitle:
      "345 application security controls across V1–V17 with L1/L2/L3 checklist.",
    category: "ASVS",
    href: "/owasp/asvs",
    badge: "ASVS v5.0",
  },
  {
    id: "pop-asvs-crypto",
    title: "Appendix C & D Crypto Table",
    subtitle:
      "Approved vs Disallowed ciphers, hashes & KDFs (AES-GCM, argon2id, MD5).",
    category: "ASVS",
    href: "/owasp/asvs/crypto",
    badge: "Crypto",
  },
];

const CATEGORY_PRIORITY: Record<SearchCategory, number> = {
  Basics: 8,
  Cases: 7,
  OWASP: 6,
  Dictionary: 5,
  Standards: 4,
  Lessons: 3,
  Diagrams: 2,
  Uncovered: 6,
  Roadmaps: 6,
  ASVS: 1,
};

let cachedIndex: SearchIndexItem[] | null = null;
let inflightFetch: Promise<SearchIndexItem[]> | null = null;

async function loadSearchIndex(): Promise<SearchIndexItem[]> {
  if (cachedIndex) return cachedIndex;
  if (!inflightFetch) {
    inflightFetch = fetch("/search-index.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<SearchIndexItem[]>;
      })
      .then((data) => {
        cachedIndex = data;
        return data;
      })
      .finally(() => {
        inflightFetch = null;
      });
  }
  return inflightFetch;
}

function rankSearchItem(
  item: SearchIndexItem,
  q: string,
  tokens: string[],
): number {
  const titleLower = item.title.toLowerCase();
  const badgeLower = (item.badge ?? "").toLowerCase();
  const keywordsLower = (item.keywords ?? "").toLowerCase();
  const subtitleLower = item.subtitle.toLowerCase();
  const combined = `${titleLower} ${badgeLower} ${keywordsLower} ${subtitleLower} ${item.category.toLowerCase()}`;

  for (const tok of tokens) {
    if (!combined.includes(tok)) return -1;
  }

  let score = 0;

  // Exact identifier / code / control ID match (e.g. A01, v5.0.0-1.2.5, 1.2.5)
  const idShort = item.id.replace(/^asvs-req-/, "").toLowerCase();
  if (
    badgeLower === q ||
    idShort === q ||
    keywordsLower.split(/\s+/).includes(q)
  ) {
    score += 1000;
  } else if (titleLower === q) {
    score += 850;
  } else if (titleLower.startsWith(q) || badgeLower.startsWith(q)) {
    score += 550;
  } else if (titleLower.includes(q)) {
    score += 360;
  } else if (keywordsLower.includes(q)) {
    score += 240;
  } else if (subtitleLower.includes(q)) {
    score += 120;
  }

  for (const tok of tokens) {
    if (titleLower.includes(tok)) score += 35;
    else if (badgeLower.includes(tok) || keywordsLower.includes(tok)) score += 20;
    else if (subtitleLower.includes(tok)) score += 8;
  }

  // Prefer hubs slightly on broad matches and readable guides over fine controls unless ID matched
  if (item.badge === "Hub") score += 15;
  score += CATEGORY_PRIORITY[item.category] ?? 0;

  return score;
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | SearchCategory>("All");
  const [items, setItems] = useState<SearchIndexItem[] | null>(() => cachedIndex);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const ensureIndexLoaded = useCallback(() => {
    if (cachedIndex) {
      setItems(cachedIndex);
      setError(false);
      return;
    }
    setLoading(true);
    setError(false);
    loadSearchIndex()
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  const openPalette = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      openerRef.current = document.activeElement;
    }
    setOpen(true);
    setActiveIndex(0);
    ensureIndexLoaded();
  }, [ensureIndexLoaded]);

  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setCategory("All");
    window.requestAnimationFrame(() => {
      openerRef.current?.focus();
    });
  }, []);

  // Global keyboard shortcuts (Cmd+K, Ctrl+K, '/', and custom cw:open-search event)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) {
          closePalette();
        } else {
          openPalette();
        }
        return;
      }

      if (
        !open &&
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey
      ) {
        const target = event.target as HTMLElement | null;
        const tag = target?.tagName;
        if (
          tag === "INPUT" ||
          tag === "TEXTAREA" ||
          tag === "SELECT" ||
          target?.isContentEditable
        ) {
          return;
        }
        // Do not hijack '/' when another dialog (e.g., ImageLightbox) is active
        if (document.querySelector('[role="dialog"]')) {
          return;
        }
        event.preventDefault();
        openPalette();
      }
    };

    const onCustomOpen = () => {
      openPalette();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("cw:open-search", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("cw:open-search", onCustomOpen);
    };
  }, [open, openPalette, closePalette]);

  // Body scroll lock & initial input focus while open
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const { results, totalMatches } = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      const baseList = items && category !== "All"
        ? items.filter((item) => item.category === category).slice(0, 12)
        : category === "All"
          ? POPULAR_STARTERS
          : POPULAR_STARTERS.filter((item) => item.category === category);
      return { results: baseList, totalMatches: baseList.length };
    }

    if (!items) {
      return { results: [] as SearchIndexItem[], totalMatches: 0 };
    }

    const tokens = trimmed.split(/\s+/).filter(Boolean);
    const scored: { item: SearchIndexItem; score: number }[] = [];

    for (const item of items) {
      if (category !== "All" && item.category !== category) continue;
      const score = rankSearchItem(item, trimmed, tokens);
      if (score >= 0) {
        scored.push({ item, score });
      }
    }

    scored.sort(
      (a, b) => b.score - a.score || a.item.title.length - b.item.title.length,
    );

    return {
      results: scored.slice(0, 40).map((s) => s.item),
      totalMatches: scored.length,
    };
  }, [items, query, category]);

  const clampedIndex =
    results.length === 0 ? -1 : Math.min(activeIndex, results.length - 1);

  useEffect(() => {
    if (!open || clampedIndex < 0) return;
    optionRefs.current[clampedIndex]?.scrollIntoView({ block: "nearest" });
  }, [open, clampedIndex]);

  const navigateTo = useCallback(
    (item: SearchIndexItem) => {
      setOpen(false);
      setQuery("");
      setCategory("All");
      router.push(item.href);
    },
    [router],
  );

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closePalette();
      return;
    }

    if (event.key === "ArrowDown") {
      if (results.length === 0) return;
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
      return;
    }

    if (event.key === "ArrowUp") {
      if (results.length === 0) return;
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      return;
    }

    if (event.key === "Enter" && clampedIndex >= 0 && results[clampedIndex]) {
      event.preventDefault();
      navigateTo(results[clampedIndex]);
    }
  };

  if (!open) return null;

  const isPopularMode = query.trim().length === 0 && category === "All";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Cyberwallah"
      onKeyDown={handleDialogKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closePalette();
        }
      }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#04070f]/80 px-3 pt-14 pb-6 backdrop-blur-md sm:px-6 sm:pt-20"
    >
      <div className="flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0b101b] shadow-2xl shadow-black/70">
        {/* Search Input Header */}
        <div className="flex items-center gap-2.5 border-b border-white/[0.08] px-4 py-3">
          <Search
            className="h-4 w-4 shrink-0 text-cyan-300"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-expanded="true"
            aria-controls="cw-search-results"
            aria-autocomplete="list"
            aria-activedescendant={
              clampedIndex >= 0 ? `cw-search-opt-${clampedIndex}` : undefined
            }
            aria-label="Search lessons, terms, OWASP, ASVS controls, cases, standards, and diagrams"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search terms, A01, v5.0.0-1.2.5, DPDPA, argon2id, cases…"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            className="w-full appearance-none bg-transparent font-sans text-sm text-white placeholder:text-slate-400 focus:outline-none sm:text-[15px] [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveIndex(0);
                inputRef.current?.focus();
              }}
              aria-label="Clear search query"
              className="inline-flex h-8 min-w-[32px] items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={closePalette}
            aria-label="Close search palette"
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 font-sans text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
          >
            <span>Esc</span>
          </button>
        </div>

        {/* Category Filter Pills */}
        <div
          aria-label="Filter search results by section"
          className="flex items-center gap-1.5 overflow-x-auto border-b border-white/[0.08] bg-[#080c15] px-4 py-2.5"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setCategory(cat);
                  setActiveIndex(0);
                }}
                className={`inline-flex min-h-[36px] shrink-0 items-center whitespace-nowrap rounded-lg px-3 py-1 font-sans text-xs font-medium transition ${
                  active
                    ? "bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/45"
                    : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Results List */}
        <div
          id="cw-search-results"
          role="listbox"
          aria-label="Search results"
          className="flex-1 overflow-y-auto p-2.5 sm:p-3"
        >
          {loading && !items ? (
            <div className="flex items-center justify-center gap-2.5 py-12 font-sans text-sm text-slate-300">
              <Loader2 className="h-4 w-4 animate-spin text-cyan-300" aria-hidden="true" />
              <span>Loading search index…</span>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
              <p className="font-sans text-sm text-slate-300">
                Could not load the search index.
              </p>
              <button
                type="button"
                onClick={ensureIndexLoaded}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-4 font-sans text-xs font-semibold text-white transition hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Retry</span>
              </button>
            </div>
          ) : results.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-sans text-sm font-medium text-slate-200">
                No matches found for &ldquo;{query.trim()}&rdquo;
              </p>
              <p className="mt-1 font-sans text-xs text-slate-400">
                Try another keyword, switch category to All, or search an ID like A01 or v5.0.0-1.2.5.
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              <p className="flex items-center justify-between px-2.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  {isPopularMode && (
                    <Sparkles className="h-3 w-3 text-cyan-300" aria-hidden="true" />
                  )}
                  <span>
                    {isPopularMode
                      ? "Popular Starting Points"
                      : totalMatches > results.length
                        ? `Showing top ${results.length} of ${totalMatches} matches`
                        : `${totalMatches} ${totalMatches === 1 ? "result" : "results"}`}
                  </span>
                </span>
                {items && (
                  <span className="font-normal normal-case tracking-normal text-slate-400">
                    {items.length} indexed items
                  </span>
                )}
              </p>

              {results.map((item, idx) => {
                const selected = idx === clampedIndex;
                return (
                  <button
                    key={item.id}
                    id={`cw-search-opt-${idx}`}
                    ref={(el) => {
                      optionRefs.current[idx] = el;
                    }}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => navigateTo(item)}
                    className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                      selected
                        ? "bg-cyan-500/15 ring-1 ring-cyan-400/40"
                        : "hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-0.5 font-sans text-[11px] font-semibold text-cyan-300">
                          {item.category}
                        </span>
                        {item.badge && item.badge !== "Hub" && (
                          <span className="font-sans text-[11px] font-medium text-slate-300">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 line-clamp-1 font-sans text-sm font-semibold text-white">
                        {item.title}
                      </p>
                      <p className="mt-0.5 line-clamp-1 font-sans text-xs text-slate-300">
                        {item.subtitle}
                      </p>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        selected
                          ? "translate-x-0.5 text-cyan-300"
                          : "text-slate-400"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Hints */}
        <div className="hidden items-center justify-between border-t border-white/[0.08] bg-[#080c15] px-4 py-2 font-sans text-[11px] text-slate-400 sm:flex">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <kbd className="rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-200">
                ↑↓
              </kbd>
              <span>Navigate</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <kbd className="inline-flex items-center rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-200">
                <CornerDownLeft className="h-2.5 w-2.5" aria-hidden="true" />
              </kbd>
              <span>Open</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <kbd className="rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-200">
                Esc
              </kbd>
              <span>Close</span>
            </span>
          </div>
          <span>Press / anywhere to search</span>
        </div>
      </div>
    </div>
  );
}
