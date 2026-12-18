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
import { ChevronRight, Lock } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | ZNX Labs — Your D2C Growth Partner.",
  description:
    "Privacy and brand confidentiality standards for ZNX Labs covering D2C storefronts, packaging assets, AI customer care chatbots, and ad account data.",
  alternates: {
    canonical: `${SITE_URL}/privacy-policy`,
  },
  openGraph: {
    title: "Privacy & Brand Confidentiality Policy — ZNX Labs",
    description:
      "Our standards for consumer brand asset confidentiality, storefront security, and zero unauthorized AI data retention.",
    url: `${SITE_URL}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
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
                Privacy Policy
              </span>
            </nav>

            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[rgba(246,240,235,0.1)] bg-[rgba(246,240,235,0.02)]">
                <Lock className="w-3.5 h-3.5 text-[#71334B]" />
                <span className="text-[11px] font-mono tracking-widest text-[#B8ADB2] uppercase">
                  Brand &amp; Data Protection
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F6F0EB]">
                Privacy &amp; Brand Confidentiality Policy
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
                1. Brand Confidentiality Commitment
              </h2>
              <p>
                ZNX Labs recognizes that unpublished SKU concepts, product formulas, packaging dielines, store sales figures, customer lists, and ad performance benchmarks are critical competitive assets for any D2C brand. All strategy calls and shared materials are treated under strict confidentiality standards.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#F6F0EB]">
                2. AI Creative &amp; Customer Care Data Handling
              </h2>
              <p>
                We never use private brand catalogs, customer conversations, product designs, or sales analytics to train public AI models. Both our AI Customer Care Chatbot systems and AI creative pipelines follow strict zero-data-retention (ZDR) configurations and brand-isolated environments.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#F6F0EB]">
                3. Information We Collect
              </h2>
              <p>
                We collect only essential contact and brand context needed to evaluate and execute D2C partnerships:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs">
                <li>
                  Contact details (full name, work email address, phone/WhatsApp number if provided, brand name).
                </li>
                <li>
                  Storefront URLs, creative briefs, product categories, and growth goals submitted via our enquiry forms.
                </li>
                <li>
                  Essential cookies and anonymized reliability telemetry for smooth website browsing.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#F6F0EB]">
                4. Ad Accounts &amp; Store Collaborator Security
              </h2>
              <p>
                Collaborator access to Shopify Stores, Meta Business Manager, and Google Ads accounts is managed solely via least-privilege partner permissions encrypted over TLS 1.3 and secured with multi-factor authentication (MFA).
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#F6F0EB]">
                5. Full Client Asset Ownership
              </h2>
              <p>
                Upon completion of contractual milestones, clients retain 100% ownership of all custom brand assets, packaging source files, Shopify/custom storefront codebases, produced ad creatives, and advertising account histories.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#F6F0EB]">
                6. Contact for Privacy Inquiries
              </h2>
              <p>
                For questions regarding data deletion, collaborator permissions, or mutual NDAs, reach out directly:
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
