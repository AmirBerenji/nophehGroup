import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/webp"],
    // Long-lived cache for optimized gallery images
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
