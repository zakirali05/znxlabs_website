"use client";

import React from "react";
import { ResponsiveHeroBanner } from "@/components/ui/responsive-hero-banner";

export function Hero() {
  return (
    <ResponsiveHeroBanner
      badgeLabel="D2C Only"
      badgeText="Your D2C Growth Partner."
      title="We design, build & scale high-converting D2C"
      titleHighlight="brands."
      styledWord="brands"
      description="From product & packaging design and custom or Shopify storefronts to 24/7 AI customer care chatbots, AI UGC ad creatives, and profitable Meta & Google ads — engineered under one roof for consumer brands."
      primaryButtonText="Scale Your Brand"
      primaryButtonHref="/contact"
      secondaryButtonText="Explore Our Services"
      secondaryButtonHref="#services"
      trustPoints={[
        "Branding, Packaging & Storefronts",
        "AI Customer Care & UGC Video",
        "Meta Ads & Google Ads Scaling",
      ]}
      showHeader={false}
      partners={[]}
    />
  );
}
