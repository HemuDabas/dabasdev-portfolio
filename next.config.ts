import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  devIndicators: false,
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["react-icons", "lucide-react"],
  },
  images: {
    unoptimized: true, // required if you use next/image
  },
};

export default nextConfig;

