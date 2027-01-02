import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  outputFileTracingRoot: process.cwd(),
  images: { unoptimized: true },
  experimental: { optimizePackageImports: ["@/app"] }
};

export default nextConfig;
