import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // HD transformation photos are requested at quality 90.
  images: { qualities: [75, 90] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Standalone build only: the main FitHappns app has its own homepage at "/".
  async redirects() {
    return [{ source: "/", destination: "/ggl", permanent: false }];
  },
};

export default nextConfig;
