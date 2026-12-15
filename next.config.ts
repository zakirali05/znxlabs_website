import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    root: path.resolve(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/work",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/ai-solutions/ai-chatbots",
        destination: "/services/ai-customer-care-chatbot",
        permanent: true,
      },
      {
        source: "/ai-solutions",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/ai-solutions/:slug*",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/software-development",
        destination: "/services/ecommerce-website-development",
        permanent: true,
      },
      {
        source: "/software-development/:slug*",
        destination: "/services/ecommerce-website-development",
        permanent: true,
      },
      {
        source: "/hire-engineers",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/hire-engineers/:slug*",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/industries",
        destination: "/#niches",
        permanent: true,
      },
      {
        source: "/industries/:slug*",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/locations",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/locations/:slug*",
        destination: "/contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());
