"use client";

import { useState } from "react";
import { AlertTriangle, ChevronDown, ChevronRight, Filter, Search, ShieldCheck } from "lucide-react";

type FilterMode = "all" | "tcp" | "dns" | "http";

interface CapturePacket {
  id: number;
  time: string;
  source: string;
  destination: string;
  protocol: "DNS" | "TCP" | "HTTP";
  length: number;
  info: string;
  category: Exclude<FilterMode, "all">;
  dangerNote?: string;
  layers: {
    ethernet: string;
    ip: string;
    transport: string;
    application: string;
  };
}

const FILTER_PILLS: { id: FilterMode; label: string; wiresharkExpr: string }[] = [
  { id: "all", label: "All", wiresharkExpr: "(no filter — showing all 8 captured frames)" },
  { id: "tcp", label: "TCP Handshake", wiresharkExpr: "tcp.port == 80 && tcp.len == 0" },
  { id: "dns", label: "DNS Query", wiresharkExpr: "dns || udp.port == 53" },
  { id: "http", label: "HTTP Cleartext", wiresharkExpr: "http || (tcp.port == 80 && tcp.len > 0)" },
];

const PACKETS: CapturePacket[] = [
  {
    id: 1,
    time: "0.000000",
    source: "192.168.1.14",
    destination: "1.1.1.1",
    protocol: "DNS",
    length: 77,
    info: "Standard query 0x4b12 A api.cyberwallah.in",
    category: "dns",
    layers: {
      ethernet: "Src: a4:83:e7:19:40:11 (Laptop) → Dst: 00:1a:2b:3c:4d:5e (Router Gateway)",
      ip: "IPv4 Src: 192.168.1.14 → Dst: 1.1.1.1, Protocol: UDP (17), TTL: 64",
      transport: "UDP Src Port: 54912 → Dst Port: 53, Length: 43, Checksum: 0x8a11 [correct]",
      application: "Transaction ID: 0x4b12 | Flags: Standard Query (0x0100) | Name: api.cyberwallah.in, Type: A (IPv4)",
    },
  },
  {
    id: 2,
    time: "0.018412",
    source: "1.1.1.1",
    destination: "192.168.1.14",
    protocol: "DNS",
    length: 93,
    info: "Standard query response 0x4b12 A api.cyberwallah.in A 104.21.45.12",
    category: "dns",
    layers: {
      ethernet: "Src: 00:1a:2b:3c:4d:5e (Router) → Dst: a4:83:e7:19:40:11 (Laptop)",
      ip: "IPv4 Src: 1.1.1.1 → Dst: 192.168.1.14, Protocol: UDP (17), TTL: 58",
      transport: "UDP Src Port: 53 → Dst Port: 54912, Length: 59",
      application: "Transaction ID: 0x4b12 | Answer: api.cyberwallah.in → 104.21.45.12 (TTL: 300s)",
    },
  },
  {
    id: 3,
    time: "0.019105",
    source: "192.168.1.14",
    destination: "104.21.45.12",
    protocol: "TCP",
    length: 74,
    info: "52104 → 80 [SYN] Seq=0 Win=65535 Len=0 MSS=1460 WS=256",
    category: "tcp",
    layers: {
      ethernet: "Src: a4:83:e7:19:40:11 → Dst: 00:1a:2b:3c:4d:5e",
      ip: "IPv4 Src: 192.168.1.14 → Dst: 104.21.45.12, Protocol: TCP (6), TTL: 64, DF=1",
      transport: "TCP Src Port: 52104 → Dst Port: 80 | Flags: [SYN] | Seq=0 | Win=65535 | Options: MSS=1460, Window Scale=8 (×256)",
      application: "(No application payload — Step 1 of TCP 3-Way Handshake)",
    },
  },
  {
    id: 4,
    time: "0.041890",
    source: "104.21.45.12",
    destination: "192.168.1.14",
    protocol: "TCP",
    length: 66,
    info: "80 → 52104 [SYN, ACK] Seq=0 Ack=1 Win=64240 Len=0 MSS=1460",
    category: "tcp",
    layers: {
      ethernet: "Src: 00:1a:2b:3c:4d:5e → Dst: a4:83:e7:19:40:11",
      ip: "IPv4 Src: 104.21.45.12 → Dst: 192.168.1.14, Protocol: TCP (6), TTL: 54",
      transport: "TCP Src Port: 80 → Dst Port: 52104 | Flags: [SYN, ACK] | Seq=0 | Ack=1 | Win=64240",
      application: "(No application payload — Step 2 of TCP 3-Way Handshake)",
    },
  },
  {
    id: 5,
    time: "0.042015",
    source: "192.168.1.14",
    destination: "104.21.45.12",
    protocol: "TCP",
    length: 54,
    info: "52104 → 80 [ACK] Seq=1 Ack=1 Win=131328 Len=0",
    category: "tcp",
    layers: {
      ethernet: "Src: a4:83:e7:19:40:11 → Dst: 00:1a:2b:3c:4d:5e",
      ip: "IPv4 Src: 192.168.1.14 → Dst: 104.21.45.12, Protocol: TCP (6), TTL: 64",
      transport: "TCP Src Port: 52104 → Dst Port: 80 | Flags: [ACK] | Seq=1 | Ack=1 | Effective rwnd=131,328 bytes",
      application: "(No application payload — Handshake complete! Session ESTABLISHED)",
    },
  },
  {
    id: 6,
    time: "0.042440",
    source: "192.168.1.14",
    destination: "104.21.45.12",
    protocol: "HTTP",
    length: 268,
    info: "POST /api/login HTTP/1.1 (application/json — PLAINTEXT!)",
    category: "http",
    dangerNote:
      "Plaintext alert: Port 80 has no TLS! Any sniffer on this Wi-Fi can read the Authorization header and JSON password in clear text.",
    layers: {
      ethernet: "Src: a4:83:e7:19:40:11 → Dst: 00:1a:2b:3c:4d:5e",
      ip: "IPv4 Src: 192.168.1.14 → Dst: 104.21.45.12, Protocol: TCP (6), Total Len: 254",
      transport: "TCP Src Port: 52104 → Dst Port: 80 | Flags: [PSH, ACK] | Seq=1 | Ack=1 | Len=214",
      application:
        "POST /api/login HTTP/1.1\\r\\nHost: api.cyberwallah.in\\r\\nAuthorization: Bearer dev_token_991a\\r\\n\\r\\n{\"email\":\"student@college.edu\",\"password\":\"Winter@2026\"}",
    },
  },
  {
    id: 7,
    time: "0.064110",
    source: "104.21.45.12",
    destination: "192.168.1.14",
    protocol: "TCP",
    length: 54,
    info: "80 → 52104 [ACK] Seq=1 Ack=215 Win=64240 Len=0",
    category: "tcp",
    layers: {
      ethernet: "Src: 00:1a:2b:3c:4d:5e → Dst: a4:83:e7:19:40:11",
      ip: "IPv4 Src: 104.21.45.12 → Dst: 192.168.1.14, Protocol: TCP (6)",
      transport: "TCP Src Port: 80 → Dst Port: 52104 | Flags: [ACK] | Seq=1 | Ack=215 (1 + 214 HTTP bytes received)",
      application: "(Server acknowledges receipt of all 214 bytes of the POST request)",
    },
  },
  {
    id: 8,
    time: "0.065302",
    source: "104.21.45.12",
    destination: "192.168.1.14",
    protocol: "HTTP",
    length: 210,
    info: "HTTP/1.1 200 OK (application/json — Set-Cookie visible!)",
    category: "http",
    dangerNote:
      "Plaintext response: An attacker sniffing this packet immediately steals the returned Set-Cookie session token.",
    layers: {
      ethernet: "Src: 00:1a:2b:3c:4d:5e → Dst: a4:83:e7:19:40:11",
      ip: "IPv4 Src: 104.21.45.12 → Dst: 192.168.1.14, Protocol: TCP (6), Total Len: 196",
      transport: "TCP Src Port: 80 → Dst Port: 52104 | Flags: [PSH, ACK] | Seq=1 | Ack=215 | Len=156",
      application:
        "HTTP/1.1 200 OK\\r\\nSet-Cookie: sid=sess_live_4481; Path=/\\r\\nContent-Type: application/json\\r\\n\\r\\n{\"status\":\"ok\",\"role\":\"student\"}",
    },
  },
];

const PROTOCOL_BADGES: Record<CapturePacket["protocol"], string> = {
  DNS: "bg-[#22d3ee]/15 text-[#22d3ee] border-[#22d3ee]/30",
  TCP: "bg-[#a855f7]/15 text-[#d8b4fe] border-[#a855f7]/30",
  HTTP: "bg-[#59d499]/15 text-[#59d499] border-[#59d499]/30",
};

type LayerKey = "ethernet" | "ip" | "transport" | "application";

const LAYER_LABELS: { key: LayerKey; label: string }[] = [
  { key: "ethernet", label: "Layer 2 · Ethernet II Frame" },
  { key: "ip", label: "Layer 3 · Internet Protocol v4" },
  { key: "transport", label: "Layer 4 · Transport (TCP / UDP)" },
  { key: "application", label: "Layer 7 · Application Payload" },
];

export function WiresharkCaptureLab() {
  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const [selectedId, setSelectedId] = useState<number>(6);
  const [expandedLayers, setExpandedLayers] = useState<Record<LayerKey, boolean>>({
    ethernet: false,
    ip: false,
    transport: true,
    application: true,
  });

  const visiblePackets =
    filterMode === "all"
      ? PACKETS
      : PACKETS.filter((pkt) => pkt.category === filterMode);

  const activePacket =
    visiblePackets.find((p) => p.id === selectedId) ?? visiblePackets[0];

  const activeFilterMeta =
    FILTER_PILLS.find((f) => f.id === filterMode) ?? FILTER_PILLS[0];

  function handleSelectFilter(next: FilterMode) {
    setFilterMode(next);
    const matches =
      next === "all" ? PACKETS : PACKETS.filter((p) => p.category === next);
    if (matches.length > 0 && !matches.some((m) => m.id === selectedId)) {
      setSelectedId(matches[0].id);
    }
  }

  function toggleLayer(layer: LayerKey) {
    setExpandedLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  }

  return (
    <section
      aria-label="Interactive Wireshark Packet Capture Lab"
      className="ray-card ray-card-edge space-y-5 p-5 sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#22d3ee]">
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interactive Packet Capture Inspector</span>
          </p>
          <h2 className="mt-1 text-base font-semibold text-white">
            Live Trace: DNS Lookup → TCP Handshake → Plaintext HTTP Leak
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Wireshark capture filters">
          {FILTER_PILLS.map((pill) => {
            const active = filterMode === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => handleSelectFilter(pill.id)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-[#22d3ee]/50 bg-[#22d3ee]/15 text-[#22d3ee]"
                    : "border-white/10 bg-[#090a0c] text-[#9c9c9d] hover:border-white/20 hover:text-white"
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Simulated Wireshark Filter Bar */}
      <div
        style={{ fontVariantLigatures: "none" }}
        className="flex items-center gap-2 rounded-lg border border-[#1b1c1e] bg-[#090a0c] px-3 py-2 font-mono text-xs"
      >
        <Filter className="h-3.5 w-3.5 shrink-0 text-[#59d499]" aria-hidden="true" />
        <span className="text-[#78797b]">Display Filter:</span>
        <code className="truncate text-[#e6e6e6]">
          {activeFilterMeta.wiresharkExpr}
        </code>
      </div>

      {/* Packet List Table */}
      <div className="overflow-x-auto rounded-xl border border-[#1b1c1e] bg-[#090a0c]">
        <table
          style={{ fontVariantLigatures: "none" }}
          className="w-full min-w-[640px] border-collapse text-left font-mono text-xs"
        >
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.02] text-[11px] uppercase tracking-wider text-[#8e9094]">
              <th className="whitespace-nowrap px-3 py-2">#</th>
              <th className="whitespace-nowrap px-3 py-2">Time</th>
              <th className="whitespace-nowrap px-3 py-2">Source</th>
              <th className="whitespace-nowrap px-3 py-2">Destination</th>
              <th className="whitespace-nowrap px-3 py-2">Protocol</th>
              <th className="whitespace-nowrap px-3 py-2">Info</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.05]">
            {visiblePackets.map((pkt) => {
              const isSelected = activePacket?.id === pkt.id;
              return (
                <tr
                  key={pkt.id}
                  onClick={() => setSelectedId(pkt.id)}
                  className={`cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-[#ff3d8b]/15 text-white"
                      : "text-[#c4c5c7] hover:bg-white/[0.04]"
                  }`}
                >
                  <td className="whitespace-nowrap px-3 py-2 text-[#8e9094]">{pkt.id}</td>
                  <td className="whitespace-nowrap px-3 py-2 text-[#9c9c9d]">{pkt.time}</td>
                  <td className="whitespace-nowrap px-3 py-2">{pkt.source}</td>
                  <td className="whitespace-nowrap px-3 py-2">{pkt.destination}</td>
                  <td className="whitespace-nowrap px-3 py-2">
                    <span
                      className={`inline-block rounded border px-1.5 py-0.5 text-[10px] font-semibold ${PROTOCOL_BADGES[pkt.protocol]}`}
                    >
                      {pkt.protocol}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-2">
                    <span className="flex items-center gap-1.5">
                      {pkt.dangerNote && (
                        <AlertTriangle
                          className="h-3.5 w-3.5 shrink-0 text-[#fbbf24]"
                          aria-hidden="true"
                        />
                      )}
                      <span>{pkt.info}</span>
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Expandable Layer Decoder Pane */}
      {activePacket && (
        <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#0d0e11] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-white">
              Packet Details Decoder · Frame #{activePacket.id} ({activePacket.length} bytes on wire)
            </p>
            <span className="text-[11px] text-[#9c9c9d]">
              Click any protocol layer below to expand or collapse
            </span>
          </div>

          {activePacket.dangerNote ? (
            <div className="flex items-start gap-2 rounded-lg border border-[#fbbf24]/30 bg-[#fbbf24]/10 p-3 text-xs text-[#fde68a]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#fbbf24]" aria-hidden="true" />
              <p>{activePacket.dangerNote}</p>
            </div>
          ) : (
            <div className="flex items-start gap-2 rounded-lg border border-[#59d499]/25 bg-[#59d499]/5 p-2.5 text-xs text-[#a7f3d0]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#59d499]" aria-hidden="true" />
              <p>
                Click Frame #6 or #8 (or switch to &quot;HTTP Cleartext&quot;) to inspect how unencrypted logins expose tokens in Wireshark.
              </p>
            </div>
          )}

          <div className="space-y-1.5">
            {LAYER_LABELS.map(({ key, label }) => {
              const isOpen = expandedLayers[key];
              return (
                <div
                  key={key}
                  className="overflow-hidden rounded-lg border border-white/10 bg-[#090a0c]"
                >
                  <button
                    type="button"
                    onClick={() => toggleLayer(key)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-medium text-[#e4e4e7] hover:bg-white/[0.03]"
                  >
                    {isOpen ? (
                      <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#22d3ee]" aria-hidden="true" />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#8e9094]" aria-hidden="true" />
                    )}
                    <span>{label}</span>
                  </button>
                  {isOpen && (
                    <pre
                      style={{ fontVariantLigatures: "none" }}
                      className="overflow-x-auto whitespace-pre-wrap border-t border-white/[0.06] px-3 py-2.5 font-mono text-xs leading-relaxed text-[#a5f3fc]"
                    >
                      {activePacket.layers[key]}
                    </pre>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
