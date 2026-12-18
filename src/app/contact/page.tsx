"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BrandHeroBackground } from "@/components/ui/BrandHeroBackground";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
} from "@/lib/site";

interface ContactFormState {
  fullName: string;
  email: string;
  company: string;
  projectType: string;
  description: string;
  budget: string;
  _hp_company_url: string;
}

const PROJECT_TYPES = [
  "Full D2C Growth Partnership",
  "Branding & Graphic Designing",
  "E-Commerce Website (Custom & Shopify)",
  "AI Customer Care Chatbot Service",
  "Performance Marketing (Meta & Google Ads)",
  "AI Image & Video UGC Ad Creatives",
];

const BUDGET_OPTIONS = [
  "Under $2,000",
  "$2,000–$10,000",
  "$10,000+",
  "Not sure yet",
];

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormState>({
    fullName: "",
    email: "",
    company: "",
    projectType: "Full D2C Growth Partnership",
    description: "",
    budget: "$2,000–$10,000",
    _hp_company_url: "",
  });

  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  const validate = (): boolean => {
    const errs: Record<string, string> = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      errs.fullName = "Please enter your full name.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errs.email = "Please enter a valid work email address.";
    }

    if (!formData.company.trim() || formData.company.trim().length < 2) {
      errs.company = "Please enter your D2C brand or store name.";
    }

    if (
      !formData.description.trim() ||
      formData.description.trim().length < 10
    ) {
      errs.description =
        "Please describe your brand, store stage, or growth goals (minimum 10 characters).";
    }

    setClientErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/enquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          source: "Contact Page (/contact)",
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setServerError(
          data.error ||
            `Unable to submit enquiry. Please verify your details or reach us directly at ${CONTACT_EMAIL} or ${CONTACT_PHONE}.`
        );
        if (data.details) {
          setClientErrors(data.details);
        }
      } else {
        setSubmissionSuccess({
          referenceId: data.referenceId,
          message: data.message,
        });
      }
    } catch {
      setServerError(
        `A network connection error occurred. Please check your connection or contact us directly at ${CONTACT_EMAIL} or ${CONTACT_PHONE}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyReference = () => {
    if (submissionSuccess?.referenceId) {
      navigator.clipboard.writeText(submissionSuccess.referenceId);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2500);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      email: "",
      company: "",
      projectType: "Full D2C Growth Partnership",
      description: "",
      budget: "$2,000–$10,000",
      _hp_company_url: "",
    });
    setClientErrors({});
    setServerError(null);
    setSubmissionSuccess(null);
  };

  return (
    <div className="relative flex flex-col min-h-screen bg-[#090708] text-[#F6F0EB]">
      <Navbar />

      <main className="flex-1">
        <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 border-b border-[rgba(246,240,235,0.08)] overflow-hidden">
          <BrandHeroBackground />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column: Context & Assurances */}
              <div className="lg:col-span-5 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[rgba(246,240,235,0.12)] bg-[rgba(246,240,235,0.03)] backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#71334B]" />
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d6acc1]">
                    Your D2C Growth Partner
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]">
                  Tell us where you want to grow your D2C brand.
                </h1>

                <p className="text-base sm:text-lg text-neutral-300 font-normal leading-relaxed">
                  Whether launching a new product line or scaling an active store, tell us which pillar you want to unlock—Branding &amp; Packaging, Custom or Shopify Stores, AI Customer Care, UGC Creatives, or Meta &amp; Google Ads.
                </p>

                {/* Assurances */}
                <div className="pt-6 space-y-4 border-t border-white/10">
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-[#492332]/50 border border-[#7e0e3c]/40 flex items-center justify-center shrink-0 text-white">
                      <Clock className="w-4 h-4 text-[#d6acc1]" />
                    </div>
                    <div>
                      <h2 className="text-xs font-semibold text-white">
                        Fast Response Within 1 Business Day
                      </h2>
                      <p className="text-xs text-neutral-400 mt-0.5 leading-relaxed">
                        A D2C growth specialist reviews your store URL, product niche, and brief within 24 hours.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-[#492332]/50 border border-[#7e0e3c]/40 flex items-center justify-center shrink-0 text-white">
                      <Lock className="w-4 h-4 text-[#d6acc1]" />
                    </div>
                    <div>
                      <h2 className="text-xs font-semibold text-white">
                        Strict Brand Confidentiality
                      </h2>
                      <p className="text-xs text-neutral-400 mt-0.5 leading-relaxed">
                        Upcoming SKUs, packaging specs, ad economics, and store analytics remain strictly confidential under NDA standards.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-[#492332]/50 border border-[#7e0e3c]/40 flex items-center justify-center shrink-0 text-white">
                      <ShieldCheck className="w-4 h-4 text-[#d6acc1]" />
                    </div>
                    <div>
                      <h2 className="text-xs font-semibold text-white">
                        Honest, Actionable Roadmap
                      </h2>
                      <p className="text-xs text-neutral-400 mt-0.5 leading-relaxed">
                        You get a clear recommendation on what will improve conversion and paid scale fastest.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Direct channels */}
                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3 text-xs">
                  <span className="text-neutral-400 font-mono uppercase tracking-wider block text-[10px]">
                    Prefer Email or Scheduling Directly?
                  </span>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-neutral-300">
                      <Mail className="w-3.5 h-3.5 text-[#d6acc1]" />
                      <span className="text-neutral-400">Email:</span>
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="text-white hover:text-[#d6acc1] underline font-mono"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </div>
                    <div className="flex items-center gap-2 text-neutral-300">
                      <Phone className="w-3.5 h-3.5 text-[#d6acc1]" />
                      <span className="text-neutral-400">Phone:</span>
                      <a
                        href={CONTACT_PHONE_HREF}
                        className="text-white hover:text-[#d6acc1] underline font-mono"
                      >
                        {CONTACT_PHONE}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Form */}
              <div className="lg:col-span-7">
                <div className="rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.12)] p-7 sm:p-10 shadow-2xl relative">
                  {submissionSuccess ? (
                    <div className="py-8 text-center space-y-6">
                      <div className="w-16 h-16 rounded-full bg-[#492332]/40 border border-[#71334B]/60 text-[#d6acc1] mx-auto flex items-center justify-center">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>

                      <div className="space-y-2">
                        <span className="text-xs font-mono uppercase tracking-widest text-[#d6acc1] font-semibold">
                          Enquiry Confirmed
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-white">
                          Thank You, {formData.fullName.split(" ")[0]}
                        </h2>
                        <p className="text-xs sm:text-sm text-neutral-300 max-w-md mx-auto leading-relaxed">
                          We have logged your D2C enquiry for{" "}
                          <strong className="text-white">
                            {formData.company}
                          </strong>
                          . A specialist will review your brief and follow up within 1 business day.
                        </p>
                      </div>

                      <div className="max-w-md mx-auto p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
                        <div className="text-left">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block">
                            Reference Number
                          </span>
                          <span className="font-mono text-sm font-semibold text-white">
                            {submissionSuccess.referenceId}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={handleCopyReference}
                          className="px-3 py-1.5 text-xs font-medium rounded-lg bg-white/5 hover:bg-white/10 text-neutral-300 border border-white/10 flex items-center gap-1.5 transition-colors"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>{copiedRef ? "Copied" : "Copy"}</span>
                        </button>
                      </div>

                      <div className="pt-4">
                        <button
                          type="button"
                          onClick={handleReset}
                          className="text-xs text-neutral-400 hover:text-white underline font-medium transition-colors"
                        >
                          Submit another enquiry or update details
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      <div className="hidden" aria-hidden="true">
                        <label htmlFor="_hp_company_url">
                          Do not fill this field
                        </label>
                        <input
                          id="_hp_company_url"
                          name="_hp_company_url"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={formData._hp_company_url}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              _hp_company_url: e.target.value,
                            })
                          }
                        />
                      </div>

                      {serverError && (
                        <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/40 text-red-200 text-xs flex items-start gap-3">
                          <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                          <span>{serverError}</span>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="fullName"
                            className="block text-xs font-medium text-neutral-300 mb-1.5"
                          >
                            Full Name <span className="text-[#d6acc1]">*</span>
                          </label>
                          <input
                            id="fullName"
                            type="text"
                            required
                            placeholder="e.g. Riya Patel"
                            value={formData.fullName}
                            onChange={(e) => {
                              setFormData({
                                ...formData,
                                fullName: e.target.value,
                              });
                              if (clientErrors.fullName) {
                                setClientErrors({
                                  ...clientErrors,
                                  fullName: "",
                                });
                              }
                            }}
                            className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border text-sm text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#7e0e3c] transition-all ${
                              clientErrors.fullName
                                ? "border-red-500/80 bg-red-950/10"
                                : "border-white/10 hover:border-white/20"
                            }`}
                          />
                          {clientErrors.fullName && (
                            <p className="mt-1 text-xs text-red-400">
                              {clientErrors.fullName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="email"
                            className="block text-xs font-medium text-neutral-300 mb-1.5"
                          >
                            Work Email <span className="text-[#d6acc1]">*</span>
                          </label>
                          <input
                            id="email"
                            type="email"
                            required
                            placeholder="founder@yourbrand.com"
                            value={formData.email}
                            onChange={(e) => {
                              setFormData({
                                ...formData,
                                email: e.target.value,
                              });
                              if (clientErrors.email) {
                                setClientErrors({ ...clientErrors, email: "" });
                              }
                            }}
                            className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border text-sm text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#7e0e3c] transition-all ${
                              clientErrors.email
                                ? "border-red-500/80 bg-red-950/10"
                                : "border-white/10 hover:border-white/20"
                            }`}
                          />
                          {clientErrors.email && (
                            <p className="mt-1 text-xs text-red-400">
                              {clientErrors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="company"
                          className="block text-xs font-medium text-neutral-300 mb-1.5"
                        >
                          D2C Brand / Store Name{" "}
                          <span className="text-[#d6acc1]">*</span>
                        </label>
                        <input
                          id="company"
                          type="text"
                          required
                          placeholder="e.g. Aura Botanicals (Shopify / Custom)"
                          value={formData.company}
                          onChange={(e) => {
                            setFormData({
                              ...formData,
                              company: e.target.value,
                            });
                            if (clientErrors.company) {
                              setClientErrors({ ...clientErrors, company: "" });
                            }
                          }}
                          className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border text-sm text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#7e0e3c] transition-all ${
                            clientErrors.company
                              ? "border-red-500/80 bg-red-950/10"
                              : "border-white/10 hover:border-white/20"
                          }`}
                        />
                        {clientErrors.company && (
                          <p className="mt-1 text-xs text-red-400">
                            {clientErrors.company}
                          </p>
                        )}
                      </div>

                      <div>
                        <span className="block text-xs font-medium text-neutral-300 mb-1.5">
                          Service Needed{" "}
                          <span className="text-[#d6acc1]">*</span>
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {PROJECT_TYPES.map((pt) => {
                            const isSelected = formData.projectType === pt;
                            return (
                              <button
                                key={pt}
                                type="button"
                                onClick={() =>
                                  setFormData({ ...formData, projectType: pt })
                                }
                                className={`px-3 py-2.5 rounded-xl text-left text-xs font-medium border transition-all ${
                                  isSelected
                                    ? "bg-[#492332] text-white border-[#7e0e3c] shadow-sm font-semibold"
                                    : "bg-white/[0.02] text-neutral-400 border-white/10 hover:border-white/20 hover:text-white"
                                }`}
                              >
                                {pt}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <span className="block text-xs font-medium text-neutral-300 mb-1.5">
                          Estimated Monthly / Project Budget{" "}
                          <span className="text-neutral-500 font-normal">
                            (Optional)
                          </span>
                        </span>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {BUDGET_OPTIONS.map((opt) => {
                            const isSelected = formData.budget === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() =>
                                  setFormData({ ...formData, budget: opt })
                                }
                                className={`px-3 py-2 rounded-xl text-center text-xs font-medium border transition-all ${
                                  isSelected
                                    ? "bg-[#492332] text-white border-[#7e0e3c] font-semibold"
                                    : "bg-white/[0.02] text-neutral-400 border-white/10 hover:border-white/20 hover:text-white"
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="description"
                          className="block text-xs font-medium text-neutral-300 mb-1.5"
                        >
                          Brand Details, Store Link &amp; Growth Goals{" "}
                          <span className="text-[#d6acc1]">*</span>
                        </label>
                        <textarea
                          id="description"
                          rows={4}
                          required
                          placeholder="Share your product category, website URL (if live), and whether you need packaging design, a Shopify/custom store, AI chatbot support, UGC ad creatives, or Meta/Google ads..."
                          value={formData.description}
                          onChange={(e) => {
                            setFormData({
                              ...formData,
                              description: e.target.value,
                            });
                            if (clientErrors.description) {
                              setClientErrors({
                                ...clientErrors,
                                description: "",
                              });
                            }
                          }}
                          className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border text-sm text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#7e0e3c] transition-all ${
                            clientErrors.description
                              ? "border-red-500/80 bg-red-950/10"
                              : "border-white/10 hover:border-white/20"
                          }`}
                        />
                        {clientErrors.description ? (
                          <p className="mt-1 text-xs text-red-400">
                            {clientErrors.description}
                          </p>
                        ) : (
                          <p className="mt-1 text-[11px] text-neutral-500">
                            Include your Shopify or current site URL if applicable so we can review it before our call.
                          </p>
                        )}
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="btn-shine w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-sm font-semibold text-white bg-[#492332] hover:bg-[#5f2f42] active:bg-[#381a26] border border-[#7e0e3c]/60 shadow-lg shadow-[#492332]/40 transition-all focus:outline-none focus:ring-2 focus:ring-[#7e0e3c] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>Sending Your Enquiry...</span>
                            </>
                          ) : (
                            <>
                              <span>Request D2C Growth Plan</span>
                              <ArrowRight className="w-4 h-4" />
                            </>
                          )}
                        </button>
                      </div>

                      <p className="text-center text-[11px] text-neutral-500">
                        Your brand details are protected under strict confidentiality. No spam.
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
