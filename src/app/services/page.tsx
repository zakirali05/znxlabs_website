import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { BrandHeroBackground } from "@/components/ui/BrandHeroBackground";
import { D2C_SERVICES_DATA } from "@/data/site-content";
import { SITE_URL } from "@/lib/site";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Palette,
  ShoppingBag,
  TrendingUp,
  Video,
} from "lucide-react";

export const metadata: Metadata = {
  title: "D2C Growth Services — Branding, Shopify, AI Chatbots, Ads & UGC | ZNX Labs",
  description:
    "Explore our five specialized D2C growth services: Branding & Graphic Designing, E-Commerce Websites (Custom & Shopify), AI Customer Care Chatbots, Meta & Google Performance Marketing, and AI UGC Ad Creatives.",
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: "D2C Services — ZNX Labs | Your D2C Growth Partner.",
    description:
      "Five focused disciplines engineered exclusively for direct-to-consumer consumer brands.",
    url: `${SITE_URL}/services`,
  },
};

const SERVICE_ICONS: Record<string, React.ElementType> = {
  "branding-graphic-design": Palette,
  "ecommerce-website-development": ShoppingBag,
  "ai-customer-care-chatbot": Bot,
  "performance-marketing": TrendingUp,
  "ai-ugc-creatives": Video,
};

export default function ServicesPage() {
  return (
    <div className="relative flex flex-col min-h-screen bg-[#090708] text-[#F6F0EB]">
      <Navbar />

      <main className="flex-1 pb-24 lg:pb-32">
        {/* Header Section */}
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 border-b border-[rgba(246,240,235,0.08)] overflow-hidden">
          <BrandHeroBackground />
          <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[rgba(246,240,235,0.12)] bg-[rgba(246,240,235,0.03)] backdrop-blur-md mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#71334B]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d6acc1]">
                Your D2C Growth Partner
              </span>
            </div>

            <h1 className="max-w-4xl mx-auto text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F6F0EB] leading-[1.1]">
              Five core capabilities built exclusively for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F6F0EB] via-neutral-100 to-[#d6acc1]">
                D2C brands.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-[#B8ADB2] font-normal leading-relaxed">
              Instead of juggling separate packaging studios, Shopify agencies, creative freelancers, and ad buyers, partner with one focused team built around consumer brand growth.
            </p>

            <div className="mt-8 flex justify-center gap-4">
              <Link
                href="/contact"
                className="btn-shine inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#492332] hover:bg-[#5f2f42] rounded-xl border border-[#7e0e3c]/50 shadow-lg shadow-[#492332]/30 transition-all"
              >
                <span>Discuss Your D2C Brand</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Detailed 5 D2C Service Blocks */}
        <div className="mt-20 space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {D2C_SERVICES_DATA.map((svc, idx) => {
            const Icon = SERVICE_ICONS[svc.slug] || Palette;
            return (
              <section
                key={svc.slug}
                id={svc.slug}
                className="relative rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.1)] p-8 sm:p-12 lg:p-14 overflow-hidden hover:border-[rgba(246,240,235,0.2)] transition-colors"
              >
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#492332]/20 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                  <div className="lg:col-span-6 space-y-5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-[#d6acc1] bg-[#492332]/40 px-2.5 py-1 rounded border border-[#71334B]/50">
                        Pillar 0{idx + 1}
                      </span>
                      <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                        {svc.badgeLabel}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                      {svc.title}
                    </h2>

                    <p className="text-sm font-medium text-[#d6acc1] leading-snug">
                      {svc.tagline}
                    </p>

                    <p className="text-sm sm:text-base text-[#B8ADB2] leading-relaxed">
                      {svc.ordinaryLanguageExplanation}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/services/${svc.slug}`}
                        className="btn-shine inline-flex items-center gap-2 text-xs font-semibold text-white bg-[#492332] hover:bg-[#5f2f42] px-5 py-3 rounded-xl border border-[#71334B]/60 transition-colors"
                      >
                        <span>Explore Full {svc.shortTitle} Scope</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href={`/contact?service=${encodeURIComponent(svc.shortTitle)}`}
                        className="inline-flex items-center gap-2 text-xs font-medium text-[#F6F0EB] bg-white/5 hover:bg-white/10 px-4 py-3 rounded-xl border border-white/10 transition-colors"
                      >
                        <span>Request Scope</span>
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="rounded-2xl bg-[#090708]/80 border border-[rgba(246,240,235,0.08)] p-6 sm:p-7 space-y-4">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-2">
                        <Icon className="w-4 h-4 text-[#d6acc1]" />
                        <span>Core Deliverables Included:</span>
                      </h3>

                      <ul className="space-y-3">
                        {svc.useCases.map((uc, uIdx) => (
                          <li
                            key={uIdx}
                            className="flex items-start gap-3 text-xs sm:text-sm text-neutral-300"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#71334B] shrink-0 mt-0.5" />
                            <div>
                              <strong className="text-white block font-medium">
                                {uc.title}
                              </strong>
                              <span className="text-xs text-[#B8ADB2]">
                                {uc.description}
                              </span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Interactive Conversion CTA */}
        <div className="mt-20">
          <FinalCTA
            title="Need a focused service or full"
            highlightedText="D2C growth bottlenecks solved?"
            subtitle="Tell us what stage your consumer brand is at—launching from scratch, redesigning your Shopify/custom store, deploying AI support, or scaling creatives and Meta/Google ads."
            defaultService="Full D2C Growth Partnership"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
