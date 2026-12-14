"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, List } from "lucide-react";
import Link from "next/link";
import { CURRICULUM_MODULES } from "@/data/curriculum";

interface LessonSwitcherProps {
  currentSlug: string;
  currentNumber: string;
}

export function LessonSwitcher({
  currentSlug,
  currentNumber,
}: LessonSwitcherProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="inline-flex min-h-[34px] items-center gap-2 rounded-lg border border-white/15 bg-[#090a0c] px-3 py-1.5 text-xs font-medium text-[#e4e4e7] transition-colors hover:border-[#22d3ee]/45 hover:text-white"
      >
        <List className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />
        <span>
          Lesson Switcher · <span className="tabular-nums">{currentNumber}</span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#9c9c9d] transition-transform ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Jump to any lesson"
          className="absolute left-0 z-40 mt-2 max-h-[70vh] w-[calc(100vw-2rem)] overflow-y-auto rounded-xl border border-white/15 bg-[#0b0c0f]/95 p-2 shadow-2xl backdrop-blur-md sm:left-auto sm:right-0 sm:w-96"
        >
          {CURRICULUM_MODULES.map((mod, idx) => (
            <div
              key={mod.id}
              className={idx > 0 ? "mt-2 border-t border-white/10 pt-2" : ""}
            >
              <p
                className={`px-2.5 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.06em] ${
                  idx === 0 ? "text-[#22d3ee]" : "text-[#ff86b7]"
                }`}
              >
                Module {idx + 1} · {mod.title}
              </p>
              <ul className="space-y-0.5">
                {mod.lessons.map((item) => {
                  const isCurrent = item.slug === currentSlug;
                  return (
                    <li key={item.slug} role="none">
                      <Link
                        role="menuitem"
                        href={`/learn/${item.slug}`}
                        onClick={() => setOpen(false)}
                        className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs transition-colors ${
                          isCurrent
                            ? "bg-[#22d3ee]/15 font-medium text-[#67e8f9]"
                            : "text-[#d4d4d8] hover:bg-white/[0.06] hover:text-white"
                        }`}
                      >
                        <span className="flex min-w-0 items-start gap-2">
                          <span className="mt-0.5 shrink-0 font-sans text-xs font-medium tabular-nums text-[#8e9094]">
                            {item.number}
                          </span>
                          <span className="line-clamp-2 text-left leading-snug">
                            {item.title}
                          </span>
                        </span>
                        {isCurrent && (
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#22d3ee]" aria-hidden="true" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
