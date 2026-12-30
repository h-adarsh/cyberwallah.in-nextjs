"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";

const PREVIEW_FLOWS = [
  {
    id: "upi",
    tag: "UPI",
    label: "Phone → NPCI → Bank",
    summary: "Scan a QR, encrypt PIN on-device, and route through NPCI.",
    href: "/security-uncovered/how-upi-works",
    ctaLabel: "Explore UPI",
  },
  {
    id: "waf",
    tag: "WAF",
    label: "Edge → CRS → Origin",
    summary: "Inspect HTTP payloads at the edge before traffic hits your app.",
    href: "/security-uncovered/how-waf-works",
    ctaLabel: "Explore WAF",
  },
  {
    id: "mcp",
    tag: "MCP",
    label: "LLM → Gate → Tool",
    summary: "Gate tool calls with least privilege, HITL approval, and sandboxing.",
    href: "/security-uncovered/how-ai-agents-work",
    ctaLabel: "Explore AI & MCP",
  },
] as const;

export function HeroFlowPreview() {
  const [activeId, setActiveId] = useState<(typeof PREVIEW_FLOWS)[number]["id"]>("upi");
  const active = PREVIEW_FLOWS.find((f) => f.id === activeId) ?? PREVIEW_FLOWS[0];

  return (
    <div className="flex w-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0b101b] p-4 shadow-2xl shadow-black/40 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Live Architecture Preview
        </span>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
          3 Flagship Flows
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {PREVIEW_FLOWS.map((item) => {
          const isSelected = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveId(item.id)}
              className={`flex min-h-[58px] min-w-0 flex-col justify-between rounded-xl border p-2.5 text-left transition ${
                isSelected
                  ? "border-cyan-400/70 bg-cyan-500/15 ring-1 ring-cyan-400/30"
                  : "border-white/10 bg-[#060911]/90 hover:border-white/25"
              }`}
            >
              <span className="font-mono text-xs font-bold text-cyan-300">
                {item.tag}
              </span>
              <span className="mt-1 font-sans text-[11px] leading-snug text-slate-200 lg:whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-3 font-sans text-xs">
        <span className="text-slate-300">{active.summary}</span>
        <Link
          href={active.href}
          className="inline-flex min-h-[32px] shrink-0 items-center gap-1 font-semibold text-cyan-300 transition hover:text-white"
        >
          <span>{active.ctaLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
