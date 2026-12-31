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
      // Legacy work & agency hub redirects
      {
        source: "/work",
        destination: "/services",
        statusCode: 301,
      },
      {
        source: "/work/:slug*",
        destination: "/services",
        statusCode: 301,
      },
      {
        source: "/hire-engineers",
        destination: "/about",
        statusCode: 301,
      },
      {
        source: "/hire-engineers/:slug*",
        destination: "/about",
        statusCode: 301,
      },
      {
        source: "/industries",
        destination: "/#industries",
        statusCode: 301,
      },
      {
        source: "/industries/:slug*",
        destination: "/#industries",
        statusCode: 301,
      },

      // Previous D2C service URLs -> AI Automation equivalents
      {
        source: "/services/branding-graphic-design",
        destination: "/services/ai-consulting-automation-audit",
        statusCode: 301,
      },
      {
        source: "/services/ecommerce-website-development",
        destination: "/services/custom-ai-software-integrations",
        statusCode: 301,
      },
      {
        source: "/services/ai-customer-care-chatbot",
        destination: "/services/ai-chatbots-whatsapp-automation",
        statusCode: 301,
      },
      {
        source: "/services/performance-marketing",
        destination: "/services/sales-lead-follow-up-automation",
        statusCode: 301,
      },
      {
        source: "/services/ai-ugc-ad-creatives",
        destination: "/services/ai-ugc-video-photo-ads",
        statusCode: 301,
      },

      // Previous D2C blog URLs -> AI Automation blog equivalents
      {
        source: "/blog/shopify-vs-custom-ecommerce-for-d2c-brands",
        destination: "/blog/document-data-entry-and-workflow-automation-guide",
        statusCode: 301,
      },
      {
        source: "/blog/ai-customer-care-chatbots-for-d2c-ecommerce",
        destination: "/blog/whatsapp-and-ai-chatbot-automation-for-indian-businesses",
        statusCode: 301,
      },
      {
        source: "/blog/ai-ugc-creatives-and-paid-ads-for-d2c-growth",
        destination: "/blog/ai-voice-agents-and-lead-follow-up-automation-guide",
        statusCode: 301,
      },

      // Earlier AI solution / software URLs -> Current equivalents
      {
        source: "/ai-solutions/ai-chatbots",
        destination: "/services/ai-chatbots-whatsapp-automation",
        statusCode: 301,
      },
      {
        source: "/ai-solutions",
        destination: "/services",
        statusCode: 301,
      },
      {
        source: "/ai-solutions/:slug*",
        destination: "/services",
        statusCode: 301,
      },
      {
        source: "/software-development",
        destination: "/services/custom-ai-software-integrations",
        statusCode: 301,
      },
      {
        source: "/software-development/:slug*",
        destination: "/services/custom-ai-software-integrations",
        statusCode: 301,
      },
      {
        source: "/services/workflow-automation",
        destination: "/services/business-workflow-automation",
        statusCode: 301,
      },
      {
        source: "/services/business-process-automation",
        destination: "/services/business-workflow-automation",
        statusCode: 301,
      },
      {
        source: "/services/rag-knowledge-assistants",
        destination: "/services/ai-assistants-company-knowledge",
        statusCode: 301,
      },
      {
        source: "/services/ai-chatbots-agents",
        destination: "/services/ai-chatbots-whatsapp-automation",
        statusCode: 301,
      },
      {
        source: "/services/saas-mvp-development",
        destination: "/services/custom-ai-software-integrations",
        statusCode: 301,
      },
      {
        source: "/services/custom-web-crm",
        destination: "/services/custom-ai-software-integrations",
        statusCode: 301,
      },
      {
        source: "/services/data-document-pipelines",
        destination: "/services/document-data-entry-automation",
        statusCode: 301,
      },
      {
        source: "/blog/ai-workflow-automation-business-guide",
        destination: "/blog/document-data-entry-and-workflow-automation-guide",
        statusCode: 301,
      },
      {
        source: "/blog/ai-agents-vs-traditional-automation",
        destination: "/blog/ai-voice-agents-and-lead-follow-up-automation-guide",
        statusCode: 301,
      },
      {
        source: "/blog/rag-for-business-ai-assistants",
        destination: "/services/ai-assistants-company-knowledge",
        statusCode: 301,
      },

      // Earlier location routes -> Dedicated SEO location pages
      {
        source: "/locations/ahmedabad",
        destination: "/ai-automation-agency-ahmedabad",
        statusCode: 301,
      },
      {
        source: "/locations/gujarat",
        destination: "/ai-automation-agency-gujarat",
        statusCode: 301,
      },
      {
        source: "/locations/india",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/locations/uae",
        destination: "/ai-automation-agency-uae",
        statusCode: 301,
      },
      {
        source: "/locations/dubai",
        destination: "/ai-automation-agency-uae",
        statusCode: 301,
      },
      {
        source: "/ai-automation-agency-dubai",
        destination: "/ai-automation-agency-uae",
        statusCode: 301,
      },
      {
        source: "/locations/oman",
        destination: "/ai-automation-agency-oman",
        statusCode: 301,
      },
      {
        source: "/locations/usa",
        destination: "/ai-automation-agency-usa",
        statusCode: 301,
      },
      {
        source: "/locations/uk",
        destination: "/ai-automation-agency-uk",
        statusCode: 301,
      },
      {
        source: "/locations",
        destination: "/ai-automation-agency-gujarat",
        statusCode: 301,
      },
      {
        source: "/locations/:slug*",
        destination: "/ai-automation-agency-gujarat",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;

import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());
