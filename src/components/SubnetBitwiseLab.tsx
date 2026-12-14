"use client";

import { useState } from "react";
import { Calculator, GitBranch } from "lucide-react";

type CidrChoice = 24 | 16;

function parseIpv4(input: string): number[] | null {
  const parts = input.trim().split(".");
  if (parts.length !== 4) return null;
  const nums = parts.map((p) => {
    if (!/^\d+$/.test(p)) return NaN;
    return Number(p);
  });
  if (nums.some((n) => Number.isNaN(n) || n < 0 || n > 255)) return null;
  return nums;
}

function toBinOctets(octets: number[]): string[] {
  return octets.map((n) => n.toString(2).padStart(8, "0"));
}

const PRESETS = [
  {
    label: "192.168.1.3 vs 10.0.0.1 (/24)",
    src: "192.168.1.3",
    dst: "10.0.0.1",
    cidr: 24 as CidrChoice,
  },
  {
    label: "192.168.1.3 vs 192.168.1.42 (/24)",
    src: "192.168.1.3",
    dst: "192.168.1.42",
    cidr: 24 as CidrChoice,
  },
  {
    label: "10.12.0.5 vs 10.12.88.9 (/16)",
    src: "10.12.0.5",
    dst: "10.12.88.9",
    cidr: 16 as CidrChoice,
  },
];

export function SubnetBitwiseLab() {
  const [srcIp, setSrcIp] = useState("192.168.1.3");
  const [dstIp, setDstIp] = useState("10.0.0.1");
  const [cidr, setCidr] = useState<CidrChoice>(24);

  const maskOctets = cidr === 24 ? [255, 255, 255, 0] : [255, 255, 0, 0];
  const maskBin = toBinOctets(maskOctets);

  const parsedSrc = parseIpv4(srcIp);
  const parsedDst = parseIpv4(dstIp);

  const srcNet = parsedSrc
    ? parsedSrc.map((o, i) => o & maskOctets[i])
    : null;
  const dstNet = parsedDst
    ? parsedDst.map((o, i) => o & maskOctets[i])
    : null;

  const sameSubnet =
    srcNet && dstNet ? srcNet.every((val, idx) => val === dstNet[idx]) : null;

  return (
    <section
      aria-label="Interactive Subnet and Bitwise AND Calculator"
      className="ray-card ray-card-edge p-5 sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#22d3ee]">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interactive Bitwise AND Lab</span>
          </p>
          <h2 className="mt-1 text-base font-semibold text-white">
            Local LAN vs. Default Gateway Decision Simulator
          </h2>
        </div>

        <div className="inline-flex w-fit rounded-lg border border-white/10 bg-[#090a0c] p-1">
          {([24, 16] as CidrChoice[]).map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setCidr(val)}
              className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                cidr === val
                  ? "bg-[#22d3ee]/20 text-[#67e8f9] ring-1 ring-[#22d3ee]/40"
                  : "text-[#9c9c9d] hover:text-white"
              }`}
            >
              /{val} ({val === 24 ? "255.255.255.0" : "255.255.0.0"})
            </button>
          ))}
        </div>
      </div>

      {/* Presets */}
      <div className="mt-4 flex flex-wrap gap-2">
        {PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => {
              setSrcIp(preset.src);
              setDstIp(preset.dst);
              setCidr(preset.cidr);
            }}
            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-[#d4d4d8] transition-colors hover:border-[#22d3ee]/40 hover:text-white"
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* IP Inputs */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-medium text-[#9c9c9d]">
            Source IP (Your Laptop)
          </span>
          <input
            type="text"
            value={srcIp}
            onChange={(e) => setSrcIp(e.target.value)}
            placeholder="192.168.1.3"
            className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#090a0c] px-3 py-2 font-mono text-sm text-white focus:border-[#22d3ee] focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-xs font-medium text-[#9c9c9d]">
            Target IP (Server / Peer)
          </span>
          <input
            type="text"
            value={dstIp}
            onChange={(e) => setDstIp(e.target.value)}
            placeholder="10.0.0.1"
            className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#090a0c] px-3 py-2 font-mono text-sm text-white focus:border-[#22d3ee] focus:outline-none"
          />
        </label>
      </div>

      {/* Binary Breakdown */}
      {parsedSrc && parsedDst && srcNet && dstNet ? (
        <div className="mt-4 space-y-3">
          <div
            style={{ fontVariantLigatures: "none" }}
            className="grid gap-3 overflow-x-auto lg:grid-cols-2"
          >
            <div className="rounded-xl border border-[#1b1c1e] bg-[#090a0c] p-4 font-mono text-xs">
              <p className="font-sans text-xs font-semibold text-[#67e8f9]">
                Source Bitwise AND
              </p>
              <div className="mt-2 space-y-1 text-[#d4d4d8]">
                <p>IP   : {toBinOctets(parsedSrc).join(".")} ({srcIp.trim()})</p>
                <p>Mask : {maskBin.join(".")} (/{cidr})</p>
                <p className="border-t border-white/10 pt-1 font-semibold text-[#59d499]">
                  AND  : {toBinOctets(srcNet).join(".")} ({srcNet.join(".")})
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#1b1c1e] bg-[#090a0c] p-4 font-mono text-xs">
              <p className="font-sans text-xs font-semibold text-[#ff86b7]">
                Target Bitwise AND
              </p>
              <div className="mt-2 space-y-1 text-[#d4d4d8]">
                <p>IP   : {toBinOctets(parsedDst).join(".")} ({dstIp.trim()})</p>
                <p>Mask : {maskBin.join(".")} (/{cidr})</p>
                <p className="border-t border-white/10 pt-1 font-semibold text-[#ff86b7]">
                  AND  : {toBinOctets(dstNet).join(".")} ({dstNet.join(".")})
                </p>
              </div>
            </div>
          </div>

          <div
            className={`rounded-xl border p-4 text-sm ${
              sameSubnet
                ? "border-[#59d499]/35 bg-[#59d499]/10 text-[#d1fae5]"
                : "border-[#ff3d8b]/35 bg-[#ff3d8b]/10 text-[#fce7f3]"
            }`}
          >
            <p className="flex items-center gap-2 font-semibold">
              <GitBranch className="h-4 w-4 shrink-0" aria-hidden="true" />
              {sameSubnet
                ? `Same Subnet (${srcNet.join(".")}/${cidr}) → Direct Local ARP`
                : `Different Subnets (${srcNet.join(".")} vs ${dstNet.join(".")}) → Route via Default Gateway`}
            </p>
            <p className="mt-1 text-xs leading-relaxed opacity-90">
              {sameSubnet
                ? `Both Network IDs match (${srcNet.join(".")}). Your OS broadcasts an ARP Request directly for ${dstIp.trim()}'s MAC address on the local LAN.`
                : `Network IDs do not match. Your OS cannot ARP for ${dstIp.trim()} directly—so it wraps the packet in an Ethernet Frame addressed to your Default Gateway's MAC.`}
            </p>
          </div>
        </div>
      ) : (
        <p className="mt-4 rounded-xl border border-amber-400/30 bg-amber-400/10 p-3 text-xs text-amber-200">
          Enter valid IPv4 addresses with four octets from 0 to 255 (example: 192.168.1.3).
        </p>
      )}
    </section>
  );
}
