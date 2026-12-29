import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site used to be split across these pages. Keep old links working.
  async redirects() {
    return [
      { source: "/Home", destination: "/", permanent: true },
      { source: "/Projects", destination: "/#projects", permanent: true },
      { source: "/Blog", destination: "/", permanent: true },
      { source: "/Links", destination: "/#projects", permanent: true },
    ];
  },
};

export default nextConfig;
