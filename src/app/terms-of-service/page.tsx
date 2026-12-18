import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BrandHeroBackground } from "@/components/ui/BrandHeroBackground";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  SITE_URL,
} from "@/lib/site";
import { ChevronRight, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | ZNX Labs — Your D2C Growth Partner.",
  description:
    "Standard terms of service and engagement conditions for ZNX Labs D2C branding, e-commerce development, AI chatbots, UGC creative production, and performance marketing.",
  alternates: {
    canonical: `${SITE_URL}/terms-of-service`,
  },
  openGraph: {
    title: "Terms of Service — ZNX Labs",
    description:
      "Standard terms of service and D2C growth engagement agreements.",
    url: `${SITE_URL}/terms-of-service`,
  },
};

export default function TermsOfServicePage() {
  return (
    <div className="relative flex flex-col min-h-screen bg-[#090708] text-[#F6F0EB]">
      <Navbar />

      <main className="flex-1 pb-24 lg:pb-32">
        {/* Header Hero Section */}
        <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 border-b border-[rgba(246,240,235,0.08)] overflow-hidden">
          <BrandHeroBackground />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-2 text-xs text-[#B8ADB2]"
            >
              <Link href="/" className="hover:text-[#F6F0EB] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
              <span className="text-[#F6F0EB] font-medium" aria-current="page">
                Terms of Service
              </span>
            </nav>

            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[rgba(246,240,235,0.1)] bg-[rgba(246,240,235,0.02)]">
                <FileText className="w-3.5 h-3.5 text-[#71334B]" />
                <span className="text-[11px] font-mono tracking-widest text-[#B8ADB2] uppercase">
                  Legal Terms
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F6F0EB]">
                Terms of Service &amp; Engagement
              </h1>

              <p className="text-xs font-mono text-[#B8ADB2]">
                Effective Date: December 15, 2026 • Version 3.0
              </p>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="mt-14 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-10 text-sm text-[#B8ADB2] leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#F6F0EB]">
                1. Engagement Overview
              </h2>
              <p>
                These Terms of Service govern access to and use of the ZNX Labs website and our D2C growth services—including Branding &amp; Graphic Designing, Custom &amp; Shopify E-Commerce Websites, AI Customer Care Chatbots, Performance Marketing (Meta &amp; Google Ads), and AI Image &amp; Video UGC Ad Creatives.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#F6F0EB]">
                2. Scope &amp; Retainer Agreements
              </h2>
              <p>
                Project deliverables, creative turnaround cadences, storefront milestones, and performance marketing retainers are governed by individual Statements of Work (SOW) or Master Services Agreements executed with each client brand. Where terms conflict, the executed SOW prevails.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#F6F0EB]">
                3. Brand &amp; Creative IP Rights
              </h2>
              <p>
                Upon receipt of milestone or retainer payments, final approved branding designs, packaging artwork, custom storefront codebases, and exported ad creative assets created specifically for your brand belong 100% to the client. Paid media ad spend is paid directly by the client to ad platforms (Meta / Google) under client-owned ad accounts.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#F6F0EB]">
                4. Ad Platform Policies &amp; Compliance
              </h2>
              <p>
                Clients warrant that product claims, ingredients, and certifications supplied for packaging, landing pages, chatbots, and Meta/Google ad creatives are accurate and compliant with applicable consumer regulations and advertising platform policies.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#F6F0EB]">
                5. Governing Law
              </h2>
              <p>
                These terms and any commercial disputes shall be governed by international commercial arbitration principles and the jurisdiction specified within individual executed client agreements.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#F6F0EB]">
                6. Contact Information
              </h2>
              <p>
                For legal notices or questions regarding our terms of engagement:
              </p>
              <div className="p-4 rounded-xl bg-[#110D0F] border border-[rgba(246,240,235,0.08)] font-mono text-xs text-[#F6F0EB]">
                Email:{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="underline hover:text-[#d6acc1] transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>{" "}
                • Phone:{" "}
                <a
                  href={CONTACT_PHONE_HREF}
                  className="underline hover:text-[#d6acc1] transition-colors"
                >
                  {CONTACT_PHONE}
                </a>
              </div>
            </section>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
