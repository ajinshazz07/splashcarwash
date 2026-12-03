import type { NextConfig } from "next";

// Static export: the site is plain HTML/CSS/JS, so it runs on any web
// hosting (the client's own plan). Cache Components and partial
// prefetching are not supported with static export in this version.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
