"use client";

import { useState } from "react";
import { Activity } from "lucide-react";

type IcmpPresetId = "ping-ok" | "ping-ttl1" | "ping-unreach" | "traceroute";

const ICMP_PRESETS: Record<
  IcmpPresetId,
  { cmd: string; label: string; lines: string[]; explanation: string }
> = {
  "ping-ok": {
    cmd: "ping google.com",
    label: "ping google.com",
    lines: [
      "$ ping google.com",
      "PING google.com (60.0.0.1): 56 data bytes",
      "64 bytes from 60.0.0.1: icmp_seq=0 ttl=57 time=8.4 ms",
      "64 bytes from 60.0.0.1: icmp_seq=1 ttl=57 time=8.1 ms",
      "64 bytes from 60.0.0.1: icmp_seq=2 ttl=57 time=8.3 ms",
    ],
    explanation:
      "DNS resolves google.com → 60.0.0.1. Your laptop sends ICMP Echo Requests; Google replies with ICMP Echo Replies, showing ~8 ms Round-Trip Time (RTT).",
  },
  "ping-ttl1": {
    cmd: "ping -m 1 google.com",
    label: "ping -m 1 google.com (TTL=1)",
    lines: [
      "$ ping -m 1 google.com",
      "PING google.com (60.0.0.1): 56 data bytes",
      "36 bytes from 192.168.1.1: Time to live exceeded",
      "Vr HL TOS  Len   ID Flg  off TTL Pro  cks      Src      Dst",
      " 4  5  00 0054 8a1f   0 0000  01  01 4b12 10.0.0.4  60.0.0.1",
    ],
    explanation:
      "Setting TTL=1 forces your Home Router (192.168.1.1) to decrement 1 → 0, drop the packet, and return an ICMP Time-to-Live Exceeded error!",
  },
  "ping-unreach": {
    cmd: "ping 60.0.99.99",
    label: "ping 60.0.99.99 (Unreachable)",
    lines: [
      "$ ping 60.0.99.99",
      "PING 60.0.99.99 (60.0.99.99): 56 data bytes",
      "From 40.0.0.1 icmp_seq=0 Destination Host Unreachable",
    ],
    explanation:
      "Router 40.0.0.1 discovered 60.0.99.99 does not exist, discarded the packet, and sent an ICMP Host Unreachable message with Src IP = 40.0.0.1.",
  },
  traceroute: {
    cmd: "traceroute google.com",
    label: "traceroute google.com",
    lines: [
      "$ traceroute google.com",
      "traceroute to google.com (60.0.0.1), 64 hops max",
      " 1  192.168.1.1 (Home Router)   2.1 ms   1.9 ms   2.0 ms  [TTL=1 expired]",
      " 2  20.0.0.1    (ISP Router 1)  5.4 ms   5.1 ms   5.3 ms  [TTL=2 expired]",
      " 3  * * *                                                 [ICMP blocked!]",
      " 4  60.0.0.1    (google.com)    8.4 ms   8.1 ms   8.2 ms  [Echo Reply!]",
    ],
    explanation:
      "Traceroute increments TTL from 1 upward so each router reports its IP via TTL Exceeded. Hop 3 prints * * * because that router forwards traffic normally but blocks ICMP replies.",
  },
};

export function IcmpTracerouteLab() {
  const [preset, setPreset] = useState<IcmpPresetId>("traceroute");
  const active = ICMP_PRESETS[preset];

  return (
    <section
      aria-label="Interactive Ping and Traceroute Simulator"
      className="ray-card ray-card-edge p-5 sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#59d499]">
            <Activity className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interactive ICMP, Ping &amp; Traceroute Terminal</span>
          </p>
          <h2 className="mt-1 text-base font-semibold text-white">
            Test TTL Expiry, Host Unreachable &amp; * * * Probes
          </h2>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {(Object.keys(ICMP_PRESETS) as IcmpPresetId[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setPreset(id)}
            className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
              preset === id
                ? "border-[#59d499]/60 bg-[#59d499]/15 text-[#59d499]"
                : "border-white/10 bg-white/[0.04] text-[#d4d4d8] hover:text-white"
            }`}
          >
            {ICMP_PRESETS[id].label}
          </button>
        ))}
      </div>

      <div
        style={{ fontVariantLigatures: "none" }}
        className="mt-4 overflow-x-auto rounded-xl border border-[#1b1c1e] bg-[#040506] p-4 font-mono text-xs leading-relaxed text-[#67e8f9]"
      >
        {active.lines.map((line, i) => (
          <div key={`${i}-${line}`} className="whitespace-pre">
            {line}
          </div>
        ))}
      </div>

      <p className="mt-3 text-sm leading-relaxed text-[#d4d4d8]">
        <strong className="font-medium text-white">Under the Hood: </strong>
        {active.explanation}
      </p>
    </section>
  );
}
