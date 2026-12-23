"use client";

import { useEffect, useState } from "react";
import { Layers, Play, RotateCcw, Zap } from "lucide-react";

interface StreamTask {
  id: number;
  label: string;
  sizeNote: string;
  http1StartMs: number;
  http1EndMs: number;
  http2StartMs: number;
  http2EndMs: number;
  color: string;
}

const MAX_MS = 2300;

const STREAMS: StreamTask[] = [
  {
    id: 1,
    label: "GET /api/report (Slow SQL query)",
    sizeNote: "2000ms backend wait",
    http1StartMs: 0,
    http1EndMs: 2000,
    http2StartMs: 0,
    http2EndMs: 2000,
    color: "#ff3d8b",
  },
  {
    id: 3,
    label: "GET /styles.css (Critical render CSS)",
    sizeNote: "12 KB ready instantly",
    http1StartMs: 2000,
    http1EndMs: 2150,
    http2StartMs: 40,
    http2EndMs: 220,
    color: "#22d3ee",
  },
  {
    id: 5,
    label: "GET /app.js (Interactive UI script)",
    sizeNote: "18 KB ready instantly",
    http1StartMs: 2150,
    http1EndMs: 2300,
    http2StartMs: 80,
    http2EndMs: 360,
    color: "#59d499",
  },
];

const WIRE_FRAMES = [
  { atMs: 40, stream: "Stream 1", frame: "HEADERS GET /api/report", color: "text-[#ff86b7]" },
  { atMs: 80, stream: "Stream 3", frame: "HEADERS GET /styles.css", color: "text-[#22d3ee]" },
  { atMs: 120, stream: "Stream 5", frame: "HEADERS GET /app.js", color: "text-[#59d499]" },
  { atMs: 220, stream: "Stream 3", frame: "DATA /styles.css (END_STREAM ✓)", color: "text-[#22d3ee]" },
  { atMs: 360, stream: "Stream 5", frame: "DATA /app.js (END_STREAM ✓)", color: "text-[#59d499]" },
  { atMs: 2000, stream: "Stream 1", frame: "DATA /api/report (END_STREAM ✓)", color: "text-[#ff86b7]" },
];

export function Http1VsHttp2Lab() {
  const [elapsedMs, setElapsedMs] = useState<number>(MAX_MS);
  const [running, setRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setElapsedMs((prev) => {
        if (prev >= MAX_MS) {
          setRunning(false);
          return MAX_MS;
        }
        return Math.min(MAX_MS, prev + 50);
      });
    }, 45);
    return () => clearInterval(timer);
  }, [running]);

  function startRace() {
    setElapsedMs(0);
    setRunning(true);
  }

  function resetRace() {
    setRunning(false);
    setElapsedMs(0);
  }

  function calcProgress(start: number, end: number) {
    if (elapsedMs <= start) return 0;
    if (elapsedMs >= end) return 100;
    return Math.round(((elapsedMs - start) / (end - start)) * 100);
  }

  return (
    <section
      aria-label="Interactive HTTP/1.1 vs HTTP/2 Multiplexing Race"
      className="ray-card ray-card-edge space-y-5 p-5 sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#ff86b7]">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Single-Connection Concurrency Comparison</span>
          </p>
          <h2 className="mt-1 text-base font-semibold text-white">
            HTTP/1.1 Head-of-Line Blocking vs. HTTP/2 Multiplexing Race
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            style={{ fontVariantLigatures: "none" }}
            className="rounded-lg border border-white/10 bg-[#090a0c] px-2.5 py-1 font-mono text-xs text-[#22d3ee]"
          >
            Clock: {elapsedMs}ms
          </span>
          <button
            type="button"
            onClick={startRace}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#ff3d8b] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#e62e78]"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{running ? "Restart Race" : "Run Race"}</span>
          </button>
          <button
            type="button"
            onClick={resetRace}
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#090a0c] px-2.5 py-1.5 text-xs font-medium text-[#b8b8ba] hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Side-by-side HTTP/1.1 vs HTTP/2 comparison */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* HTTP/1.1 Panel */}
        <div className="rounded-xl border border-[#fbbf24]/25 bg-[#090a0c] p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-white">
              HTTP/1.1 (1 Keep-Alive Socket)
            </h3>
            <span className="rounded-full border border-[#fbbf24]/30 bg-[#fbbf24]/10 px-2 py-0.5 text-[11px] font-medium text-[#fde68a]">
              Sequential FIFO
            </span>
          </div>
          <p className="mt-1 text-xs text-[#9c9c9d]">
            Fast CSS and JS must wait completely idle behind /api/report because raw text cannot interleave responses.
          </p>

          <div className="mt-4 space-y-3">
            {STREAMS.map((item) => {
              const pct = calcProgress(item.http1StartMs, item.http1EndMs);
              const blocked =
                elapsedMs > 0 && elapsedMs < item.http1StartMs;
              const done = pct === 100;
              return (
                <div key={`h1-${item.id}`} className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-xs">
                    <span className="font-mono text-[#e4e4e7]">{item.label}</span>
                    <span
                      className={`shrink-0 font-mono text-[11px] ${
                        done
                          ? "text-[#59d499]"
                          : blocked
                            ? "text-[#fbbf24]"
                            : "text-[#9c9c9d]"
                      }`}
                    >
                      {done
                        ? `Done @ ${item.http1EndMs}ms`
                        : blocked
                          ? "STALLED (HoL Blocked)"
                          : `${pct}%`}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full transition-all duration-75"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: blocked ? "#fbbf24" : item.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* HTTP/2 Panel */}
        <div className="rounded-xl border border-[#59d499]/30 bg-[#090a0c] p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-white">
              HTTP/2 (1 Socket · Multiplexed Streams)
            </h3>
            <span className="rounded-full border border-[#59d499]/30 bg-[#59d499]/10 px-2 py-0.5 text-[11px] font-medium text-[#a7f3d0]">
              Parallel Binary Frames
            </span>
          </div>
          <p className="mt-1 text-xs text-[#9c9c9d]">
            Stream 3 (CSS) and Stream 5 (JS) finish in ~360ms while slow Stream 1 continues waiting on the database!
          </p>

          <div className="mt-4 space-y-3">
            {STREAMS.map((item) => {
              const pct = calcProgress(item.http2StartMs, item.http2EndMs);
              const done = pct === 100;
              return (
                <div key={`h2-${item.id}`} className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-xs">
                    <span className="font-mono text-[#e4e4e7]">
                      [Stream {item.id}] {item.label}
                    </span>
                    <span
                      className={`shrink-0 font-mono text-[11px] ${
                        done ? "text-[#59d499]" : "text-[#22d3ee]"
                      }`}
                    >
                      {done ? `Done @ ${item.http2EndMs}ms ✓` : `${pct}%`}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full transition-all duration-75"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interleaved Wire Frame Timeline */}
      <div className="rounded-xl border border-[#1b1c1e] bg-[#090a0c] p-4">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-white">
          <Zap className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />
          <span>HTTP/2 Single-Socket Wire Order (Binary HEADERS &amp; DATA Frames)</span>
        </p>
        <div
          style={{ fontVariantLigatures: "none" }}
          className="mt-3 flex flex-wrap gap-2 font-mono text-[11px]"
        >
          {WIRE_FRAMES.map((wf) => {
            const arrived = elapsedMs >= wf.atMs;
            return (
              <div
                key={`${wf.atMs}-${wf.stream}-${wf.frame}`}
                className={`rounded-lg border px-2.5 py-1.5 transition-opacity ${
                  arrived
                    ? "border-white/15 bg-white/[0.04] opacity-100"
                    : "border-white/5 bg-transparent opacity-30"
                }`}
              >
                <span className="text-slate-400">@{wf.atMs}ms · </span>
                <span className={`font-semibold ${wf.color}`}>{wf.stream}</span>
                <span className="text-[#d4d4d8]"> → {wf.frame}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
