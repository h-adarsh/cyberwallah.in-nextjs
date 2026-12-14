"use client";

import { useState } from "react";
import { Layers, Terminal } from "lucide-react";

interface OsiLayerRow {
  osiNumber: number;
  osiName: string;
  tcpIpName: string;
  tcpIpGroup: "app" | "transport" | "network" | "datalink" | "physical";
  pdu: string;
  protocols: string;
  securityNote: string;
}

const OSI_ROWS: OsiLayerRow[] = [
  {
    osiNumber: 7,
    osiName: "Application",
    tcpIpName: "Application (Layers 7–5)",
    tcpIpGroup: "app",
    pdu: "Data (HTTP/JSON)",
    protocols: "HTTP, HTTPS, DNS, SSH, SMTP",
    securityNote:
      "Web & API attacks live here: SQL Injection, XSS, SSRF, and Prompt Injection.",
  },
  {
    osiNumber: 6,
    osiName: "Presentation",
    tcpIpName: "Application (Layers 7–5)",
    tcpIpGroup: "app",
    pdu: "Encrypted / Encoded Data",
    protocols: "TLS/SSL encryption, UTF-8, JSON, JPEG",
    securityNote:
      "Weak TLS ciphers or broken certificate verification expose data in transit.",
  },
  {
    osiNumber: 5,
    osiName: "Session",
    tcpIpName: "Application (Layers 7–5)",
    tcpIpGroup: "app",
    pdu: "Session State",
    protocols: "Cookies, JWTs, OAuth sessions, RPC",
    securityNote:
      "Stolen session tokens or unrotated OAuth refresh tokens let attackers hijack accounts.",
  },
  {
    osiNumber: 4,
    osiName: "Transport",
    tcpIpName: "Transport",
    tcpIpGroup: "transport",
    pdu: "Segment (TCP) / Datagram (UDP)",
    protocols: "TCP (ports 80, 443, 22), UDP (53, QUIC)",
    securityNote:
      "Port scanning (nc -zv / nmap) and SYN Flood DDoS attacks target Layer 4.",
  },
  {
    osiNumber: 3,
    osiName: "Network",
    tcpIpName: "Network (Internet)",
    tcpIpGroup: "network",
    pdu: "Packet",
    protocols: "IPv4, IPv6, ICMP (ping), BGP",
    securityNote:
      "IP spoofing, BGP hijacking, and firewall CIDR rules (0.0.0.0/0) operate here.",
  },
  {
    osiNumber: 2,
    osiName: "Data Link",
    tcpIpName: "Data Link",
    tcpIpGroup: "datalink",
    pdu: "Frame",
    protocols: "Ethernet, Wi-Fi (802.11), ARP, MAC",
    securityNote:
      "MAC spoofing and ARP poisoning happen inside the local LAN at Layer 2.",
  },
  {
    osiNumber: 1,
    osiName: "Physical",
    tcpIpName: "Physical",
    tcpIpGroup: "physical",
    pdu: "Bits (1s & 0s)",
    protocols: "Wi-Fi Radio, Cat6 Copper, Fiber Optics",
    securityNote:
      "Physical cable taps and wireless jamming attack the physical transmission medium.",
  },
];

interface NetcatPreset {
  cmd: string;
  output: string[];
  lesson: string;
}

const NC_PRESETS: NetcatPreset[] = [
  {
    cmd: "nc -zv 10.0.0.1 443",
    output: [
      "$ nc -zv 10.0.0.1 443",
      "Connection to 10.0.0.1 443 port [tcp/https] succeeded!",
    ],
    lesson:
      "Port 443 (HTTPS) is open and accepting TLS connections—expected for a public web/API server.",
  },
  {
    cmd: "nc -zv 10.0.0.1 22",
    output: [
      "$ nc -zv 10.0.0.1 22",
      "Connection to 10.0.0.1 22 port [tcp/ssh] succeeded!",
      "SSH-2.0-OpenSSH_8.9p1 Ubuntu-3ubuntu0.6",
    ],
    lesson:
      "Warning: SSH port 22 is exposed publicly AND leaks its exact OpenSSH banner! Restrict port 22 behind a Zero-Trust VPN.",
  },
  {
    cmd: "nc -l -p 4444",
    output: [
      "$ nc -l -p 4444",
      "Listening on 0.0.0.0:4444 ...",
      "Connection received on 192.168.1.30 51982",
      "hello from client!",
    ],
    lesson:
      "Netcat (-l = listen, -p = port) turns your terminal into a simple TCP server—great for debugging local apps, and why defenders block unexpected outbound shells.",
  },
];

function resolveNetcatCommand(rawCmd: string): NetcatPreset {
  const normalized = rawCmd.trim().replace(/\s+/g, " ");
  const preset = NC_PRESETS.find((p) => p.cmd === normalized);
  if (preset) return preset;

  if (normalized.includes("-l") && normalized.includes("4444")) {
    return NC_PRESETS[2];
  }
  if (normalized.startsWith("nc ") && normalized.endsWith(" 443")) {
    return {
      cmd: normalized,
      output: [
        `$ ${normalized}`,
        "Connection to target 443 port [tcp/https] succeeded!",
      ],
      lesson: "Port 443 responded to TCP SYN with SYN-ACK (open HTTPS service).",
    };
  }
  if (normalized.startsWith("nc ") && normalized.endsWith(" 22")) {
    return {
      cmd: normalized,
      output: [
        `$ ${normalized}`,
        "Connection to target 22 port [tcp/ssh] succeeded!",
        "SSH-2.0-OpenSSH_8.9p1",
      ],
      lesson: "Open SSH port detected with service banner.",
    };
  }
  if (normalized.startsWith("nc ")) {
    return {
      cmd: normalized,
      output: [
        `$ ${normalized}`,
        "nc: connect to host timed out (filtered by firewall / port closed)",
      ],
      lesson:
        "Good defense posture: unrecognized ports are dropped silently by the firewall.",
    };
  }
  return {
    cmd: normalized,
    output: [
      `$ ${normalized}`,
      "Try one of the Netcat presets: nc -zv 10.0.0.1 443, nc -zv 10.0.0.1 22, or nc -l -p 4444",
    ],
    lesson: "Use nc (Netcat) commands to probe TCP ports or start a local listener.",
  };
}

export function OsiNetcatLab() {
  const [selectedLayer, setSelectedLayer] = useState<number>(4);
  const [commandInput, setCommandInput] = useState(NC_PRESETS[0].cmd);
  const [activeRun, setActiveRun] = useState<NetcatPreset>(NC_PRESETS[0]);

  const currentLayer =
    OSI_ROWS.find((row) => row.osiNumber === selectedLayer) ?? OSI_ROWS[0];

  return (
    <div className="space-y-6">
      {/* OSI 7-Layer vs TCP/IP 5-Layer Explorer */}
      <section
        aria-label="OSI vs TCP/IP Interactive Explorer"
        className="ray-card ray-card-edge p-5 sm:p-6"
      >
        <div>
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#22d3ee]">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interactive Model Comparator</span>
          </p>
          <h2 className="mt-1 text-base font-semibold text-white">
            OSI 7 Layers vs. TCP/IP 5 Layers (Click Any Layer)
          </h2>
        </div>

        <div className="mt-4 grid gap-2">
          {OSI_ROWS.map((row) => {
            const isSelected = row.osiNumber === selectedLayer;
            const isSameTcpIpGroup =
              row.tcpIpGroup === currentLayer.tcpIpGroup && !isSelected;
            return (
              <button
                key={row.osiNumber}
                type="button"
                onClick={() => setSelectedLayer(row.osiNumber)}
                className={`grid grid-cols-12 items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs transition-all ${
                  isSelected
                    ? "border-[#22d3ee]/70 bg-[#22d3ee]/12 text-white"
                    : isSameTcpIpGroup
                      ? "border-[#ff3d8b]/35 bg-[#ff3d8b]/[0.07] text-[#e4e4e7]"
                      : "border-white/10 bg-[#0b0c0e] text-[#c7c7c9] hover:border-white/25"
                }`}
              >
                <span className="col-span-5 font-medium sm:col-span-4">
                  <span className="mr-1.5 font-mono text-[#67e8f9]">
                    L{row.osiNumber}
                  </span>
                  {row.osiName}
                </span>
                <span className="col-span-4 font-mono text-[11px] text-[#ff86b7] sm:col-span-4">
                  {row.tcpIpName}
                </span>
                <span className="col-span-3 text-right font-mono text-[11px] text-[#9c9c9d] sm:col-span-4">
                  {row.pdu}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-[#1b1c1e] bg-[#0b0c0e] p-4">
          <p className="text-xs font-semibold text-[#67e8f9]">
            OSI Layer {currentLayer.osiNumber} ({currentLayer.osiName}) ↔ TCP/IP{" "}
            {currentLayer.tcpIpName}
          </p>
          <p className="mt-1.5 text-sm text-[#e4e4e7]">
            <strong className="font-medium text-white">Protocols &amp; Data Unit:</strong>{" "}
            {currentLayer.protocols} ({currentLayer.pdu})
          </p>
          <p className="mt-1 text-sm text-[#9c9c9d]">
            <strong className="font-medium text-white">Security Link:</strong>{" "}
            {currentLayer.securityNote}
          </p>
        </div>
      </section>

      {/* Simulated Netcat Terminal Playground */}
      <section
        aria-label="Simulated Netcat Terminal Playground"
        className="ray-card ray-card-edge p-5 sm:p-6"
      >
        <div>
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#59d499]">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Simulated Netcat (nc) Terminal</span>
          </p>
          <h2 className="mt-1 text-base font-semibold text-white">
            Probe Ports &amp; Grab Banners Safely in Your Browser
          </h2>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {NC_PRESETS.map((preset) => (
            <button
              key={preset.cmd}
              type="button"
              onClick={() => {
                setCommandInput(preset.cmd);
                setActiveRun(preset);
              }}
              className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                activeRun.cmd === preset.cmd
                  ? "border-[#59d499]/50 bg-[#59d499]/15 text-[#59d499]"
                  : "border-white/10 bg-white/[0.04] text-[#d4d4d8] hover:text-white"
              }`}
            >
              {preset.cmd}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setActiveRun(resolveNetcatCommand(commandInput));
          }}
          className="mt-3 flex flex-col gap-2 sm:flex-row"
        >
          <input
            type="text"
            value={commandInput}
            onChange={(e) => setCommandInput(e.target.value)}
            aria-label="Netcat command"
            className="flex-1 rounded-lg border border-white/15 bg-[#040506] px-3 py-2 font-mono text-xs text-white focus:border-[#59d499] focus:outline-none sm:text-sm"
          />
          <button
            type="submit"
            className="ray-btn-mist inline-flex items-center justify-center rounded-lg px-4 py-2 text-xs font-medium"
          >
            Run Command
          </button>
        </form>

        <div
          style={{ fontVariantLigatures: "none" }}
          className="mt-3 overflow-x-auto rounded-xl border border-[#1b1c1e] bg-[#040506] p-4 font-mono text-xs leading-relaxed text-[#67e8f9]"
        >
          {activeRun.output.map((line, i) => (
            <div key={`${i}-${line}`}>{line}</div>
          ))}
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#d4d4d8]">
          <strong className="font-medium text-white">What just happened: </strong>
          {activeRun.lesson}
        </p>
      </section>
    </div>
  );
}
