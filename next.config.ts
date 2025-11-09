import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   images: {
     remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "randomuser.me" },
      // add your image hosts here
    ],
  },
};

export default nextConfig;
