import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/work", destination: "/#work", permanent: false },
      { source: "/case-studies/parcela-ja", destination: "/work/parcela-ja", permanent: false },
      { source: "/case-studies/wix-coupons", destination: "/work/wix-payments", permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
