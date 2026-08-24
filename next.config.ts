import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["26.37.163.177"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
