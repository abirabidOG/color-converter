import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/color-converter",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
