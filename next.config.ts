import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow Cloudinary-hosted verified property photography in production
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },

      
    ],
  },
  poweredByHeader: false,
  experimental: {
  cpus: 1,
},

};

export default nextConfig;
