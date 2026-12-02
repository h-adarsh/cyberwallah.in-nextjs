import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  typescript: {
    // TypeScript is run explicitly via `tsc --noEmit` in `npm run build`
    // to avoid Next's forked jest-worker crashing silently in Cloudflare CI.
    ignoreBuildErrors: true,
  },
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;
