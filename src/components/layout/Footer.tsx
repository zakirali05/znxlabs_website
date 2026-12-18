"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { ArrowUpRight, Mail, Phone, ShieldCheck } from "lucide-react";
import { PrivacyPolicyModal } from "@/components/ui/PrivacyPolicyModal";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
} from "@/lib/site";

export function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="relative bg-[#090708] border-t border-[rgba(246,240,235,0.1)] text-[#B8ADB2] pt-16 pb-12 sm:pt-20 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Brand & Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 border-b border-[rgba(246,240,235,0.08)]">
          {/* Brand Column (Col 1-4) */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-block"
              aria-label="ZNX Labs Homepage"
            >
              <Logo className="h-8 w-auto text-[#F6F0EB]" />
            </Link>

            <p className="text-sm text-[#F6F0EB] font-medium font-mono">
              Your D2C Growth Partner.
            </p>

            <p className="text-xs text-[#B8ADB2] leading-relaxed max-w-sm">
              ZNX Labs helps direct-to-consumer brands design standout packaging
              and identities, launch fast Shopify &amp; custom storefronts, deploy
              AI customer care, produce AI UGC creatives, and scale profitably
              with Meta &amp; Google Ads.
            </p>

            <div className="pt-2 text-xs text-[#B8ADB2] font-mono">
              Branding • E-Commerce • AI CX • UGC • Paid Ads
            </div>

            {/* Direct Contact */}
            <div className="pt-4 space-y-2 text-xs">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#B8ADB2] block font-semibold">
                Brand Inquiries
              </span>
              <div>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-1.5 text-[#F6F0EB] hover:text-[#71334B] font-mono transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#71334B]" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </div>
              <div>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="inline-flex items-center gap-1.5 text-[#F6F0EB] hover:text-[#71334B] font-mono transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#71334B]" />
                  <span>{CONTACT_PHONE}</span>
                </a>
              </div>
              <div className="pt-1">
                <a
                  href="https://linkedin.com/company/znxlabs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#B8ADB2] hover:text-[#F6F0EB] transition-colors"
                >
                  <span>LinkedIn / ZNX Labs</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" />
                </a>
              </div>
            </div>
          </div>

          {/* Core Services (Col 5-7) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#F6F0EB] font-semibold mb-3">
              D2C Growth Services
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/services/branding-graphic-design"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  Branding &amp; Graphic Designing
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ecommerce-website-development"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  E-Commerce Websites (Custom &amp; Shopify)
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ai-customer-care-chatbot"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  AI Customer Care Chatbot Service
                </Link>
              </li>
              <li>
                <Link
                  href="/services/performance-marketing"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  Performance Marketing (Meta &amp; Google Ads)
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ai-ugc-creatives"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  AI Image &amp; Video UGC Ad Creatives
                </Link>
              </li>
              <li className="pt-1">
                <Link
                  href="/services"
                  className="text-[11px] text-[#d6acc1] hover:text-[#F6F0EB] font-semibold"
                >
                  Explore All Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Capabilities & Focus (Col 8-10) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#F6F0EB] font-semibold mb-3">
              What We Deliver
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/services/branding-graphic-design"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  Packaging &amp; Dieline Design
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ecommerce-website-development"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  Shopify Plus &amp; Headless Builds
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ai-customer-care-chatbot"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  24/7 Order Tracking &amp; Product AI
                </Link>
              </li>
              <li>
                <Link
                  href="/services/performance-marketing"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  Meta Prospecting &amp; Google PMax
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ai-ugc-creatives"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  Direct-Response UGC Video Editing
                </Link>
              </li>
              <li>
                <Link
                  href="/#niches"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  D2C Niches We Scale
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Insights (Col 11-12) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#F6F0EB] font-semibold mb-3">
              Company
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  About ZNX Labs
                </Link>
              </li>
              <li>
                <Link
                  href="/how-we-work"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  How We Work
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  D2C Growth Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#F6F0EB] text-[#d6acc1] font-medium transition-colors"
                >
                  Book a Strategy Call →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B8ADB2]">
          <p>
            © 2026 ZNX Labs. All rights reserved. Your D2C Growth Partner.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="text-[#B8ADB2] hover:text-[#F6F0EB] transition-colors underline"
            >
              Privacy Policy
            </Link>
            <span className="text-neutral-700">•</span>
            <Link
              href="/terms-of-service"
              className="text-[#B8ADB2] hover:text-[#F6F0EB] transition-colors underline"
            >
              Terms of Service
            </Link>
            <span className="text-neutral-700">•</span>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="no-shine text-[#B8ADB2] hover:text-[#F6F0EB] transition-colors cursor-pointer inline-flex items-center gap-1"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#71334B]" />
              <span>Brand Confidentiality</span>
            </button>
          </div>
        </div>
      </div>

      {/* Accessible Confidentiality / Privacy Policy Modal */}
      <PrivacyPolicyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </footer>
  );
}
