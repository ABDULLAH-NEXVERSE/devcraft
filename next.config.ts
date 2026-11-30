import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next 16 requires an allowlist; 95 keeps text inside UI screenshots crisp.
    qualities: [75, 95],
  },
};

export default nextConfig;
