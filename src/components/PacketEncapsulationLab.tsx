"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Layers, Radio, RotateCcw } from "lucide-react";

type PhysicalMedium = "wifi" | "ethernet" | "fiber";

interface EncapStage {
  id: string;
  step: number;
  layerName: string;
  pduName: string;
  summary: string;
  addedHeader: string;
  hexPreview: string;
}

const STAGES: EncapStage[] = [
  {
    id: "app",
    step: 1,
    layerName: "Application Layer",
    pduName: "HTTP Payload (Data)",
    summary:
      "fetch(\"https://api.example.com/profile\") becomes raw HTTP request bytes in memory.",
    addedHeader: "GET /profile HTTP/1.1 | Host: api.example.com",
    hexPreview: "47 45 54 20 2f 70 72 6f 66 69 6c 65 20 fe 12 00 0a ...",
  },
  {
    id: "tcp",
    step: 2,
    layerName: "Transport Layer",
    pduName: "TCP Segment",
    summary:
      "The OS wraps the HTTP bytes with Source Port 3000 and Destination Port 443 (HTTPS) plus sequence numbers.",
    addedHeader: "[Src Port 3000 | Dest Port 443 | Seq 101 | ACK]",
    hexPreview: "0b b8 01 bb 00 00 00 65 | 47 45 54 20 2f 70 72 6f 66 ...",
  },
  {
    id: "ip",
    step: 3,
    layerName: "Network Layer",
    pduName: "IP Packet",
    summary:
      "IP stamps Source IP (192.168.1.3) and Destination IP (10.0.0.1, resolved via DNS) so routers know the destination.",
    addedHeader: "[Src IP 192.168.1.3 | Dest IP 10.0.0.1 | TTL 64]",
    hexPreview: "45 00 00 54 c0 a8 01 03 0a 00 00 01 | 0b b8 01 bb | 47 45 ...",
  },
  {
    id: "mac",
    step: 4,
    layerName: "Data Link Layer",
    pduName: "Ethernet / Wi-Fi Frame",
    summary:
      "Your network card adds local MAC addresses for the next hop (your Gateway) and an error-check trailer (FCS).",
    addedHeader: "[Src MAC 00:1a:2b:3c:4d:5e | Dest MAC f4:8e:38:19:01:50] ... [FCS]",
    hexPreview: "f4 8e 38 19 01 50 00 1a 2b 3c 4d 5e 08 00 | 45 00 ... | 9a 4c",
  },
  {
    id: "bits",
    step: 5,
    layerName: "Physical Layer",
    pduName: "Raw Bits on the Wire",
    summary:
      "The entire frame turns into raw 1s and 0s transmitted as Wi-Fi radio waves, copper voltage, or fiber-optic light.",
    addedHeader: "1001000111001010110100100110111010001010...",
    hexPreview: "10010001 11001010 11010010 01101110 10001010 11100101 ...",
  },
];

const MEDIUM_META: Record<
  PhysicalMedium,
  { label: string; detail: string }
> = {
  wifi: {
    label: "Wi-Fi Radio Waves",
    detail: "Modulated 2.4 GHz / 5 GHz / 6 GHz radio signals carrying 1s and 0s through the air.",
  },
  ethernet: {
    label: "Ethernet Copper Voltage",
    detail: "Rapid electrical voltage shifts pulsing across twisted-pair Cat6 copper wires.",
  },
  fiber: {
    label: "Fiber-Optic Light",
    detail: "Microsecond laser light pulses bouncing down ultra-pure glass fibers across cities and oceans.",
  },
};

export function PacketEncapsulationLab() {
  const [stageIndex, setStageIndex] = useState(0);
  const [medium, setMedium] = useState<PhysicalMedium>("wifi");

  const active = STAGES[stageIndex] ?? STAGES[0];

  return (
    <section
      aria-label="Interactive Packet Encapsulation Lab"
      className="ray-card ray-card-edge p-5 sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#22d3ee]">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interactive Encapsulation Visualizer</span>
          </p>
          <h2 className="mt-1 text-base font-semibold leading-relaxed text-white">
            Watch{" "}
            <code className="break-all rounded bg-white/5 px-2 py-0.5 font-mono text-xs sm:text-sm">
              fetch(&quot;https://api.example.com/profile&quot;)
            </code>{" "}
            Get Wrapped
          </h2>
        </div>

        <div className="grid w-full grid-cols-2 items-center gap-2 sm:flex sm:w-auto">
          <button
            type="button"
            onClick={() => setStageIndex((i) => Math.max(0, i - 1))}
            disabled={stageIndex === 0}
            className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-0"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Prev
          </button>
          <button
            type="button"
            onClick={() => setStageIndex((i) => Math.min(STAGES.length - 1, i + 1))}
            disabled={stageIndex >= STAGES.length - 1}
            className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-0"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          {stageIndex > 0 && (
            <button
              type="button"
              aria-label="Reset encapsulation steps"
              onClick={() => setStageIndex(0)}
              className="col-span-2 inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-xs text-[#9c9c9d] hover:text-white sm:col-span-1 sm:min-h-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="sm:hidden">Reset Steps</span>
            </button>
          )}
        </div>
      </div>

      {/* Step Selector Pills */}
      <div className="mt-4 flex gap-2 overflow-x-auto pb-1 md:grid md:grid-cols-5">
        {STAGES.map((stage, idx) => {
          const isCurrent = idx === stageIndex;
          const isIncluded = idx <= stageIndex;
          return (
            <button
              key={stage.id}
              type="button"
              aria-pressed={isCurrent}
              onClick={() => setStageIndex(idx)}
              className={`min-w-[134px] shrink-0 cursor-pointer rounded-xl border p-2.5 text-left transition-all md:min-w-0 ${
                isCurrent
                  ? "border-[#22d3ee]/70 bg-[#22d3ee]/12 text-white"
                  : isIncluded
                    ? "border-[#22d3ee]/25 bg-[#0b0c0e] text-[#d4d4d8] hover:border-[#22d3ee]/45"
                    : "border-white/10 bg-[#090a0c] text-[#9c9c9d] hover:border-white/25 hover:text-white"
              }`}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#67e8f9]">
                Step {stage.step}
              </span>
              <p className="mt-0.5 text-xs font-semibold leading-snug">
                {stage.pduName}
              </p>
            </button>
          );
        })}
      </div>

      {/* Nested Envelope Stack */}
      <div
        style={{ fontVariantLigatures: "none" }}
        className="mt-4 overflow-x-auto rounded-xl border border-[#1b1c1e] bg-[#090a0c] p-4 font-mono text-xs"
      >
        <div className="min-w-[520px] space-y-2">
          {stageIndex >= 3 && (
            <div className="rounded-lg border border-[#a855f7]/45 bg-[#a855f7]/10 p-2.5 text-[#e9d5ff]">
              <span className="font-semibold text-[#d8b4fe]">L2 Ethernet Frame Header:</span>{" "}
              [Src MAC 00:1a:2b:3c:4d:5e | Dest MAC f4:8e:38:19:01:50]
            </div>
          )}
          {stageIndex >= 2 && (
            <div className="rounded-lg border border-[#59d499]/45 bg-[#59d499]/10 p-2.5 text-[#bbf7d0]">
              <span className="font-semibold text-[#59d499]">L3 IP Packet Header:</span>{" "}
              [Src IP 192.168.1.3 | Dest IP 10.0.0.1 | TTL 64]
            </div>
          )}
          {stageIndex >= 1 && (
            <div className="rounded-lg border border-[#22d3ee]/45 bg-[#22d3ee]/10 p-2.5 text-[#cffafe]">
              <span className="font-semibold text-[#22d3ee]">L4 TCP Segment Header:</span>{" "}
              [Src Port 3000 | Dest Port 443 | Seq 101]
            </div>
          )}
          <div className="rounded-lg border border-[#ff3d8b]/45 bg-[#ff3d8b]/10 p-2.5 text-[#fbcfe8]">
            <span className="font-semibold text-[#ff86b7]">L7 HTTP Payload Bytes:</span>{" "}
            GET /profile HTTP/1.1 → <span className="text-white">fe 12 00 0a 47 45 54 ...</span>
          </div>
          {stageIndex >= 3 && (
            <div className="rounded-lg border border-[#a855f7]/35 bg-[#a855f7]/5 px-2.5 py-1.5 text-[#d8b4fe]">
              L2 Trailer: [FCS Checksum 9a4c]
            </div>
          )}
          {stageIndex >= 4 && (
            <div className="rounded-lg border border-amber-400/40 bg-amber-400/10 p-2.5 text-amber-200">
              <span className="font-semibold text-amber-300">L1 Physical Wire Stream:</span>{" "}
              10010001110010101101001001101110...
            </div>
          )}
        </div>
      </div>

      {/* Active Layer Explanation + Hex Readout */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-[#1b1c1e] bg-[#0b0c0e] p-4">
          <p className="text-xs font-medium text-[#22d3ee]">
            {active.layerName} · {active.pduName}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#d4d4d8]">
            {active.summary}
          </p>
        </div>
        <div
          style={{ fontVariantLigatures: "none" }}
          className="rounded-xl border border-[#1b1c1e] bg-[#0b0c0e] p-4 font-mono text-xs"
        >
          <p className="font-sans text-xs font-medium text-[#9c9c9d]">
            Wire / Byte Preview
          </p>
          <p className="mt-1.5 break-all text-[#67e8f9]">{active.hexPreview}</p>
        </div>
      </div>

      {/* Physical Medium Switcher (especially relevant on step 5) */}
      <div className="mt-4 rounded-xl border border-[#1b1c1e] bg-[#0b0c0e] p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white">
            <Radio className="h-3.5 w-3.5 text-[#59d499]" aria-hidden="true" />
            Physical Medium
          </span>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(MEDIUM_META) as PhysicalMedium[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setMedium(key)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  medium === key
                    ? "bg-[#59d499]/20 text-[#59d499] ring-1 ring-[#59d499]/40"
                    : "bg-white/[0.04] text-[#9c9c9d] hover:text-white"
                }`}
              >
                {MEDIUM_META[key].label}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-[#9c9c9d]">
          {MEDIUM_META[medium].detail}
        </p>
      </div>
    </section>
  );
}
