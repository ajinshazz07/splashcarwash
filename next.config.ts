import type { NextConfig } from "next";

// Static export: the site is plain HTML/CSS/JS, so it runs on any web
// hosting (the client's own plan). Cache Components and partial
// prefetching are not supported with static export in this version.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Development only: lets phones on the same Wi-Fi open the dev server
  // (http://<this Mac's IP>:3000). Without this, Next.js refuses to send
  // them the site's scripts and live updates.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*", "*.local"],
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
