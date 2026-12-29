import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {
    root: process.cwd(),
  },
  async rewrites() {
    const platformUrl = process.env.PLATFORM_API_URL ?? "http://127.0.0.1:8000";
    return [{ source: "/api/:path*", destination: `${platformUrl}/api/:path*` }];
  },
};

export default nextConfig;
