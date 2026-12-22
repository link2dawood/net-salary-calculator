import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    root: path.resolve(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  // Normalize trailing slashes
  trailingSlash: false,

  // URL Redirects
  async redirects() {
    return [
      // Alternate spellings / common typos
      { source: "/calculator", destination: "/calcolatore", permanent: true },
      { source: "/calcola", destination: "/calcolatore", permanent: true },
      { source: "/calcolo", destination: "/calcolatore", permanent: true },
      { source: "/stipendio", destination: "/calcolatore", permanent: true },
      { source: "/netto", destination: "/calcolatore", permanent: true },

      // Guide variations
      { source: "/guida", destination: "/guida-2027", permanent: false },
      { source: "/guide", destination: "/guida-2027", permanent: true },
      { source: "/guide-2027", destination: "/guida-2027", permanent: true },
      { source: "/guida-2026", destination: "/guida-2027", permanent: false },
      { source: "/guide-2026", destination: "/guida-2027", permanent: true },

      // How it works variations
      { source: "/come-si-usa", destination: "/come-funziona", permanent: true },
      { source: "/how-it-works", destination: "/come-funziona", permanent: true },

      // Deep link variations
      { source: "/calcolo-stipendio", destination: "/calcolatore", permanent: true },
      { source: "/calcolo-netto", destination: "/calcolatore", permanent: true },
      { source: "/stipendio-netto", destination: "/calcolatore", permanent: true },
      { source: "/ral", destination: "/calcolatore", permanent: true },
      { source: "/irpef", destination: "/guida-2027", permanent: true },
      { source: "/irpef-2026", destination: "/guida-2027", permanent: true },
      { source: "/irpef-2027", destination: "/guida-2027", permanent: true },

      // About page variations
      { source: "/about", destination: "/chi-siamo", permanent: true },
      { source: "/about-us", destination: "/chi-siamo", permanent: true },
      { source: "/info", destination: "/chi-siamo", permanent: true },
    ];
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
