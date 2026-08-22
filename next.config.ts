import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "urbangaon.com",
      },
    ],
  },
};

export default nextConfig;
