"use client";

import React from "react";
import { ShieldCheck, X } from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
} from "@/lib/site";

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyPolicyModal({ isOpen, onClose }: PrivacyPolicyModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-policy-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
    >
      <div 
        data-lenis-prevent
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#0d0d12] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl text-left"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#d6acc1]" />
            <h3 id="privacy-policy-title" className="text-lg font-bold text-white">
              ZNX Labs Enterprise Privacy Policy
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="no-shine p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5 focus:outline-none focus:ring-1 focus:ring-[#7e0e3c]"
            aria-label="Close privacy policy"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="mt-6 space-y-5 text-xs sm:text-sm text-neutral-300 leading-relaxed">
          <p>
            At <strong>ZNX Labs</strong> (&ldquo;Your D2C Growth Partner.&rdquo;), we safeguard your consumer brand assets, product packaging files, Shopify &amp; custom storefront data, Meta/Google ad accounts, and AI customer care integrations.
          </p>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-1">
              1. Information We Collect
            </h4>
            <p className="text-neutral-400">
              When you submit a brand enquiry through our website, we collect your name, work email address, brand or store name, service category, estimated budget, and the growth goals you share.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-1">
              2. How We Use Submitted Information
            </h4>
            <p className="text-neutral-400">
              Submitted information is strictly utilized to evaluate your D2C brand roadmap, review storefront or ad account opportunities, and communicate directly regarding your enquiry. We never sell or rent brand information to third parties.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-1">
              3. Storefront, Ad Account &amp; AI Data Safety
            </h4>
            <p className="text-neutral-400">
              We enforce encryption in transit (TLS 1.3), strict role-based collaborator access for Shopify, Meta Business Manager, and Google Ads, and zero-data-retention policies for AI creative or chatbot pipelines.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-1">
              4. Commercial Confidentiality
            </h4>
            <p className="text-neutral-400">
              All unpublished SKUs, packaging dielines, unit economics, ad performance benchmarks, and customer data shared during strategy discussions are protected under strict NDA standards.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-1">
              5. Contacting Our Data Controller
            </h4>
            <p className="text-neutral-400">
              If you have any questions regarding how your project information is stored or wish to request data deletion, contact us directly at:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-white underline font-mono">
                {CONTACT_EMAIL}
              </a>{" "}
              or{" "}
              <a href={CONTACT_PHONE_HREF} className="text-white underline font-mono">
                {CONTACT_PHONE}
              </a>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-4 border-t border-white/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold text-white bg-[#492332] hover:bg-[#5f2f42] rounded-lg transition-colors"
          >
            Close & Return
          </button>
        </div>
      </div>
    </div>
  );
}
