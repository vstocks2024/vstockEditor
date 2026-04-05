import type { NextConfig } from "next";
import withFlowbiteReact from "flowbite-react/plugin/nextjs";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "uqmdwdzmfmvegzpietkc.supabase.co",
        pathname: "/storage/v1/object/public/vstock.bucket.1/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "avatar.iran.liara.run",
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],
  },

  experimental: {
    serverActions: {
      bodySizeLimit: "7mb",
    },
  },

  typescript: {
    ignoreBuildErrors: true,
  },

  allowedDevOrigins: ["*.replit.dev", "*.worf.replit.dev", "*.picard.replit.dev"],
};

export default withFlowbiteReact(nextConfig);
