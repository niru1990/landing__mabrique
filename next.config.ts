import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";


const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',
  basePath: isGitHubPages ? "/landing__mabrique" : "",
  images: {
    remotePatterns: [],
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  experimental: {
    agentUpgrade: 'security',
  },
};

export default nextConfig;
