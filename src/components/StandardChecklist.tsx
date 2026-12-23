"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { ChecklistItem } from "@/data/standards";

const STORAGE_KEY = "cyberwallah_standard_checklist_v1";
const listeners = new Set<() => void>();

function subscribe(callback: () => void): () => void {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "{}";
  } catch {
    return "{}";
  }
}

function getServerSnapshot(): string {
  return "{}";
}

function parseStore(raw: string): Record<string, string[]> {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    return parsed as Record<string, string[]>;
  } catch {
    return {};
  }
}

function writeStore(next: Record<string, string[]>): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private-mode restrictions.
  }
  for (const listener of listeners) {
    listener();
  }
}

interface StandardChecklistProps {
  standardSlug: string;
  standardName: string;
  standardCode: string;
  latestVersion: string;
  items: ChecklistItem[];
}

export default function StandardChecklist({
  standardSlug,
  standardName,
  standardCode,
  latestVersion,
  items,
}: StandardChecklistProps) {
  const rawStore = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const checkedIds = useMemo(() => {
    const store = parseStore(rawStore);
    const saved = Array.isArray(store[standardSlug]) ? store[standardSlug] : [];
    const validSet = new Set(items.map((item) => item.id));
    return new Set(saved.filter((id) => validSet.has(id)));
  }, [rawStore, standardSlug, items]);

  const completedCount = checkedIds.size;
  const totalCount = items.length;
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  function toggleItem(itemId: string) {
    const current = parseStore(getSnapshot());
    const nextIds = new Set(Array.isArray(current[standardSlug]) ? current[standardSlug] : []);
    if (nextIds.has(itemId)) {
      nextIds.delete(itemId);
    } else {
      nextIds.add(itemId);
    }
    writeStore({
      ...current,
      [standardSlug]: Array.from(nextIds),
    });
  }

  function resetChecklist() {
    const current = parseStore(getSnapshot());
    if (!(standardSlug in current)) return;
    const next = { ...current };
    delete next[standardSlug];
    writeStore(next);
  }

  function exportMarkdown() {
    const lines = [
      `# ${standardName} (${standardCode}) — Implementation Readiness Checklist`,
      `Version: ${latestVersion}`,
      `Progress: ${completedCount} / ${totalCount} steps completed (${percentage}%)`,
      "",
      ...items.map((item) => {
        const mark = checkedIds.has(item.id) ? "x" : " ";
        return `- [${mark}] **${item.step}** — ${item.detail}`;
      }),
      "",
      "Exported from Cyberwallah (https://cyberwallah.in/standards)",
    ];

    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${standardSlug}-readiness-checklist.md`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <section
      id="checklist"
      aria-labelledby="checklist-heading"
      className="ray-card-edge relative overflow-hidden p-5 sm:p-6"
    >
      <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            Interactive Readiness Checklist
          </p>
          <h2 id="checklist-heading" className="mt-1 font-sans text-base font-medium text-white sm:text-lg">
            How It Is Implemented Step by Step
          </h2>
          <p className="mt-1 font-sans text-xs text-slate-400">
            Check off steps as you study or audit a project. Progress saves locally in your browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportMarkdown}
            className="inline-flex min-h-[40px] items-center rounded-xl bg-gradient-to-r from-cyan-400 to-sky-500 px-3.5 py-2 font-sans text-xs font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
          >
            Download Checklist (.md)
          </button>
          <button
            type="button"
            onClick={resetChecklist}
            disabled={completedCount === 0}
            className="inline-flex min-h-[40px] items-center rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 font-sans text-xs font-medium text-slate-200 transition hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-45"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Progress summary bar */}
      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between font-sans text-xs">
          <span className="font-medium text-slate-300 tabular-nums">
            <span className="font-semibold text-emerald-300">{completedCount}</span> of{" "}
            <span className="font-semibold text-white">{totalCount}</span> steps checked
          </span>
          <span className="font-medium text-slate-400 tabular-nums">{percentage}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#15171a]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#22d3ee] to-[#59d499] transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Interactive checklist items */}
      <ul className="mt-5 space-y-2.5">
        {items.map((item, idx) => {
          const isChecked = checkedIds.has(item.id);
          return (
            <li key={item.id}>
              <label
                className={`flex cursor-pointer items-start gap-3.5 rounded-[8px] border p-3.5 transition ${
                  isChecked
                    ? "border-[#59d499]/40 bg-[#59d499]/[0.06]"
                    : "border-[#1b1c1e] bg-[#0b0c0e] hover:border-[#2f3031]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleItem(item.id)}
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-[#3f4144] bg-[#0c0e11] accent-[#59d499]"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-sans text-[11px] font-medium tabular-nums text-slate-400">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-sm font-semibold ${
                        isChecked ? "text-[#9ae6b4] line-through decoration-[#59d499]/60" : "text-white"
                      }`}
                    >
                      {item.step}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#9c9c9d]">{item.detail}</p>
                </div>
              </label>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
