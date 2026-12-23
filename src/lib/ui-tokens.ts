export type UiAccent = "cyan" | "indigo" | "amber";

export const PAGE_CONTAINER = {
  hub: "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-16",
  detail: "mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-16",
} as const;

export const SURFACES = {
  primaryCard: "rounded-2xl border border-white/10 bg-[#0b101b]/90 backdrop-blur-xl",
  primaryCardHover:
    "rounded-2xl border border-white/10 bg-[#0b101b]/90 backdrop-blur-xl transition-colors hover:border-white/20",
  nestedCard: "rounded-xl border border-white/[0.08] bg-white/[0.025]",
  divider: "border-white/[0.08]",
} as const;

export const CALLOUT_TONES = {
  cyan: "rounded-xl border border-cyan-500/25 bg-cyan-500/10",
  emerald: "rounded-xl border border-emerald-500/25 bg-emerald-500/10",
  amber: "rounded-xl border border-amber-500/25 bg-amber-500/10",
  indigo: "rounded-xl border border-indigo-500/25 bg-indigo-500/10",
  rose: "rounded-xl border border-rose-500/25 bg-rose-500/10",
} as const;

export const EYEBROW_PILL: Record<UiAccent, string> = {
  cyan: "inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider text-cyan-300",
  indigo:
    "inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider text-indigo-300",
  amber:
    "inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider text-amber-300",
};

export const PRIMARY_CTA_GRADIENT: Record<UiAccent, string> = {
  cyan: "bg-gradient-to-r from-cyan-400 to-sky-500 text-slate-950 shadow-lg shadow-cyan-500/20",
  indigo:
    "bg-gradient-to-r from-indigo-400 to-violet-400 text-slate-950 shadow-lg shadow-violet-500/20",
  amber:
    "bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-lg shadow-amber-500/20",
};

export function primaryCtaClass(accent: UiAccent = "cyan", extra = ""): string {
  return `inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl px-4 sm:px-5 font-sans text-sm font-semibold transition hover:brightness-110 ${PRIMARY_CTA_GRADIENT[accent]} ${extra}`.trim();
}

export function secondaryCtaClass(extra = ""): string {
  return `inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 font-sans text-sm font-medium text-slate-100 transition hover:border-white/25 hover:bg-white/[0.08] ${extra}`.trim();
}

export const PREV_NEXT_CARD_CLASS =
  "group flex flex-col justify-between rounded-xl border border-white/10 bg-[#0b101b] p-4 transition-colors hover:border-white/20";
