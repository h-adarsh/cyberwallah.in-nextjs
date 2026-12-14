"use client";

import { useState } from "react";
import { ArrowLeftRight, Zap } from "lucide-react";

const HOST_B_APPS = [
  { port: 53, name: "App X (DNS Server)" },
  { port: 8000, name: "App Y (FastAPI)" },
  { port: 9000, name: "App Z (Analytics)" },
];

export function UdpPlaygroundLab() {
  const [proto, setProto] = useState<"udp" | "tcp">("udp");
  const [targetPort, setTargetPort] = useState<number>(53);
  const [direction, setDirection] = useState<"request" | "reply">("request");

  const activeApp =
    HOST_B_APPS.find((a) => a.port === targetPort) ?? HOST_B_APPS[0];

  return (
    <section
      aria-label="Interactive UDP Port and DNS Trip Lab"
      className="ray-card ray-card-edge space-y-6 p-5 sm:p-6"
    >
      {/* Part 1: DNS on UDP vs TCP */}
      <div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-medium text-[#22d3ee]">
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Interactive UDP vs. TCP &amp; Port Addressing Lab</span>
            </p>
            <h2 className="mt-1 text-base font-semibold text-white">
              1. Why DNS Uses UDP (2 Trips) Instead of TCP (11 Trips)
            </h2>
          </div>

          <div className="inline-flex w-fit rounded-lg border border-white/10 bg-[#090a0c] p-1">
            {(["udp", "tcp"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setProto(mode)}
                className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium uppercase transition-colors ${
                  proto === mode
                    ? mode === "udp"
                      ? "bg-[#59d499]/20 text-[#59d499] ring-1 ring-[#59d499]/40"
                      : "bg-[#ff3d8b]/20 text-[#ff86b7] ring-1 ring-[#ff3d8b]/40"
                    : "text-[#9c9c9d] hover:text-white"
                }`}
              >
                {mode === "udp" ? "UDP (2 Trips)" : "TCP (11 Trips)"}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{ fontVariantLigatures: "none" }}
          className="mt-4 rounded-xl border border-[#1b1c1e] bg-[#090a0c] p-4 font-mono text-xs"
        >
          {proto === "udp" ? (
            <div className="space-y-2 text-[#d1fae5]">
              <p>Trip 1: Client → DNS Server : &quot;ID=1 · What is IP of example.com?&quot;</p>
              <p>Trip 2: DNS Server → Client : &quot;ID=1 · IP is 10.0.0.1&quot;</p>
              <p className="border-t border-white/10 pt-2 font-sans text-xs text-[#59d499]">
                Done in 2 trips! 8-byte UDP header, zero handshake—DNS adds Query ID + timeout retry for reliability.
              </p>
            </div>
          ) : (
            <div className="space-y-1.5 text-[#fbcfe8]">
              <p>Trips 1–3  : 3-Way Handshake (SYN → SYN-ACK → ACK)</p>
              <p>Trips 4–7  : Query → ACK → Answer (10.0.0.1) → ACK</p>
              <p>Trips 8–11 : 4-Way Connection Close (FIN → ACK → FIN → ACK)</p>
              <p className="border-t border-white/10 pt-2 font-sans text-xs text-[#ff86b7]">
                11 trips just to resolve one domain name! That massive overhead is why DNS defaults to UDP.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Part 2: Port Addressing & Header Flip */}
      <div className="border-t border-white/10 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="flex items-center gap-1.5 text-sm font-semibold text-white">
            <ArrowLeftRight className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
            <span>2. How Ports Pinpoint Apps &amp; Flip on Reply</span>
          </h3>

          <div className="flex flex-wrap gap-1.5">
            {HOST_B_APPS.map((app) => (
              <button
                key={app.port}
                type="button"
                onClick={() => setTargetPort(app.port)}
                className={`rounded-lg border px-2.5 py-1 font-mono text-xs transition-colors ${
                  targetPort === app.port
                    ? "border-[#22d3ee]/60 bg-[#22d3ee]/15 text-[#67e8f9]"
                    : "border-white/10 bg-white/[0.04] text-[#9c9c9d] hover:text-white"
                }`}
              >
                :{app.port}
              </button>
            ))}
            <button
              type="button"
              onClick={() =>
                setDirection((d) => (d === "request" ? "reply" : "request"))
              }
              className="ray-btn-mist rounded-lg px-3 py-1 text-xs font-medium"
            >
              {direction === "request" ? "Show Server Reply ⇄" : "Show Client Request ⇄"}
            </button>
          </div>
        </div>

        <div
          style={{ fontVariantLigatures: "none" }}
          className="mt-3 grid gap-3 sm:grid-cols-2"
        >
          <div className="rounded-xl border border-[#1b1c1e] bg-[#0b0c0e] p-4 font-mono text-xs">
            <p className="font-sans text-xs font-semibold text-[#67e8f9]">
              IP Packet + 8-Byte UDP Datagram ({direction.toUpperCase()})
            </p>
            <p className="mt-2 text-[#d4d4d8]">
              Src IP / Port  :{" "}
              <span className="text-white">
                {direction === "request"
                  ? "192.168.1.1 : 555 (App A)"
                  : `10.0.0.1 : ${targetPort} (${activeApp.name})`}
              </span>
            </p>
            <p className="mt-1 text-[#d4d4d8]">
              Dest IP / Port :{" "}
              <span className="text-[#59d499]">
                {direction === "request"
                  ? `10.0.0.1 : ${targetPort} (${activeApp.name})`
                  : "192.168.1.1 : 555 (App A)"}
              </span>
            </p>
          </div>

          <div className="rounded-xl border border-[#1b1c1e] bg-[#0b0c0e] p-4 text-xs leading-relaxed text-[#b4b4b8]">
            <p className="font-semibold text-white">Process Routing Result</p>
            <p className="mt-1.5">
              {direction === "request"
                ? `Host B receives the IP packet, sees Destination Port ${targetPort}, and delivers the payload directly to ${activeApp.name}.`
                : `Host A receives the reply, sees Destination Port 555, and hands the response straight back to App A.`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
