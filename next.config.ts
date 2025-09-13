import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "loyal-toucan-662.convex.cloud",
      },
    ],
  },
};

export default nextConfig;
