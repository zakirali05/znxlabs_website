import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { BrandHeroBackground } from "@/components/ui/BrandHeroBackground";
import { SITE_URL } from "@/lib/site";
import {
  Bot,
  CheckCircle2,
  Compass,
  Lock,
  Palette,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "How We Work — Our D2C Growth Process | ZNX Labs",
  description:
    "See how ZNX Labs launches and scales D2C brands across four structured stages: Brand & Store Audit, Design & Storefront Build, AI Care & UGC Engine, and Meta & Google Scaling.",
  alternates: {
    canonical: `${SITE_URL}/how-we-work`,
  },
  openGraph: {
    title: "How We Work — ZNX Labs | Your D2C Growth Partner.",
    description:
      "A clear, coordinated workflow connecting branding, storefronts, AI support, creatives, and paid acquisition.",
    url: `${SITE_URL}/how-we-work`,
  },
};

export default function HowWeWorkPage() {
  const stages = [
    {
      number: "01",
      name: "Brand & Funnel Audit",
      tagline:
        "We evaluate your unit economics, storefront conversion leaks, and positioning before designing or running ads.",
      details: [
        "We review your hero SKU margins, AOV opportunities, and target customer acquisition limits.",
        "We audit current packaging appeal, PDP clarity, mobile load speed, and checkout friction.",
        "We review historical support ticket logs to map recurring pre- and post-purchase buyer questions.",
        "We audit existing Meta Ads, Google Ads, and Merchant feeds for wasted spend or broken tracking.",
      ],
      deliverable: "Unit Economics & D2C Growth Roadmap",
      icon: Compass,
    },
    {
      number: "02",
      name: "Identity, Packaging & Storefront Build",
      tagline:
        "We craft visual branding and engineer your Shopify or custom storefront around conversion.",
      details: [
        "We refine brand identity guidelines, custom product packaging, and print-ready dielines.",
        "We design persuasive Product Detail Pages (PDPs) with clean comparison & benefit infographics.",
        "We develop your Shopify 2.0 or custom Next.js store with native cart upsells and bundles.",
        "We wire Meta Conversions API (CAPI), Pixel deduplication, GA4 events, and Enhanced Conversions.",
      ],
      deliverable: "Brand Files + Live Conversion Storefront",
      icon: Palette,
    },
    {
      number: "03",
      name: "AI Care & UGC Creative Engine",
      tagline:
        "We automate 24/7 storefront support and produce scroll-stopping creative batches for paid feeds.",
      details: [
        "We ground your AI Customer Care Chatbot in product ingredients, sizing, shipping, and return rules.",
        "We connect live Shopify/store order tracking webhooks so buyers get instant WISMO updates safely.",
        "We generate AI lifestyle photography around your real SKUs plus UGC-style video ad variations.",
        "We edit direct-response video hooks (9:16 Reels/Shorts, 4:5 Feed) tailored to buyer objections.",
      ],
      deliverable: "Live AI Chatbot + Ad-Ready UGC Creative Batches",
      icon: Bot,
    },
    {
      number: "04",
      name: "Launch, Test & Scale Paid Ads",
      tagline:
        "We run disciplined Meta and Google campaigns tied cleanly to blended revenue and inventory pace.",
      details: [
        "We launch structured Meta prospecting/retargeting alongside Google Shopping & Search.",
        "We monitor thumb-stop rate, hold rate, CTR, conversion rate, and store-level MER weekly.",
        "We rotate fresh AI UGC hooks and static angles continuously to beat creative fatigue.",
        "We feed top-performing ad angles directly back into PDP headlines and bundle offers.",
      ],
      deliverable: "Scaled Paid Acquisition & Weekly Growth Reviews",
      icon: TrendingUp,
    },
  ];

  const commitments = [
    {
      title: "Zero Agency Silos",
      desc: "Your designer, Shopify developer, UGC video editor, and media buyer coordinate weekly under one team.",
      icon: Users,
    },
    {
      title: "Safe Storefront Rollouts",
      desc: "All store code and AI widgets are staged and tested end-to-end before touching live checkout traffic.",
      icon: ShieldCheck,
    },
    {
      title: "Full Asset & Data Ownership",
      desc: "Your packaging dielines, store codebases, creative libraries, and ad accounts remain 100% yours.",
      icon: Lock,
    },
  ];

  return (
    <div className="relative flex flex-col min-h-screen bg-[#090708] text-[#F6F0EB]">
      <Navbar />

      <main className="flex-1 pb-24 lg:pb-32">
        {/* Header */}
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 border-b border-[rgba(246,240,235,0.08)] overflow-hidden">
          <BrandHeroBackground />
          <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[rgba(246,240,235,0.12)] bg-[rgba(246,240,235,0.03)] backdrop-blur-md mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#71334B]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d6acc1]">
                Our D2C Process
              </span>
            </div>

            <h1 className="max-w-4xl mx-auto text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F6F0EB] leading-[1.1]">
              How we take D2C brands from concept to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F6F0EB] via-neutral-100 to-[#d6acc1]">
                predictable scale.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-[#B8ADB2] font-normal leading-relaxed">
              Every service in our D2C stack connects directly into the next stage—so creative, storefront, support, and paid ads compound together cleanly.
            </p>
          </div>
        </section>

        {/* 4 Stages Detailed Section */}
        <section className="mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {stages.map((stage) => (
            <div
              key={stage.number}
              className="relative rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.12)] p-8 sm:p-12 transition-all hover:border-[rgba(246,240,235,0.22)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-[#492332] text-white flex items-center justify-center text-sm font-mono font-bold border border-[#7e0e3c]/50">
                      {stage.number}
                    </span>
                    <span className="text-xs font-mono uppercase tracking-widest text-[#d6acc1]">
                      Stage {stage.number}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {stage.name}
                  </h2>

                  <p className="text-sm sm:text-base text-neutral-300 font-medium leading-relaxed">
                    {stage.tagline}
                  </p>

                  <div className="pt-2">
                    <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block mb-1">
                        Key Deliverable At This Stage:
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-white flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#71334B] shrink-0" />
                        {stage.deliverable}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 bg-white/[0.02] border border-white/5 rounded-2xl p-6 sm:p-8 space-y-4">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold mb-3">
                    What Happens During This Stage:
                  </h3>

                  <ul className="space-y-3.5">
                    {stage.details.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-xs sm:text-sm text-neutral-300"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7e0e3c] mt-2 shrink-0" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Working Principles */}
        <section className="mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-mono tracking-widest text-[#d6acc1] uppercase">
              How We Partner
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2">
              How we protect your brand and ad budget.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {commitments.map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.title}
                  className="p-7 rounded-2xl bg-[#09090c] border border-white/10 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#492332]/50 text-white flex items-center justify-center border border-[#7e0e3c]/40">
                    <Icon className="w-5 h-5 text-[#d6acc1]" />
                  </div>
                  <h3 className="text-base font-bold text-white">{c.title}</h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    {c.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Interactive Conversion CTA */}
        <FinalCTA
          title="Ready to clear your brand’s"
          highlightedText="growth bottlenecks?"
          subtitle="Start with a straightforward audit of your branding, store UX, AI support potential, creatives, and Meta/Google ad accounts."
          defaultService="Full D2C Growth Partnership"
        />
      </main>

      <Footer />
    </div>
  );
}
