"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { PrivacyPolicyModal } from "@/components/ui/PrivacyPolicyModal";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  LINKEDIN_URL,
  SITE_TAGLINE,
  WHATSAPP_HREF,
} from "@/lib/site";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";
import { SERVICES_DATA } from "@/data/site-content";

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
              {SITE_TAGLINE}
            </p>

            <p className="text-xs text-[#B8ADB2] leading-relaxed max-w-sm">
              We automate the repeated work in your business, so your team can
              focus on customers and growth. Serving businesses across India,
              UAE, Oman, USA, and the UK.
            </p>

            <div className="pt-2 text-xs text-[#B8ADB2] font-mono">
              Chatbots • Voice AI • Workflows • Document Entry • AI UGC Ads
            </div>

            {/* Direct Contact */}
            <div className="pt-4 space-y-2 text-xs">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#B8ADB2] block font-semibold">
                Direct Contact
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
                  onClick={() => trackPhoneClick("footer")}
                  className="inline-flex items-center gap-1.5 text-[#F6F0EB] hover:text-[#71334B] font-mono transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#71334B]" />
                  <span>{CONTACT_PHONE}</span>
                </a>
              </div>
              <div>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("footer")}
                  className="inline-flex items-center gap-1.5 text-[#d6acc1] hover:text-[#F6F0EB] font-mono transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#71334B]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={LINKEDIN_URL}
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
              Automation Services
            </h4>
            <ul className="space-y-2 text-xs">
              {SERVICES_DATA.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-[#F6F0EB] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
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

          {/* Industries & Regions (Col 8-10) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#F6F0EB] font-semibold mb-3">
              Industries &amp; Locations
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/#industries"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  Manufacturing, Logistics &amp; Retail
                </Link>
              </li>
              <li>
                <Link
                  href="/#industries"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  Real Estate, Healthcare &amp; Education
                </Link>
              </li>
              <li>
                <Link
                  href="/#industries"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  CA, Legal &amp; Professional Services
                </Link>
              </li>
              <li className="pt-2">
                <Link
                  href="/"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  AI Automation Agency in India
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-automation-agency-gujarat"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  AI Automation Agency in Gujarat
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-automation-agency-ahmedabad"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  AI Automation Agency in Ahmedabad
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-automation-agency-uae"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  AI Automation Agency in UAE &amp; Dubai
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-automation-agency-oman"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  AI Automation Agency in Oman
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-automation-agency-usa"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  AI Automation Agency in USA
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-automation-agency-uk"
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  AI Automation Agency in UK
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
                  Automation Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#F6F0EB] text-[#d6acc1] font-medium transition-colors"
                >
                  Book a Free Audit →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B8ADB2]">
          <p>
            © 2026 ZNX Labs. All rights reserved. {SITE_TAGLINE}.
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
              <span>Data Confidentiality</span>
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
