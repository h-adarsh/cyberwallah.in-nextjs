"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Line, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Cpu, Network, Play, RotateCcw } from "lucide-react";

type ArpScenario = "idle" | "intra-subnet" | "cross-subnet";

const POS_A1 = new THREE.Vector3(-4.2, 0.35, -1.2);
const POS_A2 = new THREE.Vector3(-4.2, 0.35, 1.4);
const POS_A3 = new THREE.Vector3(-2.3, 0.35, 0.8);
const POS_ROUTER = new THREE.Vector3(0, 0.55, 0);
const POS_B1 = new THREE.Vector3(2.4, 0.35, -1.2);
const POS_B3 = new THREE.Vector3(4.1, 0.35, 0.9);

interface AnimatedTrafficProps {
  scenario: ArpScenario;
  runKey: number;
  onPhaseChange: (phaseText: string) => void;
}

function AnimatedTraffic({ scenario, runKey, onPhaseChange }: AnimatedTrafficProps) {
  const packetRef = useRef<THREE.Mesh>(null);
  const arpRingRef = useRef<THREE.Mesh>(null);
  const startTimeRef = useRef<number | null>(null);
  const lastPhaseRef = useRef<string>("");
  const lastKeyRef = useRef<number>(-1);

  useFrame(({ clock }) => {
    if (lastKeyRef.current !== runKey) {
      lastKeyRef.current = runKey;
      startTimeRef.current = clock.elapsedTime;
      lastPhaseRef.current = "";
    }

    if (!packetRef.current || !arpRingRef.current) return;

    if (scenario === "idle" || startTimeRef.current === null) {
      packetRef.current.visible = false;
      arpRingRef.current.visible = false;
      return;
    }

    const elapsed = clock.elapsedTime - startTimeRef.current;
    const duration = 5.2;
    const t = Math.min(1, elapsed / duration);

    const emitPhase = (msg: string) => {
      if (lastPhaseRef.current !== msg) {
        lastPhaseRef.current = msg;
        onPhaseChange(msg);
      }
    };

    if (scenario === "intra-subnet") {
      if (t < 0.38) {
        const p = t / 0.38;
        arpRingRef.current.visible = true;
        arpRingRef.current.position.set(POS_A1.x, 0.08, POS_A1.z);
        const s = 0.4 + p * 2.8;
        arpRingRef.current.scale.set(s, s, 1);
        packetRef.current.visible = false;
        emitPhase(
          "Step 1 (ARP Broadcast): Host A1 shouts on 192.168.1.0/24 — 'Who has 192.168.1.30?'",
        );
      } else if (t < 0.56) {
        arpRingRef.current.visible = false;
        packetRef.current.visible = true;
        const p = (t - 0.38) / 0.18;
        packetRef.current.position.lerpVectors(POS_A3, POS_A1, p);
        emitPhase(
          "Step 2 (ARP Reply): Host A3 replies directly — '192.168.1.30 is at MAC aa:bb:cc:00:01:30'",
        );
      } else {
        arpRingRef.current.visible = false;
        packetRef.current.visible = true;
        const p = (t - 0.56) / 0.44;
        packetRef.current.position.lerpVectors(POS_A1, POS_A3, p);
        emitPhase(
          "Step 3 (Direct Frame): Host A1 delivers packet directly to Host A3 inside Network A (no Router needed).",
        );
      }
    } else if (scenario === "cross-subnet") {
      if (t < 0.26) {
        const p = t / 0.26;
        arpRingRef.current.visible = true;
        arpRingRef.current.position.set(POS_A1.x, 0.08, POS_A1.z);
        const s = 0.4 + p * 2.4;
        arpRingRef.current.scale.set(s, s, 1);
        packetRef.current.visible = false;
        emitPhase(
          "Step 1 (Subnet Mismatch): 192.168.2.30 is outside /24! Host A1 ARPs for Default Gateway 192.168.1.50.",
        );
      } else if (t < 0.58) {
        arpRingRef.current.visible = false;
        packetRef.current.visible = true;
        const p = (t - 0.26) / 0.32;
        packetRef.current.position.lerpVectors(POS_A1, POS_ROUTER, p);
        emitPhase(
          "Step 2 (Hop 1 to Gateway): Dest IP stays 192.168.2.30, while Dest MAC points to Router 192.168.1.50.",
        );
      } else if (t < 0.74) {
        arpRingRef.current.visible = true;
        arpRingRef.current.position.set(POS_ROUTER.x, 0.08, POS_ROUTER.z);
        const p = (t - 0.58) / 0.16;
        const s = 0.5 + p * 2.5;
        arpRingRef.current.scale.set(s, s, 1);
        packetRef.current.visible = true;
        packetRef.current.position.copy(POS_ROUTER);
        emitPhase(
          "Step 3 (Router L2 Rewrite): Router 192.168.2.50 ARPs for Host B3 on Network B and rewrites MACs.",
        );
      } else {
        arpRingRef.current.visible = false;
        packetRef.current.visible = true;
        const p = (t - 0.74) / 0.26;
        packetRef.current.position.lerpVectors(POS_ROUTER, POS_B3, p);
        emitPhase(
          "Step 4 (Delivered): Router forwards IP Packet across Network B directly to Host B3 (192.168.2.30).",
        );
      }
    }
  });

  const packetColor = scenario === "intra-subnet" ? "#22d3ee" : "#ff3d8b";

  return (
    <>
      <mesh ref={arpRingRef} rotation={[-Math.PI / 2, 0, 0]} visible={false}>
        <ringGeometry args={[0.35, 0.48, 40]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.85} side={THREE.DoubleSide} />
      </mesh>

      <mesh ref={packetRef} visible={false}>
        <sphereGeometry args={[0.2, 20, 20]} />
        <meshStandardMaterial
          color={packetColor}
          emissive={packetColor}
          emissiveIntensity={0.9}
        />
      </mesh>
    </>
  );
}

function NodeBox({
  position,
  color,
  title,
  sublabel,
  size = [0.75, 0.55, 0.75],
}: {
  position: THREE.Vector3;
  color: string;
  title: string;
  sublabel: string;
  size?: [number, number, number];
}) {
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={size} />
        <meshStandardMaterial color="#111521" metalness={0.35} roughness={0.45} />
      </mesh>
      <mesh position={[0, size[1] / 2 + 0.02, 0]}>
        <boxGeometry args={[size[0] * 0.92, 0.05, size[2] * 0.92]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.45} />
      </mesh>
      <Html position={[0, size[1] / 2 + 0.45, 0]} center distanceFactor={9}>
        <div className="pointer-events-none select-none whitespace-nowrap rounded-md border border-white/15 bg-[#07080a]/90 px-2 py-1 text-center shadow-lg">
          <p className="text-[11px] font-semibold leading-tight text-white">{title}</p>
          <p className="font-mono text-[10px] leading-tight text-[#9c9c9d]">{sublabel}</p>
        </div>
      </Html>
    </group>
  );
}

export function GatewayArp3DScene() {
  const [scenario, setScenario] = useState<ArpScenario>("idle");
  const [runKey, setRunKey] = useState(0);
  const [phaseText, setPhaseText] = useState(
    "Choose a scenario below to animate ARP broadcasts and cross-subnet routing in 3D.",
  );

  function triggerScenario(next: ArpScenario) {
    setScenario(next);
    setRunKey((k) => k + 1);
  }

  return (
    <section
      aria-label="Interactive 3D Gateway and ARP Scene"
      className="ray-card ray-card-edge p-5 sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#22d3ee]">
            <Network className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interactive 3D Dual-Subnet &amp; ARP Visualizer</span>
          </p>
          <h2 className="mt-1 text-base font-semibold text-white">
            Network A (192.168.1.0/24) ↔ Router Gateway ↔ Network B (192.168.2.0/24)
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => triggerScenario("intra-subnet")}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              scenario === "intra-subnet"
                ? "border-[#22d3ee]/60 bg-[#22d3ee]/15 text-[#67e8f9]"
                : "border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.08]"
            }`}
          >
            <Play className="h-3.5 w-3.5" />
            Send Inside Subnet (ARP Broadcast)
          </button>
          <button
            type="button"
            onClick={() => triggerScenario("cross-subnet")}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              scenario === "cross-subnet"
                ? "border-[#ff3d8b]/60 bg-[#ff3d8b]/15 text-[#ff86b7]"
                : "border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.08]"
            }`}
          >
            <Play className="h-3.5 w-3.5" />
            Send Across Subnets (Via Default Gateway)
          </button>
          {scenario !== "idle" && (
            <button
              type="button"
              aria-label="Reset 3D simulation"
              onClick={() => {
                setScenario("idle");
                setPhaseText(
                  "Choose a scenario below to animate ARP broadcasts and cross-subnet routing in 3D.",
                );
              }}
              className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-[#9c9c9d] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* 3D Canvas */}
      <div className="relative mt-4 h-[340px] w-full overflow-hidden rounded-xl border border-[#1b1c1e] bg-[#040506] sm:h-[390px]">
        <Canvas camera={{ position: [0, 5.2, 8.6], fov: 44 }}>
          <color attach="background" args={["#040506"]} />
          <ambientLight intensity={0.75} />
          <directionalLight position={[4, 8, 5]} intensity={1.2} />
          <pointLight position={[-4, 3, 2]} intensity={0.8} color="#22d3ee" />
          <pointLight position={[4, 3, 2]} intensity={0.8} color="#59d499" />

          {/* Subnet A Plane */}
          <mesh position={[-3.3, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[4.4, 4.4]} />
            <meshStandardMaterial color="#0b1720" transparent opacity={0.9} />
          </mesh>
          <Html position={[-3.3, 0.05, -2.0]} center distanceFactor={10}>
            <div className="pointer-events-none select-none rounded border border-[#22d3ee]/40 bg-[#07080a]/90 px-2 py-0.5 font-mono text-[10px] text-[#67e8f9]">
              Network A · 192.168.1.0/24
            </div>
          </Html>

          {/* Subnet B Plane */}
          <mesh position={[3.3, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[4.4, 4.4]} />
            <meshStandardMaterial color="#0b1c15" transparent opacity={0.9} />
          </mesh>
          <Html position={[3.3, 0.05, -2.0]} center distanceFactor={10}>
            <div className="pointer-events-none select-none rounded border border-[#59d499]/40 bg-[#07080a]/90 px-2 py-0.5 font-mono text-[10px] text-[#59d499]">
              Network B · 192.168.2.0/24
            </div>
          </Html>

          {/* Link Cables */}
          <Line points={[POS_A1, POS_A3]} color="#1e3a4c" lineWidth={1.5} />
          <Line points={[POS_A1, POS_A2]} color="#1e3a4c" lineWidth={1.5} />
          <Line points={[POS_A1, POS_ROUTER]} color="#22d3ee" lineWidth={1.5} />
          <Line points={[POS_ROUTER, POS_B1]} color="#1b3a2c" lineWidth={1.5} />
          <Line points={[POS_ROUTER, POS_B3]} color="#59d499" lineWidth={1.5} />

          {/* Hosts + Central Router */}
          <NodeBox
            position={POS_A1}
            color="#22d3ee"
            title="Host A1"
            sublabel="192.168.1.10"
          />
          <NodeBox
            position={POS_A2}
            color="#38bdf8"
            title="Host A2"
            sublabel="192.168.1.20"
          />
          <NodeBox
            position={POS_A3}
            color="#22d3ee"
            title="Host A3"
            sublabel="192.168.1.30"
          />
          <NodeBox
            position={POS_ROUTER}
            color="#ff3d8b"
            title="Router Gateway"
            sublabel="192.168.1.50 | 192.168.2.50"
            size={[1.05, 0.85, 1.05]}
          />
          <NodeBox
            position={POS_B1}
            color="#59d499"
            title="Host B1"
            sublabel="192.168.2.10"
          />
          <NodeBox
            position={POS_B3}
            color="#59d499"
            title="Host B3"
            sublabel="192.168.2.30"
          />

          <AnimatedTraffic
            scenario={scenario}
            runKey={runKey}
            onPhaseChange={setPhaseText}
          />

          <OrbitControls
            enablePan={false}
            minDistance={5.5}
            maxDistance={13.5}
            maxPolarAngle={Math.PI / 2.25}
          />
        </Canvas>

        <div className="pointer-events-none absolute bottom-2.5 left-3 rounded-md border border-white/10 bg-[#07080a]/85 px-2.5 py-1 text-[11px] text-[#9c9c9d]">
          Drag to orbit · Scroll to zoom
        </div>
      </div>

      {/* Live Step Status */}
      <div className="mt-4 rounded-xl border border-[#22d3ee]/25 bg-[#22d3ee]/[0.06] px-4 py-3 text-sm text-[#e4e4e7]">
        <span className="font-semibold text-[#67e8f9]">Live Trace: </span>
        {phaseText}
      </div>

      {/* Live ARP Cache Readout */}
      <div
        style={{ fontVariantLigatures: "none" }}
        className="mt-4 grid gap-3 sm:grid-cols-2"
      >
        <div className="rounded-xl border border-[#1b1c1e] bg-[#0b0c0e] p-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-white">
            <Cpu className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />
            Host A1 ARP Cache (192.168.1.10)
          </p>
          <div className="mt-2.5 overflow-x-auto font-mono text-xs text-[#d4d4d8]">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10 text-[#9c9c9d]">
                  <th className="pb-1.5 pr-3 font-medium">IP Address</th>
                  <th className="pb-1.5 font-medium">Resolved MAC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                <tr
                  className={
                    scenario === "intra-subnet" ? "text-[#67e8f9]" : "text-[#9c9c9d]"
                  }
                >
                  <td className="py-1.5 pr-3">192.168.1.30 (A3)</td>
                  <td className="py-1.5">
                    {scenario === "intra-subnet" ? "aa:bb:cc:00:01:30" : "(unresolved)"}
                  </td>
                </tr>
                <tr
                  className={
                    scenario === "cross-subnet" ? "text-[#ff86b7]" : "text-[#9c9c9d]"
                  }
                >
                  <td className="py-1.5 pr-3">192.168.1.50 (GW)</td>
                  <td className="py-1.5">fe:ed:00:01:00:50</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-[#1b1c1e] bg-[#0b0c0e] p-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-white">
            <Network className="h-3.5 w-3.5 text-[#ff86b7]" aria-hidden="true" />
            Active Packet vs. Frame Headers
          </p>
          <div className="mt-2.5 space-y-1.5 font-mono text-xs text-[#d4d4d8]">
            <p>
              <span className="text-[#9c9c9d]">IP Packet  : </span>
              {scenario === "intra-subnet"
                ? "192.168.1.10 -> 192.168.1.30"
                : scenario === "cross-subnet"
                  ? "192.168.1.10 -> 192.168.2.30 (fixed end-to-end)"
                  : "Trigger a scenario above"}
            </p>
            <p>
              <span className="text-[#9c9c9d]">L2 Frame   : </span>
              {scenario === "intra-subnet"
                ? "MAC(A1) -> MAC(A3) [Direct]"
                : scenario === "cross-subnet"
                  ? "Hop 1: MAC(A1)->MAC(GW) | Hop 2: MAC(GW)->MAC(B3)"
                  : "Waiting..."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
