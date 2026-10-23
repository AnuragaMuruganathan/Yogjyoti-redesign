import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // One format and a short list of widths keep Vercel's optimised-image cache small.
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [96, 256, 384],
    qualities: [75],
    minimumCacheTTL: 31536000,
    // Only our own shipped assets can be optimised, so /_next/image can't be used to fill the cache.
    localPatterns: [{ pathname: "/images/**", search: "" }],
  },
  poweredByHeader: false,
};

export default nextConfig;
