import type { NextConfig } from "next";

const privatePages = ["corporate", "business-playlists"];

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Pages opened by direct link only. Keep them out of the menu and any sitemap.
  async rewrites() {
    return privatePages.map((p) => ({ source: `/${p}`, destination: `/${p}.html` }));
  },
  async headers() {
    return privatePages.map((p) => ({
      source: `/${p}(.html)?`,
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }));
  },
};

export default nextConfig;
