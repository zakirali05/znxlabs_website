import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { ClientLogos } from "@/components/sections/ClientLogos";
import { CorePillars } from "@/components/sections/CorePillars";
import { DataImpact } from "@/components/sections/DataImpact";
import { AboutSection } from "@/components/sections/AboutSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { Approach } from "@/components/sections/Approach";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/layout/Footer";
import { CONTACT_EMAIL, CONTACT_PHONE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "ZNX Labs | Your D2C Growth Partner.",
  description:
    "ZNX Labs is a dedicated D2C growth partner delivering brand & packaging design, Custom & Shopify e-commerce websites, AI customer care chatbots, AI UGC ad creatives, and Meta & Google performance marketing.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "ZNX Labs | Your D2C Growth Partner.",
    description:
      "Branding, Custom & Shopify storefronts, AI customer care chatbots, AI UGC creatives, and Meta & Google ads built exclusively for D2C brands.",
    url: SITE_URL,
    siteName: "ZNX Labs",
  },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "ZNX Labs",
    alternateName: "ZNX Labs | Your D2C Growth Partner.",
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo.svg`,
    image: `${SITE_URL}/brand/poster.jpeg`,
    description:
      "Your D2C Growth Partner. We design brand identities & packaging, build Shopify and custom e-commerce storefronts, deploy AI customer care chatbots, produce AI image & video UGC ad creatives, and manage Meta & Google performance marketing.",
    slogan: "Your D2C Growth Partner.",
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    sameAs: ["https://linkedin.com/company/znxlabs"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "ZNX Labs D2C Growth Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Branding & Graphic Designing",
            description:
              "Product design, packaging design, brand identity systems, and conversion graphics for D2C brands.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "E-Commerce Websites (Custom & Shopify)",
            description:
              "High-converting Shopify and custom Next.js storefronts engineered for mobile speed and AOV.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Customer Care Chatbot Service",
            description:
              "24/7 AI storefront support answering product questions, tracking orders, and streamlining returns.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Performance Marketing (Meta Ads & Google Ads)",
            description:
              "Full-funnel Meta and Google paid acquisition campaigns scaled around contribution margin and MER.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Image & Video UGC Ad Creatives",
            description:
              "Scroll-stopping AI product visuals, UGC-style video creatives, and direct-response video editing.",
          },
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="relative flex flex-col min-h-screen bg-[#090708] text-[#F6F0EB]">
        <Navbar />

        <main id="main-content" className="flex-1">
          {/* 1. Hero */}
          <Hero />

          {/* 2. Client Logos */}
          <ClientLogos />

          {/* 3. Services: 5 Core D2C Pillars */}
          <CorePillars />

          {/* 4. The ZNX Approach: Scroll-Pinned D2C Growth Flywheel */}
          <DataImpact />

          {/* 5. About Us: Single-Partner D2C Philosophy */}
          <AboutSection />

          {/* 6. D2C Niches We Scale */}
          <IndustriesSection />

          {/* 7. Our Process: 4 Interactive Stages */}
          <Approach />

          {/* 8. Testimonials */}
          <TestimonialsSection />

          {/* 9. Final Conversion CTA */}
          <FinalCTA />
        </main>

        <Footer />
      </div>
    </>
  );
}
