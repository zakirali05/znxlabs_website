"use client";

import React from "react";
import { ShieldCheck, X } from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  SITE_TAGLINE,
} from "@/lib/site";
import { trackPhoneClick } from "@/lib/analytics";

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
              ZNX Labs Data &amp; Privacy Policy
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
            At <strong>ZNX Labs</strong> ({SITE_TAGLINE}), we protect your company documents, customer lists, WhatsApp conversation logs, CRM pipelines, and internal software connections.
          </p>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-1">
              1. Information We Collect
            </h4>
            <p className="text-neutral-400">
              When you book a free automation audit or submit an inquiry on our website, we collect your name, work email or phone number, company name, industry, current software tools, and workflow notes.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-1">
              2. How We Use Submitted Information
            </h4>
            <p className="text-neutral-400">
              Submitted details are strictly used to audit your repeated manual work, recommend practical automations, and follow up on your inquiry. We never sell or share client information with third parties.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-1">
              3. Workflow, Document &amp; AI Data Safety
            </h4>
            <p className="text-neutral-400">
              We enforce encrypted connections (TLS 1.3), role-based access for your CRM, WhatsApp Business API, or accounting systems, and zero-data-retention AI policies so private files are never used to train public models.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-1">
              4. Commercial Confidentiality
            </h4>
            <p className="text-neutral-400">
              All price sheets, SOP manuals, customer inquiries, vendor bills, and operational notes shared during audit calls are protected under strict NDA standards.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-semibold mb-1">
              5. Contacting Our Team
            </h4>
            <p className="text-neutral-400">
              If you have any questions regarding how your business information is stored or wish to request deletion, contact us directly at:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-white underline font-mono">
                {CONTACT_EMAIL}
              </a>{" "}
              or{" "}
              <a
                href={CONTACT_PHONE_HREF}
                onClick={() => trackPhoneClick("privacy_modal")}
                className="text-white underline font-mono"
              >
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
