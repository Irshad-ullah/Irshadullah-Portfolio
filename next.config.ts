import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Styles are small, so inlining them removes a render-blocking request.
  experimental: { inlineCss: true },
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
