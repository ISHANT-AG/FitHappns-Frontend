import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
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
