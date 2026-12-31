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
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  LINKEDIN_URL,
  SITE_OG_IMAGE,
  SITE_TAGLINE,
  SITE_URL,
} from "@/lib/site";
import { SERVICES_DATA } from "@/data/site-content";

export const metadata: Metadata = {
  title: "AI Automation Agency in India | ZNX Labs",
  description:
    "Looking for a trusted AI automation agency in India? ZNX Labs automates WhatsApp chats, voice calls, lead follow-ups, data entry, and business workflows for growing teams.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "AI Automation Agency in India | ZNX Labs",
    description:
      "We automate the repeated work in your business, so your team can focus on customers and growth.",
    url: SITE_URL,
    siteName: "ZNX Labs",
    images: [
      {
        url: SITE_OG_IMAGE,
        width: 1536,
        height: 1024,
        alt: "ZNX Labs: AI Automation Agency in India",
      },
    ],
  },
};

export default function HomePage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ZNX Labs",
    alternateName: `ZNX Labs (${SITE_TAGLINE})`,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo.svg`,
    image: `${SITE_URL}${SITE_OG_IMAGE}`,
    description:
      "AI automation and implementation agency in India helping manufacturing, real estate, healthcare, education, professional services, retail, and logistics teams automate repeated manual work.",
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "State", name: "Gujarat" },
      { "@type": "City", name: "Ahmedabad" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Oman" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
    ],
    sameAs: [LINKEDIN_URL],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "ZNX Labs AI Automation Services",
      itemListElement: SERVICES_DATA.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          url: `${SITE_URL}/services/${service.slug}`,
          description: service.tagline,
        },
      })),
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="relative flex flex-col min-h-screen bg-[#090708] text-[#F6F0EB]">
        <Navbar />

        <main id="main-content" className="flex-1">
          {/* 1. Hero */}
          <Hero />

          {/* 2. Client Logos */}
          <ClientLogos />

          {/* 3. Services: 9 Core AI Automation Capabilities */}
          <CorePillars />

          {/* 4. Business Outcomes: Scroll-Pinned 4-Card Flow */}
          <DataImpact />

          {/* 5. About Us */}
          <AboutSection />

          {/* 6. Industries We Help */}
          <IndustriesSection />

          {/* 7. Our Process: 4 Simple Implementation Steps */}
          <Approach />

          {/* 8. Testimonials */}
          <TestimonialsSection />

          {/* 9. Free Automation Audit CTA */}
          <FinalCTA />
        </main>

        <Footer />
      </div>
    </>
  );
}
