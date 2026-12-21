"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { FormattedText } from "@/components/FormattedText";
import { DIAGRAMS } from "@/data/diagrams";
import type { DiagramId } from "@/types/glossary";

interface TermDiagramProps {
  diagramId: DiagramId;
  compact?: boolean;
}

function op(activeStep: number, targetSteps: number[]): number {
  if (activeStep === -1) return 1;
  return targetSteps.includes(activeStep) ? 1 : 0.28;
}

function DiagramSvg({
  diagramId,
  activeStep,
}: {
  diagramId: DiagramId;
  activeStep: number;
}) {
  switch (diagramId) {
    case "cia-triad":
      return (
        <svg
          viewBox="0 0 680 320"
          className="h-auto w-full"
          role="img"
          aria-labelledby="diag-cia-title diag-cia-desc"
        >
          <title id="diag-cia-title">CIA Triad Interactive Diagram</title>
          <desc id="diag-cia-desc">
            Triangle connecting Confidentiality, Integrity, and Availability around Protected Assets.
          </desc>
          <rect width="680" height="320" rx="12" fill="#090d12" />
          <polygon
            points="340,62 150,256 530,256"
            fill="rgba(16,185,129,0.06)"
            stroke="#10b981"
            strokeWidth="2"
            style={{ opacity: op(activeStep, [0, 1, 2, 3]), transition: "opacity 250ms ease" }}
          />
          <g style={{ opacity: op(activeStep, [3]), transition: "opacity 250ms ease" }}>
            <circle cx="340" cy="188" r="46" fill="#11161f" stroke="#10b981" strokeWidth="2" />
            <text x="340" y="185" textAnchor="middle" fill="#e5e7eb" fontSize="13" fontWeight="700">
              Protected
            </text>
            <text x="340" y="203" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="600">
              Assets
            </text>
          </g>

          <g style={{ opacity: op(activeStep, [0, 3]), transition: "opacity 250ms ease" }}>
            <rect x="230" y="18" width="220" height="58" rx="10" fill="#11161f" stroke="#10b981" strokeWidth="2" />
            <text x="340" y="42" textAnchor="middle" fill="#10b981" fontSize="14" fontWeight="700">
              CONFIDENTIALITY
            </text>
            <text x="340" y="61" textAnchor="middle" fill="#cbd5e1" fontSize="11">
              Encryption · Access Control · MFA
            </text>
          </g>

          <g style={{ opacity: op(activeStep, [1, 3]), transition: "opacity 250ms ease" }}>
            <rect x="34" y="240" width="230" height="58" rx="10" fill="#11161f" stroke="#38bdf8" strokeWidth="2" />
            <text x="149" y="264" textAnchor="middle" fill="#38bdf8" fontSize="14" fontWeight="700">
              INTEGRITY
            </text>
            <text x="149" y="283" textAnchor="middle" fill="#cbd5e1" fontSize="11">
              Hashing · Digital Signatures · Audit Logs
            </text>
          </g>

          <g style={{ opacity: op(activeStep, [2, 3]), transition: "opacity 250ms ease" }}>
            <rect x="416" y="240" width="230" height="58" rx="10" fill="#11161f" stroke="#f59e0b" strokeWidth="2" />
            <text x="531" y="264" textAnchor="middle" fill="#f59e0b" fontSize="14" fontWeight="700">
              AVAILABILITY
            </text>
            <text x="531" y="283" textAnchor="middle" fill="#cbd5e1" fontSize="11">
              Backups · Redundancy · DDoS Mitigation
            </text>
          </g>
        </svg>
      );

    case "osi-model": {
      const layers = [
        { num: 7, name: "Application", proto: "HTTP/S, DNS, SSH, SMTP", pdu: "Data", color: "#10b981", step: 0 },
        { num: 6, name: "Presentation", proto: "TLS Encryption, UTF-8, JPEG", pdu: "Data", color: "#34d399", step: 1 },
        { num: 5, name: "Session", proto: "Session Auth, RPC, NetBIOS", pdu: "Data", color: "#38bdf8", step: 1 },
        { num: 4, name: "Transport", proto: "TCP (Ports), UDP, QUIC", pdu: "Segment", color: "#60a5fa", step: 2 },
        { num: 3, name: "Network", proto: "IP, ICMP, Routers, NAT", pdu: "Packet", color: "#a78bfa", step: 2 },
        { num: 2, name: "Data Link", proto: "Ethernet, Wi-Fi, MAC, Switches", pdu: "Frame", color: "#f59e0b", step: 2 },
        { num: 1, name: "Physical", proto: "Cables, Fiber, Radio Waves", pdu: "Bits", color: "#f87171", step: 0 },
      ];
      return (
        <svg viewBox="0 0 680 340" className="h-auto w-full" role="img" aria-labelledby="diag-osi-title diag-osi-desc">
          <title id="diag-osi-title">OSI 7-Layer Model Diagram</title>
          <desc id="diag-osi-desc">Seven layers from Physical Layer 1 to Application Layer 7 with protocols and PDUs.</desc>
          <rect width="680" height="340" rx="12" fill="#090d12" />
          <text x="30" y="26" fill="#94a3b8" fontSize="11" fontWeight="700">LAYER</text>
          <text x="175" y="26" fill="#94a3b8" fontSize="11" fontWeight="700">PROTOCOLS &amp; EXAMPLES</text>
          <text x="590" y="26" fill="#94a3b8" fontSize="11" fontWeight="700" textAnchor="middle">PDU</text>
          {layers.map((layer, idx) => {
            const y = 38 + idx * 41;
            return (
              <g
                key={layer.num}
                style={{ opacity: op(activeStep, [layer.step]), transition: "opacity 250ms ease" }}
              >
                <rect x="24" y={y} width="632" height="34" rx="7" fill="#11161f" stroke={layer.color} strokeWidth="1.4" />
                <text x="40" y={y + 21} fill={layer.color} fontSize="12" fontWeight="700">
                  L{layer.num} · {layer.name}
                </text>
                <text x="175" y={y + 21} fill="#e2e8f0" fontSize="12">
                  {layer.proto}
                </text>
                <rect x="550" y={y + 6} width="84" height="22" rx="5" fill="rgba(255,255,255,0.06)" />
                <text x="592" y={y + 21} fill={layer.color} fontSize="11" fontWeight="700" textAnchor="middle">
                  {layer.pdu}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    case "tcp-handshake":
      return (
        <svg viewBox="0 0 680 280" className="h-auto w-full" role="img" aria-labelledby="diag-tcp-title diag-tcp-desc">
          <title id="diag-tcp-title">TCP 3-Way Handshake</title>
          <desc id="diag-tcp-desc">Client sends SYN, Server sends SYN-ACK, Client sends ACK.</desc>
          <rect width="680" height="280" rx="12" fill="#090d12" />
          <defs>
            <marker id="arrowEm" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#10b981" />
            </marker>
            <marker id="arrowAm" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#f59e0b" />
            </marker>
          </defs>
          <rect x="70" y="20" width="140" height="38" rx="8" fill="#11161f" stroke="#10b981" strokeWidth="1.8" />
          <text x="140" y="44" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="700">Client (Browser)</text>
          <rect x="470" y="20" width="140" height="38" rx="8" fill="#11161f" stroke="#f59e0b" strokeWidth="1.8" />
          <text x="540" y="44" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="700">Server (:443)</text>

          <line x1="140" y1="58" x2="140" y2="255" stroke="#273244" strokeWidth="2" strokeDasharray="5 4" />
          <line x1="540" y1="58" x2="540" y2="255" stroke="#273244" strokeWidth="2" strokeDasharray="5 4" />

          <g style={{ opacity: op(activeStep, [0, 3]), transition: "opacity 250ms ease" }}>
            <line x1="145" y1="90" x2="532" y2="122" stroke="#10b981" strokeWidth="2.4" markerEnd="url(#arrowEm)" />
            <rect x="255" y="74" width="170" height="24" rx="5" fill="#11161f" />
            <text x="340" y="90" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">
              1. SYN (Seq = x)
            </text>
          </g>

          <g style={{ opacity: op(activeStep, [1]), transition: "opacity 250ms ease" }}>
            <line x1="535" y1="146" x2="148" y2="178" stroke="#f59e0b" strokeWidth="2.4" markerEnd="url(#arrowAm)" />
            <rect x="230" y="132" width="220" height="24" rx="5" fill="#11161f" />
            <text x="340" y="148" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="700">
              2. SYN-ACK (Seq = y, Ack = x+1)
            </text>
          </g>

          <g style={{ opacity: op(activeStep, [2, 3]), transition: "opacity 250ms ease" }}>
            <line x1="145" y1="202" x2="532" y2="232" stroke="#10b981" strokeWidth="2.4" markerEnd="url(#arrowEm)" />
            <rect x="250" y="188" width="180" height="24" rx="5" fill="#11161f" />
            <text x="340" y="204" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">
              3. ACK (Ack = y+1)
            </text>
          </g>

          <g style={{ opacity: op(activeStep, [2, 3]), transition: "opacity 250ms ease" }}>
            <rect x="205" y="242" width="270" height="26" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" strokeWidth="1.2" />
            <text x="340" y="259" textAnchor="middle" fill="#10b981" fontSize="11.5" fontWeight="700">
              ESTABLISHED · Data Transfer Begins
            </text>
          </g>
        </svg>
      );

    case "dns-resolution":
      return (
        <svg viewBox="0 0 680 280" className="h-auto w-full" role="img" aria-labelledby="diag-dns-title diag-dns-desc">
          <title id="diag-dns-title">DNS Resolution Flow</title>
          <desc id="diag-dns-desc">Browser queries Recursive Resolver, Root Server, TLD Server, and Authoritative Nameserver.</desc>
          <rect width="680" height="280" rx="12" fill="#090d12" />
          <defs>
            <marker id="dnsArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#10b981" />
            </marker>
            <marker id="dnsRet" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#f59e0b" />
            </marker>
          </defs>

          <g style={{ opacity: op(activeStep, [0, 3]), transition: "opacity 250ms ease" }}>
            <rect x="24" y="105" width="120" height="68" rx="10" fill="#11161f" stroke="#10b981" strokeWidth="1.8" />
            <text x="84" y="135" textAnchor="middle" fill="#e2e8f0" fontSize="12.5" fontWeight="700">Browser</text>
            <text x="84" y="154" textAnchor="middle" fill="#94a3b8" fontSize="10.5">cyberwallah.in?</text>
            <line x1="145" y1="126" x2="210" y2="126" stroke="#10b981" strokeWidth="2" markerEnd="url(#dnsArrow)" />
          </g>

          <rect x="215" y="105" width="145" height="68" rx="10" fill="#11161f" stroke="#10b981" strokeWidth="1.8" />
          <text x="287" y="133" textAnchor="middle" fill="#10b981" fontSize="12.5" fontWeight="700">Recursive Resolver</text>
          <text x="287" y="152" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">ISP / 1.1.1.1 / 8.8.8.8</text>

          <g style={{ opacity: op(activeStep, [1]), transition: "opacity 250ms ease" }}>
            <rect x="460" y="24" width="190" height="54" rx="9" fill="#11161f" stroke="#a78bfa" strokeWidth="1.6" />
            <text x="555" y="48" textAnchor="middle" fill="#a78bfa" fontSize="12" fontWeight="700">1. Root Server (.)</text>
            <text x="555" y="65" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">&quot;Ask the .in TLD server&quot;</text>
            <line x1="362" y1="118" x2="454" y2="54" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#dnsArrow)" />
          </g>

          <g style={{ opacity: op(activeStep, [1, 2]), transition: "opacity 250ms ease" }}>
            <rect x="460" y="112" width="190" height="54" rx="9" fill="#11161f" stroke="#f59e0b" strokeWidth="1.6" />
            <text x="555" y="136" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="700">2. TLD Server (.in)</text>
            <text x="555" y="153" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">&quot;Ask cyberwallah NS&quot;</text>
            <line x1="362" y1="139" x2="454" y2="139" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#dnsArrow)" />
          </g>

          <g style={{ opacity: op(activeStep, [2, 3]), transition: "opacity 250ms ease" }}>
            <rect x="460" y="200" width="190" height="54" rx="9" fill="#11161f" stroke="#10b981" strokeWidth="1.6" />
            <text x="555" y="224" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">3. Authoritative NS</text>
            <text x="555" y="241" textAnchor="middle" fill="#34d399" fontSize="10.5">Returns IP: 76.76.21.21</text>
            <line x1="362" y1="160" x2="454" y2="226" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#dnsArrow)" />
          </g>

          <g style={{ opacity: op(activeStep, [3]), transition: "opacity 250ms ease" }}>
            <line x1="210" y1="154" x2="145" y2="154" stroke="#f59e0b" strokeWidth="2.2" markerEnd="url(#dnsRet)" />
            <text x="177" y="170" textAnchor="middle" fill="#f59e0b" fontSize="10" fontWeight="700">IP cached</text>
          </g>
        </svg>
      );

    case "tls-handshake":
      return (
        <svg viewBox="0 0 680 280" className="h-auto w-full" role="img" aria-labelledby="diag-tls-title diag-tls-desc">
          <title id="diag-tls-title">HTTPS / TLS Handshake</title>
          <desc id="diag-tls-desc">ClientHello, ServerHello + Certificate, verification, and encrypted session.</desc>
          <rect width="680" height="280" rx="12" fill="#090d12" />
          <defs>
            <marker id="tlsEm" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#10b981" />
            </marker>
            <marker id="tlsAm" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#f59e0b" />
            </marker>
          </defs>
          <rect x="65" y="18" width="140" height="36" rx="8" fill="#11161f" stroke="#10b981" strokeWidth="1.8" />
          <text x="135" y="41" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="700">Browser</text>
          <rect x="475" y="18" width="140" height="36" rx="8" fill="#11161f" stroke="#f59e0b" strokeWidth="1.8" />
          <text x="545" y="41" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="700">cyberwallah.in</text>

          <line x1="135" y1="54" x2="135" y2="256" stroke="#273244" strokeWidth="2" strokeDasharray="5 4" />
          <line x1="545" y1="54" x2="545" y2="256" stroke="#273244" strokeWidth="2" strokeDasharray="5 4" />

          <g style={{ opacity: op(activeStep, [0]), transition: "opacity 250ms ease" }}>
            <line x1="140" y1="84" x2="537" y2="84" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#tlsEm)" />
            <text x="340" y="77" textAnchor="middle" fill="#10b981" fontSize="11.5" fontWeight="700">
              1. ClientHello (TLS 1.3 + Supported Ciphers + Key Share)
            </text>
          </g>

          <g style={{ opacity: op(activeStep, [1]), transition: "opacity 250ms ease" }}>
            <line x1="540" y1="128" x2="143" y2="128" stroke="#f59e0b" strokeWidth="2.2" markerEnd="url(#tlsAm)" />
            <text x="340" y="121" textAnchor="middle" fill="#f59e0b" fontSize="11.5" fontWeight="700">
              2. ServerHello + X.509 Certificate (Signed by CA)
            </text>
          </g>

          <g style={{ opacity: op(activeStep, [2]), transition: "opacity 250ms ease" }}>
            <rect x="44" y="150" width="182" height="36" rx="7" fill="#11161f" stroke="#38bdf8" strokeWidth="1.6" />
            <text x="135" y="172" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="700">
              3. Verify CA Signature &amp; ECDHE
            </text>
          </g>

          <g style={{ opacity: op(activeStep, [3]), transition: "opacity 250ms ease" }}>
            <rect x="170" y="206" width="340" height="42" rx="8" fill="rgba(16,185,129,0.14)" stroke="#10b981" strokeWidth="1.8" />
            <text x="340" y="225" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">
              4. Encrypted Tunnel Active (AES-GCM / ChaCha20)
            </text>
            <text x="340" y="241" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
              HTTPS requests &amp; responses protected against eavesdropping
            </text>
          </g>
        </svg>
      );

    case "firewall-dmz":
      return (
        <svg viewBox="0 0 680 270" className="h-auto w-full" role="img" aria-labelledby="diag-dmz-title diag-dmz-desc">
          <title id="diag-dmz-title">Firewall and DMZ Architecture</title>
          <desc id="diag-dmz-desc">Internet traffic passes outer firewall to DMZ, isolated by inner firewall from internal LAN.</desc>
          <rect width="680" height="270" rx="12" fill="#090d12" />
          <defs>
            <marker id="dmzArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#10b981" />
            </marker>
          </defs>

          <g style={{ opacity: op(activeStep, [0]), transition: "opacity 250ms ease" }}>
            <rect x="20" y="95" width="102" height="80" rx="10" fill="#1e151a" stroke="#f87171" strokeWidth="1.8" />
            <text x="71" y="130" textAnchor="middle" fill="#f87171" fontSize="12" fontWeight="700">Internet</text>
            <text x="71" y="148" textAnchor="middle" fill="#cbd5e1" fontSize="10">Untrusted</text>
            <rect x="148" y="65" width="58" height="140" rx="8" fill="#2c1d07" stroke="#f59e0b" strokeWidth="1.8" />
            <text x="177" y="131" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="700">Outer</text>
            <text x="177" y="146" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="700">FW</text>
            <line x1="122" y1="135" x2="145" y2="135" stroke="#10b981" strokeWidth="2" markerEnd="url(#dmzArrow)" />
            <line x1="206" y1="135" x2="230" y2="135" stroke="#10b981" strokeWidth="2" markerEnd="url(#dmzArrow)" />
          </g>

          <g style={{ opacity: op(activeStep, [1]), transition: "opacity 250ms ease" }}>
            <rect x="234" y="42" width="176" height="186" rx="12" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="6 4" />
            <text x="322" y="64" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="700">DMZ (Buffer Zone)</text>
            <rect x="252" y="82" width="140" height="52" rx="8" fill="#11161f" stroke="#38bdf8" strokeWidth="1.4" />
            <text x="322" y="106" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="600">Public Web Server</text>
            <text x="322" y="122" textAnchor="middle" fill="#94a3b8" fontSize="10">Ports 80 / 443</text>
            <rect x="252" y="150" width="140" height="52" rx="8" fill="#11161f" stroke="#38bdf8" strokeWidth="1.4" />
            <text x="322" y="174" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="600">Mail / DNS Relay</text>
            <text x="322" y="190" textAnchor="middle" fill="#94a3b8" fontSize="10">Isolated from LAN</text>
          </g>

          <g style={{ opacity: op(activeStep, [2]), transition: "opacity 250ms ease" }}>
            <rect x="438" y="65" width="58" height="140" rx="8" fill="#2c1d07" stroke="#f59e0b" strokeWidth="1.8" />
            <text x="467" y="131" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="700">Inner</text>
            <text x="467" y="146" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="700">FW</text>
            <rect x="524" y="65" width="136" height="140" rx="10" fill="rgba(16,185,129,0.1)" stroke="#10b981" strokeWidth="1.8" />
            <text x="592" y="96" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">Internal LAN</text>
            <text x="592" y="122" textAnchor="middle" fill="#e2e8f0" fontSize="11">Database Server</text>
            <text x="592" y="142" textAnchor="middle" fill="#e2e8f0" fontSize="11">Employee PCs</text>
            <text x="592" y="176" textAnchor="middle" fill="#94a3b8" fontSize="10">Strictly Restricted</text>
            <line x1="410" y1="135" x2="435" y2="135" stroke="#10b981" strokeWidth="2" markerEnd="url(#dmzArrow)" />
            <line x1="496" y1="135" x2="520" y2="135" stroke="#10b981" strokeWidth="2" markerEnd="url(#dmzArrow)" />
          </g>
        </svg>
      );

    case "symmetric-vs-asymmetric":
      return (
        <svg viewBox="0 0 680 280" className="h-auto w-full" role="img" aria-labelledby="diag-sym-title diag-sym-desc">
          <title id="diag-sym-title">Symmetric vs Asymmetric Encryption</title>
          <desc id="diag-sym-desc">Symmetric uses one shared key; Asymmetric uses a Public and Private key pair.</desc>
          <rect width="680" height="280" rx="12" fill="#090d12" />
          <defs>
            <marker id="symArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#10b981" />
            </marker>
          </defs>

          <g style={{ opacity: op(activeStep, [0, 2]), transition: "opacity 250ms ease" }}>
            <rect x="24" y="20" width="632" height="110" rx="10" fill="#11161f" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="42" y="44" fill="#38bdf8" fontSize="12.5" fontWeight="700">
              SYMMETRIC ENCRYPTION (AES, ChaCha20) — 1 Shared Secret Key
            </text>
            <rect x="42" y="62" width="110" height="46" rx="8" fill="#090d12" stroke="#64748b" />
            <text x="97" y="89" textAnchor="middle" fill="#e2e8f0" fontSize="12">Plaintext</text>
            <rect x="205" y="62" width="115" height="46" rx="8" fill="#122b3a" stroke="#38bdf8" />
            <text x="262" y="83" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">Encrypt</text>
            <text x="262" y="99" textAnchor="middle" fill="#38bdf8" fontSize="10.5">Secret Key K</text>
            <rect x="372" y="62" width="115" height="46" rx="8" fill="#122b3a" stroke="#38bdf8" />
            <text x="429" y="83" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">Decrypt</text>
            <text x="429" y="99" textAnchor="middle" fill="#38bdf8" fontSize="10.5">Same Key K</text>
            <rect x="536" y="62" width="102" height="46" rx="8" fill="#090d12" stroke="#10b981" />
            <text x="587" y="89" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">Plaintext</text>
            <line x1="152" y1="85" x2="201" y2="85" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#symArrow)" />
            <line x1="320" y1="85" x2="368" y2="85" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#symArrow)" />
            <line x1="487" y1="85" x2="532" y2="85" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#symArrow)" />
          </g>

          <g style={{ opacity: op(activeStep, [1, 2]), transition: "opacity 250ms ease" }}>
            <rect x="24" y="150" width="632" height="110" rx="10" fill="#11161f" stroke="#10b981" strokeWidth="1.5" />
            <text x="42" y="174" fill="#10b981" fontSize="12.5" fontWeight="700">
              ASYMMETRIC ENCRYPTION (RSA, ECC) — Public + Private Key Pair
            </text>
            <rect x="42" y="192" width="110" height="46" rx="8" fill="#090d12" stroke="#64748b" />
            <text x="97" y="219" textAnchor="middle" fill="#e2e8f0" fontSize="12">Plaintext</text>
            <rect x="205" y="192" width="122" height="46" rx="8" fill="#0b2d22" stroke="#10b981" />
            <text x="266" y="213" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">Encrypt</text>
            <text x="266" y="229" textAnchor="middle" fill="#10b981" fontSize="10.5">Receiver Public Key</text>
            <rect x="372" y="192" width="122" height="46" rx="8" fill="#2c1d07" stroke="#f59e0b" />
            <text x="433" y="213" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">Decrypt</text>
            <text x="433" y="229" textAnchor="middle" fill="#f59e0b" fontSize="10.5">Owner Private Key</text>
            <rect x="536" y="192" width="102" height="46" rx="8" fill="#090d12" stroke="#10b981" />
            <text x="587" y="219" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">Plaintext</text>
            <line x1="152" y1="215" x2="201" y2="215" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#symArrow)" />
            <line x1="327" y1="215" x2="368" y2="215" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#symArrow)" />
            <line x1="494" y1="215" x2="532" y2="215" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#symArrow)" />
          </g>
        </svg>
      );

    case "hashing-salting":
      return (
        <svg viewBox="0 0 680 250" className="h-auto w-full" role="img" aria-labelledby="diag-hash-title diag-hash-desc">
          <title id="diag-hash-title">Password Hashing and Salting Flow</title>
          <desc id="diag-hash-desc">Password + random salt enter Argon2/bcrypt to output a unique irreversible hash.</desc>
          <rect width="680" height="250" rx="12" fill="#090d12" />
          <defs>
            <marker id="hashArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#10b981" />
            </marker>
          </defs>

          <g style={{ opacity: op(activeStep, [0]), transition: "opacity 250ms ease" }}>
            <rect x="28" y="42" width="155" height="52" rx="8" fill="#11161f" stroke="#38bdf8" strokeWidth="1.6" />
            <text x="105" y="64" textAnchor="middle" fill="#94a3b8" fontSize="10.5">User Password</text>
            <text x="105" y="82" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700">&quot;Cyber123!&quot;</text>
            <rect x="28" y="140" width="155" height="52" rx="8" fill="#11161f" stroke="#f59e0b" strokeWidth="1.6" />
            <text x="105" y="162" textAnchor="middle" fill="#f59e0b" fontSize="10.5">Unique Random Salt</text>
            <text x="105" y="180" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700">&quot;x9Kp7mQz&quot;</text>
            <line x1="184" y1="68" x2="243" y2="108" stroke="#10b981" strokeWidth="2" markerEnd="url(#hashArrow)" />
            <line x1="184" y1="166" x2="243" y2="132" stroke="#10b981" strokeWidth="2" markerEnd="url(#hashArrow)" />
          </g>

          <g style={{ opacity: op(activeStep, [1]), transition: "opacity 250ms ease" }}>
            <rect x="248" y="80" width="175" height="82" rx="10" fill="#11161f" stroke="#10b981" strokeWidth="2" />
            <text x="335" y="112" textAnchor="middle" fill="#10b981" fontSize="13" fontWeight="700">Argon2id / bcrypt</text>
            <text x="335" y="132" textAnchor="middle" fill="#cbd5e1" fontSize="11">Slow One-Way KDF</text>
            <text x="335" y="148" textAnchor="middle" fill="#94a3b8" fontSize="10">(Cannot be reversed)</text>
          </g>

          <g style={{ opacity: op(activeStep, [2]), transition: "opacity 250ms ease" }}>
            <line x1="423" y1="121" x2="475" y2="121" stroke="#10b981" strokeWidth="2" markerEnd="url(#hashArrow)" />
            <rect x="480" y="80" width="172" height="82" rx="10" fill="#0b2d22" stroke="#10b981" strokeWidth="1.8" />
            <text x="566" y="108" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">Stored in Database</text>
            <text x="566" y="128" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontFamily="monospace">salt + $argon2id$...</text>
            <text x="566" y="146" textAnchor="middle" fill="#a7f3d0" fontSize="10">Blocks Rainbow Tables</text>
          </g>
        </svg>
      );

    case "sqli-defense":
      return (
        <svg viewBox="0 0 680 270" className="h-auto w-full" role="img" aria-labelledby="diag-sqli-title diag-sqli-desc">
          <title id="diag-sqli-title">SQL Injection vs Parameterized Query</title>
          <desc id="diag-sqli-desc">Vulnerable raw SQL concatenation vs safe parameterized query.</desc>
          <rect width="680" height="270" rx="12" fill="#090d12" />
          <g style={{ opacity: op(activeStep, [0]), transition: "opacity 250ms ease" }}>
            <rect x="24" y="20" width="632" height="104" rx="10" fill="#2a0f18" stroke="#f87171" strokeWidth="1.8" />
            <text x="42" y="45" fill="#f87171" fontSize="12.5" fontWeight="700">
              ATTACK MODE · String Concatenation (SQL Injection)
            </text>
            <text x="42" y="72" fill="#e2e8f0" fontSize="11.5" fontFamily="monospace">
              SELECT * FROM users WHERE email = &apos; &apos; OR &apos;1&apos;=&apos;1 &apos;
            </text>
            <text x="42" y="102" fill="#fca5a5" fontSize="11">
              Result: Condition is always TRUE → Attacker bypasses login or dumps entire table!
            </text>
          </g>

          <g style={{ opacity: op(activeStep, [1]), transition: "opacity 250ms ease" }}>
            <rect x="24" y="144" width="632" height="104" rx="10" fill="#052e23" stroke="#10b981" strokeWidth="1.8" />
            <text x="42" y="169" fill="#10b981" fontSize="12.5" fontWeight="700">
              DEFENSE MODE · Parameterized Query (Prepared Statement)
            </text>
            <text x="42" y="196" fill="#e2e8f0" fontSize="11.5" fontFamily="monospace">
              SELECT * FROM users WHERE email = $1   |   $1 = &quot;&apos; OR &apos;1&apos;=&apos;1&quot;
            </text>
            <text x="42" y="226" fill="#a7f3d0" fontSize="11">
              Result: Database treats input strictly as literal text, never executable SQL commands.
            </text>
          </g>
        </svg>
      );

    case "mitm-vs-vpn":
      return (
        <svg viewBox="0 0 680 270" className="h-auto w-full" role="img" aria-labelledby="diag-vpn-title diag-vpn-desc">
          <title id="diag-vpn-title">MITM Attack vs VPN Tunnel</title>
          <desc id="diag-vpn-desc">Unencrypted Wi-Fi interception vs encrypted VPN tunnel.</desc>
          <rect width="680" height="270" rx="12" fill="#090d12" />
          <defs>
            <marker id="vpnRed" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#f87171" />
            </marker>
            <marker id="vpnGreen" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#10b981" />
            </marker>
          </defs>

          <g style={{ opacity: op(activeStep, [0]), transition: "opacity 250ms ease" }}>
            <rect x="24" y="18" width="632" height="106" rx="10" fill="#1e1320" stroke="#f87171" strokeWidth="1.5" />
            <text x="40" y="40" fill="#f87171" fontSize="12" fontWeight="700">
              WITHOUT PROTECTION (Man-in-the-Middle Risk on Public Wi-Fi)
            </text>
            <rect x="44" y="58" width="110" height="44" rx="7" fill="#11161f" stroke="#94a3b8" />
            <text x="99" y="84" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">Your Laptop</text>
            <rect x="275" y="54" width="130" height="52" rx="7" fill="#450a0a" stroke="#f87171" />
            <text x="340" y="77" textAnchor="middle" fill="#f87171" fontSize="11.5" fontWeight="700">MITM Attacker</text>
            <text x="340" y="94" textAnchor="middle" fill="#fca5a5" fontSize="10">Reads / Alters Packets</text>
            <rect x="524" y="58" width="110" height="44" rx="7" fill="#11161f" stroke="#94a3b8" />
            <text x="579" y="84" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">Router / Web</text>
            <line x1="154" y1="80" x2="270" y2="80" stroke="#f87171" strokeWidth="2" markerEnd="url(#vpnRed)" />
            <line x1="405" y1="80" x2="519" y2="80" stroke="#f87171" strokeWidth="2" markerEnd="url(#vpnRed)" />
          </g>

          <g style={{ opacity: op(activeStep, [1]), transition: "opacity 250ms ease" }}>
            <rect x="24" y="144" width="632" height="106" rx="10" fill="#071f1a" stroke="#10b981" strokeWidth="1.5" />
            <text x="40" y="166" fill="#10b981" fontSize="12" fontWeight="700">
              WITH ENCRYPTED VPN TUNNEL (WireGuard / IPsec)
            </text>
            <rect x="44" y="184" width="110" height="44" rx="7" fill="#11161f" stroke="#10b981" />
            <text x="99" y="210" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">Your Laptop</text>
            <rect x="194" y="184" width="290" height="44" rx="22" fill="#0b2d22" stroke="#10b981" strokeWidth="2" />
            <text x="339" y="204" textAnchor="middle" fill="#10b981" fontSize="11.5" fontWeight="700">
              Encrypted Tunnel (Ciphertext Only)
            </text>
            <text x="339" y="219" textAnchor="middle" fill="#a7f3d0" fontSize="10">
              Local Wi-Fi snoops see unreadable bytes
            </text>
            <rect x="524" y="184" width="110" height="44" rx="7" fill="#11161f" stroke="#10b981" />
            <text x="579" y="210" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">VPN Gateway</text>
            <line x1="154" y1="206" x2="190" y2="206" stroke="#10b981" strokeWidth="2" markerEnd="url(#vpnGreen)" />
            <line x1="484" y1="206" x2="519" y2="206" stroke="#10b981" strokeWidth="2" markerEnd="url(#vpnGreen)" />
          </g>
        </svg>
      );

    case "xss-flow":
      return (
        <svg viewBox="0 0 680 260" className="h-auto w-full" role="img" aria-labelledby="diag-xss-title diag-xss-desc">
          <title id="diag-xss-title">Cross-Site Scripting Flow and Defense</title>
          <desc id="diag-xss-desc">Attacker script stored/reflected by vulnerable app executes in victim browser unless defended.</desc>
          <rect width="680" height="260" rx="12" fill="#090d12" />
          <defs>
            <marker id="xssRed" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#f87171" />
            </marker>
          </defs>
          <g style={{ opacity: op(activeStep, [0]), transition: "opacity 250ms ease" }}>
            <rect x="26" y="34" width="165" height="86" rx="10" fill="#2a0f18" stroke="#f87171" strokeWidth="1.6" />
            <text x="108" y="60" textAnchor="middle" fill="#f87171" fontSize="12" fontWeight="700">1. Attacker Payload</text>
            <text x="108" y="84" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontFamily="monospace">&lt;script&gt;steal()&lt;/script&gt;</text>
            <text x="108" y="104" textAnchor="middle" fill="#fca5a5" fontSize="10">Submitted to comment box</text>
            <rect x="255" y="34" width="170" height="86" rx="10" fill="#11161f" stroke="#38bdf8" strokeWidth="1.6" />
            <text x="340" y="60" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="700">2. Vulnerable Site</text>
            <text x="340" y="83" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Saves or reflects raw HTML</text>
            <text x="340" y="102" textAnchor="middle" fill="#94a3b8" fontSize="10">without escaping &lt; &gt;</text>
            <line x1="191" y1="77" x2="250" y2="77" stroke="#f87171" strokeWidth="2" markerEnd="url(#xssRed)" />
          </g>

          <g style={{ opacity: op(activeStep, [1]), transition: "opacity 250ms ease" }}>
            <line x1="425" y1="77" x2="483" y2="77" stroke="#f87171" strokeWidth="2" markerEnd="url(#xssRed)" />
            <rect x="488" y="34" width="166" height="86" rx="10" fill="#2c1d07" stroke="#f59e0b" strokeWidth="1.6" />
            <text x="571" y="60" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="700">3. Victim Browser</text>
            <text x="571" y="83" textAnchor="middle" fill="#e2e8f0" fontSize="10.5">Executes script as</text>
            <text x="571" y="102" textAnchor="middle" fill="#fde68a" fontSize="10">trusted site origin</text>
          </g>

          <g style={{ opacity: op(activeStep, [2]), transition: "opacity 250ms ease" }}>
            <rect x="26" y="148" width="628" height="84" rx="10" fill="#052e23" stroke="#10b981" strokeWidth="1.6" />
            <text x="46" y="176" fill="#10b981" fontSize="12.5" fontWeight="700">
              DEFENSE IN DEPTH AGAINST XSS
            </text>
            <text x="46" y="200" fill="#e2e8f0" fontSize="11.5">
              1. Output Encoding (&amp;lt;script&amp;gt;)  ·  2. HttpOnly Cookies  ·  3. Strict Content-Security-Policy (CSP)
            </text>
            <text x="46" y="220" fill="#a7f3d0" fontSize="10.5">
              Never inject raw untrusted HTML into DOM sinks like innerHTML or dangerouslySetInnerHTML.
            </text>
          </g>
        </svg>
      );

    case "zero-trust":
      return (
        <svg viewBox="0 0 680 270" className="h-auto w-full" role="img" aria-labelledby="diag-zt-title diag-zt-desc">
          <title id="diag-zt-title">Zero Trust Architecture Diagram</title>
          <desc id="diag-zt-desc">Every request passes through Policy Engine verifying MFA, device health, and least privilege.</desc>
          <rect width="680" height="270" rx="12" fill="#090d12" />
          <defs>
            <marker id="ztArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#10b981" />
            </marker>
          </defs>

          <g style={{ opacity: op(activeStep, [0]), transition: "opacity 250ms ease" }}>
            <rect x="24" y="42" width="150" height="80" rx="9" fill="#11161f" stroke="#38bdf8" />
            <text x="99" y="74" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700">Remote Student</text>
            <text x="99" y="94" textAnchor="middle" fill="#94a3b8" fontSize="10.5">Coffee Shop Wi-Fi</text>
            <rect x="24" y="148" width="150" height="80" rx="9" fill="#11161f" stroke="#f59e0b" />
            <text x="99" y="180" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700">HQ Employee</text>
            <text x="99" y="200" textAnchor="middle" fill="#94a3b8" fontSize="10.5">Office LAN (Untrusted)</text>
            <line x1="174" y1="82" x2="230" y2="108" stroke="#10b981" strokeWidth="2" markerEnd="url(#ztArrow)" />
            <line x1="174" y1="188" x2="230" y2="162" stroke="#10b981" strokeWidth="2" markerEnd="url(#ztArrow)" />
          </g>

          <g style={{ opacity: op(activeStep, [1]), transition: "opacity 250ms ease" }}>
            <rect x="235" y="42" width="210" height="186" rx="12" fill="#11161f" stroke="#10b981" strokeWidth="2" />
            <text x="340" y="72" textAnchor="middle" fill="#10b981" fontSize="13" fontWeight="700">ZERO TRUST ENGINE</text>
            <text x="340" y="96" textAnchor="middle" fill="#e2e8f0" fontSize="11">✓ Verify Identity + MFA</text>
            <text x="340" y="122" textAnchor="middle" fill="#e2e8f0" fontSize="11">✓ Check Device Health / OS</text>
            <text x="340" y="148" textAnchor="middle" fill="#e2e8f0" fontSize="11">✓ Enforce Least Privilege</text>
            <text x="340" y="182" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700">Per-Request Verification</text>
            <text x="340" y="202" textAnchor="middle" fill="#94a3b8" fontSize="10">No implicit network trust</text>

            <line x1="445" y1="104" x2="501" y2="84" stroke="#10b981" strokeWidth="2" markerEnd="url(#ztArrow)" />
            <line x1="445" y1="166" x2="501" y2="184" stroke="#10b981" strokeWidth="2" markerEnd="url(#ztArrow)" />
            <rect x="506" y="48" width="148" height="68" rx="9" fill="#0b2d22" stroke="#10b981" />
            <text x="580" y="79" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">Student Portal</text>
            <text x="580" y="97" textAnchor="middle" fill="#a7f3d0" fontSize="10">Scoped Access Only</text>
            <rect x="506" y="152" width="148" height="68" rx="9" fill="#11161f" stroke="#f59e0b" />
            <text x="580" y="183" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="700">Finance DB</text>
            <text x="580" y="201" textAnchor="middle" fill="#fde68a" fontSize="10">Blocked Unless Admin</text>
          </g>
        </svg>
      );

    case "api-security-flow":
      return (
        <svg viewBox="0 0 680 260" className="h-auto w-full" role="img" aria-labelledby="diag-api-title diag-api-desc">
          <title id="diag-api-title">API Security Defense Pipeline</title>
          <desc id="diag-api-desc">API Gateway checks rate limits and schema, AuthN verifies JWT, AuthZ checks BFLA role and BOLA object ownership.</desc>
          <rect width="680" height="260" rx="12" fill="#090d12" />
          <defs>
            <marker id="apiArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#10b981" />
            </marker>
          </defs>

          <rect x="20" y="76" width="102" height="90" rx="9" fill="#11161f" stroke="#94a3b8" />
          <text x="71" y="114" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700">Mobile / Web</text>
          <text x="71" y="133" textAnchor="middle" fill="#94a3b8" fontSize="10">GET /orders/42</text>

          <g style={{ opacity: op(activeStep, [0]), transition: "opacity 250ms ease" }}>
            <line x1="122" y1="121" x2="148" y2="121" stroke="#10b981" strokeWidth="2" markerEnd="url(#apiArrow)" />
            <rect x="152" y="54" width="136" height="134" rx="9" fill="#11161f" stroke="#f59e0b" strokeWidth="1.8" />
            <text x="220" y="82" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="700">1. API Gateway</text>
            <text x="220" y="108" textAnchor="middle" fill="#e2e8f0" fontSize="10.5">✓ Rate Limit (429)</text>
            <text x="220" y="128" textAnchor="middle" fill="#e2e8f0" fontSize="10.5">✓ Schema / Size Cap</text>
            <text x="220" y="148" textAnchor="middle" fill="#e2e8f0" fontSize="10.5">✓ CORS Allowlist</text>
            <text x="220" y="170" textAnchor="middle" fill="#94a3b8" fontSize="9.5">Stops Bots &amp; DoS</text>
          </g>

          <g style={{ opacity: op(activeStep, [1]), transition: "opacity 250ms ease" }}>
            <line x1="288" y1="121" x2="314" y2="121" stroke="#10b981" strokeWidth="2" markerEnd="url(#apiArrow)" />
            <rect x="318" y="54" width="144" height="134" rx="9" fill="#11161f" stroke="#38bdf8" strokeWidth="1.8" />
            <text x="390" y="82" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="700">2. AuthN Check</text>
            <text x="390" y="108" textAnchor="middle" fill="#e2e8f0" fontSize="10.5">✓ Verify JWT Sig</text>
            <text x="390" y="128" textAnchor="middle" fill="#e2e8f0" fontSize="10.5">✓ Check exp &amp; iss</text>
            <text x="390" y="148" textAnchor="middle" fill="#e2e8f0" fontSize="10.5">✓ OAuth Scopes</text>
            <text x="390" y="170" textAnchor="middle" fill="#94a3b8" fontSize="9.5">401 if unverified</text>
          </g>

          <g style={{ opacity: op(activeStep, [2]), transition: "opacity 250ms ease" }}>
            <line x1="462" y1="121" x2="488" y2="121" stroke="#10b981" strokeWidth="2" markerEnd="url(#apiArrow)" />
            <rect x="492" y="54" width="168" height="134" rx="9" fill="#0b2d22" stroke="#10b981" strokeWidth="1.8" />
            <text x="576" y="82" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">3. AuthZ + DB</text>
            <text x="576" y="108" textAnchor="middle" fill="#e2e8f0" fontSize="10.5">✓ Role Check (BFLA)</text>
            <text x="576" y="128" textAnchor="middle" fill="#e2e8f0" fontSize="10.5">✓ Owner Check (BOLA)</text>
            <text x="576" y="148" textAnchor="middle" fill="#e2e8f0" fontSize="10.5">✓ Field Allowlist (BOPLA)</text>
            <text x="576" y="170" textAnchor="middle" fill="#a7f3d0" fontSize="9.5">403 if unauthorized</text>
          </g>
        </svg>
      );

    case "llm-guardrails-flow":
      return (
        <svg viewBox="0 0 680 260" className="h-auto w-full" role="img" aria-labelledby="diag-llm-title diag-llm-desc">
          <title id="diag-llm-title">LLM Prompt Injection and AI Guardrails Flow</title>
          <desc id="diag-llm-desc">Input guardrail screens prompts and RAG docs before LLM and scoped tool sandbox, and output guardrail blocks secret leaks.</desc>
          <rect width="680" height="260" rx="12" fill="#090d12" />
          <defs>
            <marker id="llmArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#10b981" />
            </marker>
          </defs>

          <g style={{ opacity: op(activeStep, [0]), transition: "opacity 250ms ease" }}>
            <rect x="20" y="42" width="128" height="72" rx="8" fill="#2a0f18" stroke="#f87171" />
            <text x="84" y="70" textAnchor="middle" fill="#f87171" fontSize="11.5" fontWeight="700">User Prompt</text>
            <text x="84" y="90" textAnchor="middle" fill="#fca5a5" fontSize="9.5">Direct Injection Risk</text>

            <rect x="20" y="138" width="128" height="72" rx="8" fill="#2c1d07" stroke="#f59e0b" />
            <text x="84" y="166" textAnchor="middle" fill="#f59e0b" fontSize="11.5" fontWeight="700">RAG Docs / Web</text>
            <text x="84" y="186" textAnchor="middle" fill="#fde68a" fontSize="9.5">Indirect Injection Risk</text>

            <rect x="176" y="62" width="128" height="128" rx="9" fill="#11161f" stroke="#10b981" strokeWidth="1.8" />
            <text x="240" y="92" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">1. Input</text>
            <text x="240" y="109" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">Guardrail</text>
            <text x="240" y="136" textAnchor="middle" fill="#e2e8f0" fontSize="10">Prompt Shield</text>
            <text x="240" y="154" textAnchor="middle" fill="#e2e8f0" fontSize="10">Token Cap + ACL</text>

            <line x1="148" y1="78" x2="172" y2="104" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#llmArrow)" />
            <line x1="148" y1="174" x2="172" y2="148" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#llmArrow)" />
          </g>

          <g style={{ opacity: op(activeStep, [1]), transition: "opacity 250ms ease" }}>
            <line x1="304" y1="126" x2="328" y2="126" stroke="#10b981" strokeWidth="2" markerEnd="url(#llmArrow)" />
            <rect x="332" y="62" width="162" height="128" rx="9" fill="#11161f" stroke="#38bdf8" strokeWidth="1.8" />
            <text x="413" y="92" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="700">2. LLM + Tool</text>
            <text x="413" y="109" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="700">Sandbox</text>
            <text x="413" y="136" textAnchor="middle" fill="#e2e8f0" fontSize="10">Least-Privilege Tools</text>
            <text x="413" y="154" textAnchor="middle" fill="#e2e8f0" fontSize="10">Human Confirm Write</text>
            <text x="413" y="172" textAnchor="middle" fill="#94a3b8" fontSize="9.5">Blocks Excessive Agency</text>
          </g>

          <g style={{ opacity: op(activeStep, [2]), transition: "opacity 250ms ease" }}>
            <line x1="494" y1="126" x2="518" y2="126" stroke="#10b981" strokeWidth="2" markerEnd="url(#llmArrow)" />
            <rect x="522" y="62" width="138" height="128" rx="9" fill="#0b2d22" stroke="#10b981" strokeWidth="1.8" />
            <text x="591" y="92" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">3. Output</text>
            <text x="591" y="109" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">Guardrail</text>
            <text x="591" y="136" textAnchor="middle" fill="#e2e8f0" fontSize="10">Redact PII / Keys</text>
            <text x="591" y="154" textAnchor="middle" fill="#e2e8f0" fontSize="10">Schema Validation</text>
            <text x="591" y="172" textAnchor="middle" fill="#a7f3d0" fontSize="9.5">Safe User Reply</text>
          </g>
        </svg>
      );

    case "mobile-ssl-pinning":
      return (
        <svg viewBox="0 0 680 270" className="h-auto w-full" role="img" aria-labelledby="diag-pin-title diag-pin-desc">
          <title id="diag-pin-title">Mobile Certificate Pinning vs MITM Proxy</title>
          <desc id="diag-pin-desc">Standard TLS trusts user-installed proxy CA; Certificate Pinning rejects any certificate not matching the pinned SPKI hash.</desc>
          <rect width="680" height="270" rx="12" fill="#090d12" />
          <defs>
            <marker id="pinRed" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#f87171" />
            </marker>
            <marker id="pinGreen" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#10b981" />
            </marker>
          </defs>

          <g style={{ opacity: op(activeStep, [0]), transition: "opacity 250ms ease" }}>
            <rect x="24" y="18" width="632" height="106" rx="10" fill="#1e1320" stroke="#f87171" strokeWidth="1.5" />
            <text x="40" y="40" fill="#f87171" fontSize="12" fontWeight="700">
              WITHOUT PINNING (Trusts OS User CA Store → Proxy Can Decrypt)
            </text>
            <rect x="44" y="58" width="128" height="44" rx="7" fill="#11161f" stroke="#94a3b8" />
            <text x="108" y="84" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">Mobile App</text>
            <rect x="255" y="54" width="170" height="52" rx="7" fill="#450a0a" stroke="#f87171" />
            <text x="340" y="77" textAnchor="middle" fill="#f87171" fontSize="11.5" fontWeight="700">MITM Proxy Cert</text>
            <text x="340" y="94" textAnchor="middle" fill="#fca5a5" fontSize="10">Signed by user-installed CA</text>
            <rect x="510" y="58" width="124" height="44" rx="7" fill="#11161f" stroke="#94a3b8" />
            <text x="572" y="84" textAnchor="middle" fill="#e2e8f0" fontSize="11.5">Bank API</text>
            <line x1="172" y1="80" x2="250" y2="80" stroke="#f87171" strokeWidth="2" markerEnd="url(#pinRed)" />
            <line x1="425" y1="80" x2="505" y2="80" stroke="#f87171" strokeWidth="2" markerEnd="url(#pinRed)" />
          </g>

          <g style={{ opacity: op(activeStep, [1]), transition: "opacity 250ms ease" }}>
            <rect x="24" y="144" width="632" height="106" rx="10" fill="#071f1a" stroke="#10b981" strokeWidth="1.5" />
            <text x="40" y="166" fill="#10b981" fontSize="12" fontWeight="700">
              WITH CERTIFICATE PINNING (Checks Hardcoded SPKI Key Hash)
            </text>
            <rect x="44" y="184" width="128" height="44" rx="7" fill="#11161f" stroke="#10b981" />
            <text x="108" y="204" textAnchor="middle" fill="#e2e8f0" fontSize="11">Mobile App</text>
            <text x="108" y="219" textAnchor="middle" fill="#10b981" fontSize="9.5">Pins SPKI Hash</text>
            <rect x="255" y="180" width="170" height="52" rx="7" fill="#11161f" stroke="#f59e0b" />
            <text x="340" y="203" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="700">Rogue Proxy Rejected</text>
            <text x="340" y="220" textAnchor="middle" fill="#fde68a" fontSize="9.5">Hash mismatch → Connection aborted</text>
            <rect x="510" y="184" width="124" height="44" rx="7" fill="#0b2d22" stroke="#10b981" />
            <text x="572" y="210" textAnchor="middle" fill="#10b981" fontSize="11.5" fontWeight="700">Pinned Bank API</text>
            <line x1="172" y1="206" x2="250" y2="206" stroke="#10b981" strokeWidth="2" markerEnd="url(#pinGreen)" />
          </g>
        </svg>
      );

    case "owasp-vapt-workflow":
      return (
        <svg viewBox="0 0 680 250" className="h-auto w-full" role="img" aria-labelledby="diag-vapt-title diag-vapt-desc">
          <title id="diag-vapt-title">OWASP VAPT Audit Workflow</title>
          <desc id="diag-vapt-desc">Four-stage VAPT pipeline: Scope and OWASP selection, VA scan plus manual PT, CVSS report, and patch re-test sign-off.</desc>
          <rect width="680" height="250" rx="12" fill="#040506" />
          <defs>
            <marker id="vaptArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#22d3ee" />
            </marker>
          </defs>

          <g style={{ opacity: op(activeStep, [0]), transition: "opacity 250ms ease" }}>
            <rect x="20" y="54" width="142" height="142" rx="10" fill="#0d111a" stroke="#a855f7" strokeWidth="1.8" />
            <text x="91" y="84" textAnchor="middle" fill="#c084fc" fontSize="12" fontWeight="700">1. Scope &amp; OWASP</text>
            <text x="91" y="112" textAnchor="middle" fill="#e6e6e6" fontSize="10.5">Web (A01–A10)</text>
            <text x="91" y="130" textAnchor="middle" fill="#e6e6e6" fontSize="10.5">API (API1–API10)</text>
            <text x="91" y="148" textAnchor="middle" fill="#e6e6e6" fontSize="10.5">Mobile (M1–M10)</text>
            <text x="91" y="166" textAnchor="middle" fill="#e6e6e6" fontSize="10.5">LLM (LLM01–10)</text>
            <line x1="162" y1="125" x2="184" y2="125" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#vaptArrow)" />
          </g>

          <g style={{ opacity: op(activeStep, [1]), transition: "opacity 250ms ease" }}>
            <rect x="188" y="54" width="146" height="142" rx="10" fill="#0d111a" stroke="#22d3ee" strokeWidth="1.8" />
            <text x="261" y="84" textAnchor="middle" fill="#22d3ee" fontSize="12" fontWeight="700">2. VA + Manual PT</text>
            <text x="261" y="112" textAnchor="middle" fill="#e6e6e6" fontSize="10.5">SAST / SCA / DAST</text>
            <text x="261" y="132" textAnchor="middle" fill="#e6e6e6" fontSize="10.5">IDOR / BOLA Testing</text>
            <text x="261" y="152" textAnchor="middle" fill="#e6e6e6" fontSize="10.5">Auth &amp; Logic Abuse</text>
            <text x="261" y="172" textAnchor="middle" fill="#9c9c9d" fontSize="9.5">Ethical Exploitation</text>
            <line x1="334" y1="125" x2="356" y2="125" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#vaptArrow)" />
          </g>

          <g style={{ opacity: op(activeStep, [2]), transition: "opacity 250ms ease" }}>
            <rect x="360" y="54" width="142" height="142" rx="10" fill="#0d111a" stroke="#ff3d8b" strokeWidth="1.8" />
            <text x="431" y="84" textAnchor="middle" fill="#ff3d8b" fontSize="12" fontWeight="700">3. VAPT Report</text>
            <text x="431" y="112" textAnchor="middle" fill="#e6e6e6" fontSize="10.5">CVSS Risk Score</text>
            <text x="431" y="132" textAnchor="middle" fill="#e6e6e6" fontSize="10.5">Reproducible PoC</text>
            <text x="431" y="152" textAnchor="middle" fill="#e6e6e6" fontSize="10.5">OWASP Mapping</text>
            <text x="431" y="172" textAnchor="middle" fill="#9c9c9d" fontSize="9.5">Remediation Steps</text>
            <line x1="502" y1="125" x2="524" y2="125" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#vaptArrow)" />
          </g>

          <g style={{ opacity: op(activeStep, [3]), transition: "opacity 250ms ease" }}>
            <rect x="528" y="54" width="132" height="142" rx="10" fill="#071f1a" stroke="#59d499" strokeWidth="1.8" />
            <text x="594" y="84" textAnchor="middle" fill="#59d499" fontSize="12" fontWeight="700">4. Patch &amp; Sign</text>
            <text x="594" y="112" textAnchor="middle" fill="#e6e6e6" fontSize="10.5">Dev Fixes Code</text>
            <text x="594" y="132" textAnchor="middle" fill="#e6e6e6" fontSize="10.5">Auditor Re-Tests</text>
            <text x="594" y="152" textAnchor="middle" fill="#e6e6e6" fontSize="10.5">PCI-DSS / ISO</text>
            <text x="594" y="172" textAnchor="middle" fill="#59d499" fontSize="10" fontWeight="700">Safe-to-Host Cert</text>
          </g>
        </svg>
      );
  }
}

export function TermDiagram({ diagramId, compact = false }: TermDiagramProps) {
  const meta = DIAGRAMS[diagramId];
  const totalSteps = meta.howToRead.length;
  // -1 means "All Overview", 0..totalSteps-1 highlights individual step
  const [activeStep, setActiveStep] = useState<number>(-1);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1 >= totalSteps ? 0 : prev + 1));
    }, 2200);
    return () => window.clearInterval(timer);
  }, [playing, totalSteps]);

  const handleTogglePlay = () => {
    if (!playing && activeStep === -1) {
      setActiveStep(0);
    }
    setPlaying((prev) => !prev);
  };

  return (
    <figure className="ray-card overflow-hidden p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-medium text-white sm:text-lg">
            {meta.title}
          </h3>
          <p className="text-xs text-[#9c9c9d] sm:text-sm">{meta.subtitle}</p>
        </div>

        {/* Interactive Playback & Step Controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-pressed={playing}
            className={`inline-flex min-h-[40px] items-center gap-1.5 px-3 text-xs ${
              playing ? "ray-btn-mist" : "ray-btn-dark"
            }`}
          >
            {playing ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />
                <span>Step Play</span>
              </>
            )}
          </button>

          <button
            type="button"
            aria-label="Previous diagram step"
            onClick={() => {
              setPlaying(false);
              setActiveStep((prev) => (prev <= 0 ? totalSteps - 1 : prev - 1));
            }}
            className="ray-btn-dark inline-flex h-10 w-10 items-center justify-center"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Next diagram step"
            onClick={() => {
              setPlaying(false);
              setActiveStep((prev) => (prev + 1 >= totalSteps ? 0 : prev + 1));
            }}
            className="ray-btn-dark inline-flex h-10 w-10 items-center justify-center"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>

          {activeStep !== -1 && (
            <button
              type="button"
              aria-label="Reset diagram overview"
              onClick={() => {
                setPlaying(false);
                setActiveStep(-1);
              }}
              className="ray-btn-dark inline-flex h-10 items-center gap-1 px-3 text-[11px]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>All</span>
            </button>
          )}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#060911]">
        <DiagramSvg diagramId={diagramId} activeStep={activeStep} />
      </div>

      {!compact && (
        <figcaption className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[12px] font-medium text-[#9c9c9d]">
              Click any step below to highlight it on the diagram
            </p>
            <span className="font-sans text-[11px] font-semibold tracking-wide text-slate-400">
              {activeStep === -1 ? "Full Overview" : `Step ${activeStep + 1} of ${totalSteps}`}
            </span>
          </div>

          <div className="space-y-1.5">
            {meta.howToRead.map((step, i) => {
              const isSelected = activeStep === i;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setActiveStep((prev) => (prev === i ? -1 : i));
                  }}
                  aria-pressed={isSelected}
                  className={`flex w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                    isSelected
                      ? "border-[#ff3d8b]/50 bg-[#2a1220]/60 text-white"
                      : "border-[#242527] bg-transparent text-[#9c9c9d] hover:border-[#363739] hover:text-white"
                  }`}
                >
                  <span
                    className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-xs font-medium ${
                      isSelected
                        ? "bg-[#e6e6e6] text-[#454647]"
                        : "bg-[#111214] text-[#9c9c9d]"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span>
                    <FormattedText text={step} />
                  </span>
                </button>
              );
            })}
          </div>
        </figcaption>
      )}
    </figure>
  );
}
