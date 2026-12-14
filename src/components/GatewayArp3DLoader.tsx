"use client";

import dynamic from "next/dynamic";

export const GatewayArp3DLoader = dynamic(
  () => import("@/components/GatewayArp3DScene").then((m) => m.GatewayArp3DScene),
  {
    ssr: false,
    loading: () => (
      <div className="ray-card ray-card-edge p-6 text-sm text-[#9c9c9d]">
        Loading interactive 3D Gateway &amp; ARP scene...
      </div>
    ),
  },
);
