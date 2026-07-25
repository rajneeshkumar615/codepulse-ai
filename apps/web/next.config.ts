import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  allowedDevOrigins: ["localhost", "127.0.0.1"],

  turbopack: {
    root: path.join(__dirname, "../.."),
  },
};

export default nextConfig;