"use client";

import { useSyncExternalStore } from "react";
import { CheckCircle2, Circle } from "lucide-react";

const STORAGE_KEY = "cw-uncovered-progress-v1";
const LOCAL_EVENT = "cw-uncovered-progress-change";
const EMPTY_RAW = "[]";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LOCAL_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LOCAL_EVENT, callback);
  };
}

function getSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_RAW;
  } catch {
    return EMPTY_RAW;
  }
}

function getServerSnapshot(): string {
  return EMPTY_RAW;
}

export function UncoveredCompletionToggle({ slug }: { slug: string }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  let completed = false;
  try {
    const parsed = JSON.parse(raw) as string[];
    completed = Array.isArray(parsed) && parsed.includes(slug);
  } catch {
    completed = false;
  }

  const toggle = () => {
    try {
      const current = new Set<string>(JSON.parse(getSnapshot()) as string[]);
      if (current.has(slug)) current.delete(slug);
      else current.add(slug);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...current]));
      window.dispatchEvent(new Event(LOCAL_EVENT));
    } catch {
      // Ignore storage limits
    }
  };

  return (
    <button
      type="button"
      aria-pressed={completed}
      onClick={toggle}
      className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 font-sans text-xs font-semibold transition ${
        completed
          ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/20"
          : "border-white/12 bg-white/[0.04] text-slate-200 hover:border-cyan-400/50 hover:text-white"
      }`}
    >
      {completed ? (
        <CheckCircle2 className="h-4 w-4 text-emerald-300" aria-hidden="true" />
      ) : (
        <Circle className="h-4 w-4 text-slate-400" aria-hidden="true" />
      )}
      <span>{completed ? "Completed" : "Mark Guide Complete"}</span>
    </button>
  );
}
