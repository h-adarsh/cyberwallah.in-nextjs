"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, GitFork, RotateCcw } from "lucide-react";

type RoutingScenarioId = "lan" | "cross-subnet" | "internet-nat";

interface RoutingHop {
  node: string;
  srcIp: string;
  dstIp: string;
  srcMac: string;
  dstMac: string;
  note: string;
}

const SCENARIOS: Record<
  RoutingScenarioId,
  { label: string; summary: string; hops: RoutingHop[] }
> = {
  lan: {
    label: "1. Same LAN (A → D)",
    summary:
      "Both 10.0.0.3 and 10.0.0.5 live in Network 1. Switch learns MACs via ARP broadcast, then unicasts straight to Port D.",
    hops: [
      {
        node: "Laptop A (10.0.0.3)",
        srcIp: "10.0.0.3",
        dstIp: "10.0.0.5",
        srcMac: "MAC(A)",
        dstMac: "ff:ff:ff:ff:ff:ff (ARP Broadcast)",
        note: "Subnet mask confirms 10.0.0.5 is local. A broadcasts an ARP Request to find D's MAC.",
      },
      {
        node: "Switch (Layer 2)",
        srcIp: "10.0.0.3",
        dstIp: "10.0.0.5",
        srcMac: "MAC(D)",
        dstMac: "MAC(A)",
        note: "D caches A's MAC from the request and unicasts its ARP Reply. Switch delivers it only to Port A.",
      },
      {
        node: "Switch → Laptop D (10.0.0.5)",
        srcIp: "10.0.0.3",
        dstIp: "10.0.0.5",
        srcMac: "MAC(A)",
        dstMac: "MAC(D)",
        note: "A saves D's MAC in its ARP table and sends the frame; Switch forwards directly to Port D.",
      },
    ],
  },
  "cross-subnet": {
    label: "2. Two Subnets (C → X)",
    summary:
      "192.168.1.5 is in Network 2. Destination IP never changes, while MAC addresses rewrite at the Router.",
    hops: [
      {
        node: "Laptop C (10.0.0.4) → Switch",
        srcIp: "10.0.0.4",
        dstIp: "192.168.1.5",
        srcMac: "MAC(C)",
        dstMac: "MAC(Router 10.0.0.1)",
        note: "Subnet check fails! C ARPs for Default Gateway 10.0.0.1 and addresses the Frame to Router's MAC.",
      },
      {
        node: "Router (10.0.0.1 | 192.168.1.1)",
        srcIp: "10.0.0.4",
        dstIp: "192.168.1.5",
        srcMac: "MAC(Router 192.168.1.1)",
        dstMac: "ff:ff:ff:ff:ff:ff (ARP for X)",
        note: "Router strips C's Frame, inspects Dest IP 192.168.1.5 (Network 2), and ARPs for X's MAC.",
      },
      {
        node: "Router → Laptop X (192.168.1.5)",
        srcIp: "10.0.0.4",
        dstIp: "192.168.1.5",
        srcMac: "MAC(Router 192.168.1.1)",
        dstMac: "MAC(X)",
        note: "Router stamps X's MAC onto a fresh Frame and delivers. Notice Dest IP stayed 192.168.1.5!",
      },
    ],
  },
  "internet-nat": {
    label: "3. Internet + NAT (C → AWS EC2)",
    summary:
      "Private IP 10.0.0.4 cannot route on the internet. Home Router applies NAT (23.4.5.6:54362) and ISP routers hop by hop to EC2 (3.4.5.6).",
    hops: [
      {
        node: "Laptop C (10.0.0.4) → Home Router",
        srcIp: "10.0.0.4:3000 (Private)",
        dstIp: "3.4.5.6:443",
        srcMac: "MAC(C)",
        dstMac: "MAC(Home Router)",
        note: "C pulls Home Router's MAC straight from its cached ARP table and forwards the frame.",
      },
      {
        node: "Home Router (NAT) → ISP Router P",
        srcIp: "23.4.5.6:54362 (Public NAT)",
        dstIp: "3.4.5.6:443",
        srcMac: "MAC(Home Router)",
        dstMac: "MAC(ISP Router P)",
        note: "NAT swaps Private IP 10.0.0.4:3000 → Public IP 23.4.5.6:54362 and saves the mapping!",
      },
      {
        node: "ISP Router P → ISP Router Q → AWS Router",
        srcIp: "23.4.5.6:54362",
        dstIp: "3.4.5.6:443",
        srcMac: "MAC(Router P / Q)",
        dstMac: "MAC(AWS Router)",
        note: "Each internet router keeps IPs intact, updates Source/Dest MAC for the next hop, and forwards.",
      },
      {
        node: "AWS Router → EC2 Instance (3.4.5.6)",
        srcIp: "23.4.5.6:54362",
        dstIp: "3.4.5.6:443",
        srcMac: "MAC(AWS Router)",
        dstMac: "MAC(EC2)",
        note: "AWS Router ARPs locally for EC2 and delivers. Reply goes to 23.4.5.6:54362 → NAT returns to 10.0.0.4:3000.",
      },
    ],
  },
};

export function RoutingNatLab() {
  const [scenarioId, setScenarioId] = useState<RoutingScenarioId>("lan");
  const [hopIndex, setHopIndex] = useState(0);

  const scenario = SCENARIOS[scenarioId];
  const hop = scenario.hops[hopIndex] ?? scenario.hops[0];

  return (
    <section
      aria-label="Interactive Multi-Hop Routing and NAT Simulator"
      className="ray-card ray-card-edge p-5 sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#22d3ee]">
            <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interactive Routing &amp; NAT Hop Tracer</span>
          </p>
          <h2 className="mt-1 text-base font-semibold text-white">
            Watch What Changes (MAC &amp; NAT) vs. What Stays Fixed (Dest IP)
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(SCENARIOS) as RoutingScenarioId[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setScenarioId(key);
                setHopIndex(0);
              }}
              className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                scenarioId === key
                  ? "border-[#22d3ee]/60 bg-[#22d3ee]/15 text-[#67e8f9]"
                  : "border-white/10 bg-white/[0.04] text-[#9c9c9d] hover:text-white"
              }`}
            >
              {SCENARIOS[key].label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-[#b4b4b8]">
        {scenario.summary}
      </p>

      {/* Hop Step Buttons */}
      <div className="mt-4 grid gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {scenario.hops.map((item, idx) => (
          <button
            key={item.node}
            type="button"
            onClick={() => setHopIndex(idx)}
            className={`rounded-xl border p-3 text-left transition-all ${
              idx === hopIndex
                ? "border-[#ff3d8b]/70 bg-[#ff3d8b]/12 text-white"
                : idx < hopIndex
                  ? "border-[#22d3ee]/30 bg-[#0b0c0e] text-[#d4d4d8]"
                  : "border-white/10 bg-[#090a0c] text-[#9c9c9d]"
            }`}
          >
            <span className="font-mono text-[10px] uppercase text-[#67e8f9]">
              Hop {idx + 1}
            </span>
            <p className="mt-0.5 text-xs font-semibold leading-snug">{item.node}</p>
          </button>
        ))}
      </div>

      {/* Packet & Frame Inspector */}
      <div
        style={{ fontVariantLigatures: "none" }}
        className="mt-4 grid gap-3 sm:grid-cols-2"
      >
        <div className="rounded-xl border border-[#59d499]/30 bg-[#59d499]/[0.06] p-4 font-mono text-xs">
          <p className="font-sans text-xs font-semibold text-[#59d499]">
            Layer 3 IP Packet (Routing)
          </p>
          <p className="mt-2 text-[#d4d4d8]">
            Src IP  : <span className="text-white">{hop.srcIp}</span>
          </p>
          <p className="mt-1 text-[#d4d4d8]">
            Dest IP : <span className="text-[#59d499]">{hop.dstIp}</span>
          </p>
        </div>

        <div className="rounded-xl border border-[#a855f7]/35 bg-[#a855f7]/[0.07] p-4 font-mono text-xs">
          <p className="font-sans text-xs font-semibold text-[#d8b4fe]">
            Layer 2 Ethernet Frame (Changes Per Hop!)
          </p>
          <p className="mt-2 text-[#d4d4d8]">
            Src MAC  : <span className="text-white">{hop.srcMac}</span>
          </p>
          <p className="mt-1 text-[#d4d4d8]">
            Dest MAC : <span className="text-[#d8b4fe]">{hop.dstMac}</span>
          </p>
        </div>
      </div>

      {/* Controls + Explanation */}
      <div className="mt-4 flex flex-col gap-3 rounded-xl border border-[#1b1c1e] bg-[#0b0c0e] p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-[#e4e4e7]">{hop.note}</p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setHopIndex((i) => Math.max(0, i - 1))}
            disabled={hopIndex === 0}
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Prev
          </button>
          <button
            type="button"
            onClick={() =>
              setHopIndex((i) => Math.min(scenario.hops.length - 1, i + 1))
            }
            disabled={hopIndex >= scenario.hops.length - 1}
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          {hopIndex > 0 && (
            <button
              type="button"
              aria-label="Reset hop tracer"
              onClick={() => setHopIndex(0)}
              className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-[#9c9c9d] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
