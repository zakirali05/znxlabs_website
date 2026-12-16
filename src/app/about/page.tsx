import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { BrandHeroBackground } from "@/components/ui/BrandHeroBackground";
import { SITE_URL } from "@/lib/site";
import {
  CheckCircle2,
  ChevronRight,
  Lock,
  Palette,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About ZNX Labs — Your D2C Growth Partner.",
  description:
    "Learn about ZNX Labs—your D2C growth partner unifying packaging & brand design, Custom & Shopify stores, AI customer care chatbots, AI UGC creatives, and Meta & Google ads.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: "About ZNX Labs — Your D2C Growth Partner.",
    description:
      "A focused partner built exclusively for D2C brands, connecting design, storefronts, AI customer care, UGC creatives, and paid acquisition.",
    url: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  const values = [
    {
      title: "100% D2C Focused",
      desc: "We don't dilute our team across enterprise ERPs or unrelated SaaS niches. Every process is tailored to consumer shopping psychology.",
      icon: CheckCircle2,
    },
    {
      title: "Brand + Performance Sync",
      desc: "Elevated packaging and crisp visual design shouldn't compromise conversion speed—and performance creatives shouldn't cheapen your brand.",
      icon: Palette,
    },
    {
      title: "Full Asset Ownership",
      desc: "You keep 100% of your packaging dielines, brand kits, storefront codebases, ad creatives, and Meta/Google historical data.",
      icon: Lock,
    },
    {
      title: "Revenue-First Accountability",
      desc: "We optimize around real unit economics: storefront conversion rate, AOV, support deflection, CPA, and blended store MER.",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="relative flex flex-col min-h-screen bg-[#090708] text-[#F6F0EB]">
      <Navbar />

      <main className="flex-1 pb-24 lg:pb-32">
        {/* Hero */}
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 border-b border-[rgba(246,240,235,0.08)] overflow-hidden">
          <BrandHeroBackground />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-2 text-xs text-[#B8ADB2]"
            >
              <Link href="/" className="hover:text-[#F6F0EB] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
              <span className="text-[#F6F0EB] font-medium" aria-current="page">
                About ZNX Labs
              </span>
            </nav>

            <div className="max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[rgba(246,240,235,0.1)] bg-[rgba(246,240,235,0.02)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#71334B]" />
                <span className="text-[11px] font-mono tracking-widest text-[#B8ADB2] uppercase">
                  Your D2C Growth Partner
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F6F0EB] leading-[1.08]">
                Built exclusively to launch and scale{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F6F0EB] to-[#d6acc1]">
                  ambitious D2C brands.
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-[#B8ADB2] font-normal leading-relaxed">
                ZNX Labs unites Branding &amp; Packaging Design, Custom &amp; Shopify E-Commerce Storefronts, AI Customer Care Chatbots, AI Image &amp; Video UGC Ad Creatives, and Meta &amp; Google Performance Marketing under one accountable roof.
              </p>
            </div>
          </div>
        </section>

        {/* Narrative Section */}
        <section className="mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-6 text-sm text-[#B8ADB2] leading-relaxed">
              <h2 className="text-2xl font-bold text-[#F6F0EB] tracking-tight">
                Why D2C founders get stuck managing four disconnected vendors.
              </h2>
              <p>
                Most consumer brands hire one agency for packaging and branding, a separate freelancer for their Shopify theme, another contractor for UGC video ads, and a standalone media buyer for Meta and Google campaigns.
              </p>
              <p>
                When ROAS drops, the media buyer blames the product page, the web developer blames low-converting ad angles, and the packaging fails to photograph well on social feeds. The founder ends up spending half their week coordinating handoffs between vendors who don&apos;t share ownership of the outcome.
              </p>
              <p>
                We built ZNX Labs as a cohesive D2C Growth Partner. Our design, storefront, AI automation, creative production, and paid acquisition teams collaborate directly—meaning winning ad hooks show up cleanly on your product pages, your AI chatbot lowers checkout drop-off, and your packaging stands out both in scroll and at unboxing.
              </p>
            </div>

            {/* Brand Positioning Box */}
            <div className="lg:col-span-5 rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.1)] p-8 space-y-5">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#71334B] font-bold block">
                Five Focused Pillars
              </span>
              <h3 className="text-xl font-bold text-[#F6F0EB]">
                What We Execute In-House
              </h3>

              <ul className="space-y-3 text-xs text-[#B8ADB2]">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#71334B] mt-1.5 shrink-0" />
                  <span>
                    <strong>Branding &amp; Graphic Design:</strong> Packaging dielines, product renders, brand identity &amp; PDP graphics.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#71334B] mt-1.5 shrink-0" />
                  <span>
                    <strong>Custom &amp; Shopify Storefronts:</strong> Mobile-fast e-commerce builds engineered for bundles and AOV.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#71334B] mt-1.5 shrink-0" />
                  <span>
                    <strong>AI Customer Care Chatbot:</strong> 24/7 product Q&amp;A and live order status lookup integrated with your store.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#71334B] mt-1.5 shrink-0" />
                  <span>
                    <strong>AI Image &amp; Video UGC Creatives:</strong> Scroll-stopping visual scenes, UGC ads, and direct-response video editing.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#71334B] mt-1.5 shrink-0" />
                  <span>
                    <strong>Performance Marketing:</strong> Meta Ads &amp; Google Ads managed around net contribution margin.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-[11px] font-mono tracking-widest text-[#B8ADB2] uppercase">
              Operating Principles
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F6F0EB] mt-2">
              The standards we bring to every consumer brand.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div
                  key={i}
                  className="p-7 rounded-2xl bg-[#110D0F] border border-[rgba(246,240,235,0.08)] space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[rgba(246,240,235,0.04)] border border-[rgba(246,240,235,0.08)] flex items-center justify-center text-[#F6F0EB]">
                    <Icon className="w-5 h-5 text-[#71334B]" />
                  </div>
                  <h3 className="text-base font-bold text-[#F6F0EB] pt-1">
                    {v.title}
                  </h3>
                  <p className="text-xs text-[#B8ADB2] leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Interactive Conversion CTA */}
        <FinalCTA
          title="Ready to partner with a team focused on"
          highlightedText="D2C growth bottlenecks?"
          subtitle="Tell us what stage your brand is in and what you need built or scaled first."
          defaultService="Full D2C Growth Partnership"
        />
      </main>

      <Footer />
    </div>
  );
}
