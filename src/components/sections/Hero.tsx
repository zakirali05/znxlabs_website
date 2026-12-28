"use client";

import React from "react";
import { ResponsiveHeroBanner } from "@/components/ui/responsive-hero-banner";
import { WHATSAPP_HREF } from "@/lib/site";
import { trackWhatsAppClick } from "@/lib/analytics";

export function Hero() {
  return (
    <ResponsiveHeroBanner
      badgeText="AI Automation Agency in India"
      title="We automate the repeated work in your business, so your team can focus on customers and"
      titleHighlight="growth."
      styledWord="growth"
      description="We help Indian businesses save staff hours, reply to leads on WhatsApp and phone in seconds, and stop manual data entry—without forcing you to learn complex software."
      primaryButtonText="Book a Free Automation Audit"
      primaryButtonHref="/contact"
      secondaryButtonText="Chat on WhatsApp"
      secondaryButtonHref={WHATSAPP_HREF}
      secondaryButtonExternal
      onSecondaryClick={() => trackWhatsAppClick("hero")}
      trustPoints={[
        "Works With Your Existing Tools",
        "Simple English, Zero Jargon",
        "Human Approval Where Needed",
      ]}
      showHeader={false}
      partners={[]}
    />
  );
}
