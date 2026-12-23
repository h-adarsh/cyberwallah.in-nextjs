"use client";

import { Search } from "lucide-react";
import { useSyncExternalStore } from "react";
import { secondaryCtaClass } from "@/lib/ui-tokens";

const subscribeNoop = () => () => {};
const getShortcutSnapshot = () => {
  const isMac =
    typeof navigator !== "undefined" &&
    /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform || navigator.userAgent);
  return isMac ? "⌘K" : "Ctrl K";
};
const getShortcutServerSnapshot = () => "Ctrl K";

export function OpenSearchButton({
  className = "",
}: {
  className?: string;
}) {
  const shortcutLabel = useSyncExternalStore(
    subscribeNoop,
    getShortcutSnapshot,
    getShortcutServerSnapshot,
  );

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("cw:open-search"))}
      className={secondaryCtaClass(className)}
    >
      <Search className="h-4 w-4 text-cyan-300" aria-hidden="true" />
      <span>Search Site</span>
      <kbd className="rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11px] font-medium text-slate-300">
        {shortcutLabel}
      </kbd>
    </button>
  );
}
