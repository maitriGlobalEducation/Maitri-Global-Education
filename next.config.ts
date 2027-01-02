import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",

  allowedDevOrigins: ["192.168.1.2"],

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "maitriglobaleducation.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "maitri-global-assets-2026.s3.ap-south-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "d2gftmnx3cmf9w.cloudfront.net",
      },
    ],
  },
};

export default nextConfig;
