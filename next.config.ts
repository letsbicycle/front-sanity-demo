import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_SANITY_PROJECT_ID: process.env.SANITY_STUDIO_PROJECT_ID,
    NEXT_PUBLIC_SANITY_DATASET: process.env.SANITY_STUDIO_DATASET,
    NEXT_PUBLIC_SANITY_API_READ_TOKEN: process.env.SANITY_STUDIO_API_READ_TOKEN,

    // optionally map API version too if you prefer a single source
    // NEXT_PUBLIC_SANITY_API_VERSION: process.env.SANITY_STUDIO_API_VERSION,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};

export default nextConfig;
