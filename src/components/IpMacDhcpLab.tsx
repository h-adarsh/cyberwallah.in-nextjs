"use client";

import { useState } from "react";
import { Cpu, Network, Play, RotateCcw, ShieldAlert } from "lucide-react";

const IP_PRESETS = [
  { label: "192.168.1.4 (Laptop)", octets: [192, 168, 1, 4] },
  { label: "192.168.1.1 (Router)", octets: [192, 168, 1, 1] },
  { label: "10.0.0.1 (API Server)", octets: [10, 0, 0, 1] },
];

const BIT_WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];

const DORA_STEPS = [
  {
    step: "1. Discover",
    actor: "Laptop (0.0.0.0) → Broadcast (255.255.255.255)",
    message: "\"I just joined Wi-Fi with MAC 00:1a:2b:3c:4d:5e. Is there a DHCP server here?\"",
  },
  {
    step: "2. Offer",
    actor: "Router (192.168.1.1) → Laptop",
    message: "\"I can offer you 192.168.1.4 with Subnet Mask 255.255.255.0 (/24) for 24 hours.\"",
  },
  {
    step: "3. Request",
    actor: "Laptop → Broadcast (255.255.255.255)",
    message: "\"Thanks 192.168.1.1! I accept the lease for 192.168.1.4.\"",
  },
  {
    step: "4. Acknowledge (ACK)",
    actor: "Router (192.168.1.1) → Laptop",
    message:
      "\"Lease confirmed: IP = 192.168.1.4/24 · Default Gateway = 192.168.1.1 · DNS = 1.1.1.1\"",
  },
];

export function IpMacDhcpLab() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [selectedOctet, setSelectedOctet] = useState(0);
  const [macSpoofed, setMacSpoofed] = useState(false);
  const [doraStep, setDoraStep] = useState<number>(0);

  const activePreset = IP_PRESETS[presetIdx] ?? IP_PRESETS[0];
  const octetVal = activePreset.octets[selectedOctet] ?? 192;
  const octetBits = octetVal.toString(2).padStart(8, "0").split("");
  const fullBinary = activePreset.octets
    .map((n) => n.toString(2).padStart(8, "0"))
    .join(".");

  const activeMac = macSpoofed
    ? { oui: "de:ad:be", nic: "ef:12:34", label: "Spoofed Software MAC" }
    : { oui: "00:1a:2b", nic: "3c:4d:5e", label: "Factory Hardware MAC" };

  return (
    <section
      aria-label="Interactive IPv4, MAC and DHCP Lab"
      className="ray-card ray-card-edge space-y-6 p-5 sm:p-6"
    >
      {/* Part 1: IPv4 Octet-to-Binary Inspector */}
      <div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-medium text-[#22d3ee]">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Interactive IPv4, MAC &amp; DHCP Lab</span>
            </p>
            <h2 className="mt-1 text-base font-semibold text-white">
              1. Click Any Octet to Inspect Its 8 Binary Bits (32 Bits Total)
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {IP_PRESETS.map((preset, idx) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setPresetIdx(idx)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                  presetIdx === idx
                    ? "border-[#22d3ee]/50 bg-[#22d3ee]/15 text-[#67e8f9]"
                    : "border-white/10 bg-white/[0.04] text-[#9c9c9d] hover:text-white"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{ fontVariantLigatures: "none" }}
          className="mt-4 flex flex-wrap items-center gap-2 font-mono"
        >
          {activePreset.octets.map((num, idx) => {
            const isSelected = idx === selectedOctet;
            return (
              <div key={`${idx}-${num}`} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedOctet(idx)}
                  aria-pressed={isSelected}
                  className={`min-w-[68px] rounded-xl border px-3 py-2 text-center transition-all ${
                    isSelected
                      ? "border-[#22d3ee]/70 bg-[#22d3ee]/15 text-white shadow-[0_0_18px_rgba(34,211,238,0.18)]"
                      : "border-white/15 bg-[#090a0c] text-[#d4d4d8] hover:border-white/30"
                  }`}
                >
                  <span className="block text-[10px] text-[#9c9c9d]">
                    Octet {idx + 1}
                  </span>
                  <span className="text-base font-semibold">{num}</span>
                </button>
                {idx < 3 && <span className="text-lg text-[#52525b]">.</span>}
              </div>
            );
          })}
        </div>

        {/* Bit Weight Grid */}
        <div
          style={{ fontVariantLigatures: "none" }}
          className="mt-3 overflow-x-auto rounded-xl border border-[#1b1c1e] bg-[#090a0c] p-4 font-mono text-xs"
        >
          <div className="grid min-w-[340px] grid-cols-8 gap-1.5 text-center">
            {BIT_WEIGHTS.map((weight, idx) => {
              const bit = octetBits[idx] ?? "0";
              const isOne = bit === "1";
              return (
                <div
                  key={weight}
                  className={`rounded-lg border p-2 ${
                    isOne
                      ? "border-[#59d499]/45 bg-[#59d499]/12 text-[#d1fae5]"
                      : "border-white/10 bg-[#0b0c0e] text-[#6a6b6c]"
                  }`}
                >
                  <span className="block text-[10px] opacity-80">{weight}</span>
                  <span className="mt-0.5 block text-sm font-semibold">{bit}</span>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-[#9c9c9d]">
            <span className="text-white">Full 32-bit IPv4:</span>{" "}
            <span className="text-[#67e8f9]">{fullBinary}</span>
          </p>
        </div>
      </div>

      {/* Part 2: 48-Bit MAC Address Split */}
      <div className="border-t border-white/10 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-white">
            2. 48-Bit MAC Split: 24-Bit OUI (Vendor) + 24-Bit NIC ID
          </h3>
          <button
            type="button"
            onClick={() => setMacSpoofed((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              macSpoofed
                ? "border-[#ff3d8b]/50 bg-[#ff3d8b]/15 text-[#ff86b7]"
                : "border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.08]"
            }`}
          >
            <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {macSpoofed ? "Restore Hardware MAC" : "Simulate MAC Spoof"}
            </span>
          </button>
        </div>

        <div
          style={{ fontVariantLigatures: "none" }}
          className="mt-3 grid gap-3 sm:grid-cols-2"
        >
          <div className="rounded-xl border border-[#22d3ee]/30 bg-[#22d3ee]/[0.06] p-3.5 font-mono">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.05em] text-[#67e8f9]">
              First 24 Bits (3 Bytes) · OUI Vendor Prefix
            </p>
            <p className="mt-1 text-lg font-semibold text-white">{activeMac.oui}</p>
            <p className="mt-1 font-sans text-xs text-[#b4b4b8]">
              {macSpoofed
                ? "Fake vendor bytes set in software—bypasses naive MAC allowlists."
                : "Identifies the hardware manufacturer (Organizationally Unique Identifier)."}
            </p>
          </div>

          <div className="rounded-xl border border-[#a855f7]/30 bg-[#a855f7]/[0.06] p-3.5 font-mono">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.05em] text-[#d8b4fe]">
              Last 24 Bits (3 Bytes) · NIC Interface ID
            </p>
            <p className="mt-1 text-lg font-semibold text-white">{activeMac.nic}</p>
            <p className="mt-1 font-sans text-xs text-[#b4b4b8]">
              {activeMac.label}: {activeMac.oui}:{activeMac.nic} (48 bits = 6 bytes).
            </p>
          </div>
        </div>
      </div>

      {/* Part 3: DHCP Lease Simulator */}
      <div className="border-t border-white/10 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="flex items-center gap-1.5 text-sm font-semibold text-white">
            <Network className="h-4 w-4 text-[#59d499]" aria-hidden="true" />
            <span>3. Router DHCP Lease Simulator (192.168.1.1)</span>
          </h3>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setDoraStep((s) => (s + 1) % DORA_STEPS.length)
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#59d499]/40 bg-[#59d499]/15 px-3 py-1.5 text-xs font-medium text-[#59d499] transition-colors hover:bg-[#59d499]/25"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {doraStep < DORA_STEPS.length - 1
                  ? `Next Step (${doraStep + 2}/4)`
                  : "Replay DORA"}
              </span>
            </button>
            {doraStep > 0 && (
              <button
                type="button"
                aria-label="Reset DHCP simulator"
                onClick={() => setDoraStep(0)}
                className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-[#9c9c9d] hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-4">
          {DORA_STEPS.map((item, idx) => {
            const isCurrent = idx === doraStep;
            const isDone = idx <= doraStep;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setDoraStep(idx)}
                className={`rounded-xl border p-3 text-left transition-all ${
                  isCurrent
                    ? "border-[#59d499]/70 bg-[#59d499]/12 text-white"
                    : isDone
                      ? "border-[#59d499]/25 bg-[#0b0c0e] text-[#d4d4d8]"
                      : "border-white/10 bg-[#090a0c] text-[#9c9c9d]"
                }`}
              >
                <p className="font-mono text-xs font-semibold text-[#59d499]">
                  {item.step}
                </p>
                <p className="mt-1 text-[11px] leading-snug">{item.actor}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-3 rounded-xl border border-[#1b1c1e] bg-[#090a0c] p-3.5 text-sm text-[#e4e4e7]">
          <span className="font-mono text-xs font-semibold text-[#59d499]">
            {DORA_STEPS[doraStep].step}:{" "}
          </span>
          {DORA_STEPS[doraStep].message}
        </div>
      </div>
    </section>
  );
}
