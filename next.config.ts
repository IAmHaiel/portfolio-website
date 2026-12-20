import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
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
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      {
        source: "/pages/bol-page.html",
        destination: "/work/bringer-of-light",
        permanent: true,
      },
      {
        source: "/pages/ta-page.html",
        destination: "/work/tank-attack",
        permanent: true,
      },
      {
        source: "/pages/ac-page.html",
        destination: "/work/action-combat-game",
        permanent: true,
      },
      {
        source: "/pages/ssg-page.html",
        destination: "/work/simple-shooting-game",
        permanent: true,
      },
      { source: "/lab", destination: "/work", permanent: true },
      { source: "/contact", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
