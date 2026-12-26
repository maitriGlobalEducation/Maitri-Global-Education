import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
    ],
  },
};

export default nextConfig;
