"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Lock, ShieldCheck, CheckCircle2, Loader2, Send } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/site";

interface FinalCTAProps {
  title?: string;
  highlightedText?: string;
  subtitle?: string;
  defaultService?: string;
}

export function FinalCTA({
  title = "Ready to eliminate your D2C brand’s",
  highlightedText = "growth bottlenecks?",
  subtitle = "Tell us what stage your brand is at—whether you need packaging & brand design, a Custom or Shopify store, an AI customer care bot, AI UGC creatives, or profitable Meta & Google Ads.",
  defaultService = "Full D2C Growth Partnership",
}: FinalCTAProps = {}) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    projectType: defaultService,
    description: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      setErrorMessage("Please enter your name.");
      return;
    }

    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMessage("Please enter a valid work email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/enquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          projectType: formData.projectType,
          source: "Page Bottom CTA Form",
          description:
            formData.description ||
            `Fast D2C enquiry from footer CTA for ${formData.projectType}. Phone: ${formData.phone}`,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setIsSuccess(true);
      } else {
        setErrorMessage(
          data.error || "Unable to submit enquiry. Please try again."
        );
      }
    } catch {
      setErrorMessage(
        `Connection error. Please try again or reach out at ${CONTACT_EMAIL} or ${CONTACT_PHONE}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative py-24 lg:py-36 bg-[#090708] overflow-hidden border-t border-[rgba(246,240,235,0.06)]">
      {/* Immersive Deep Vine & Burgundy Radial Atmosphere */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[#492332]/30 blur-[180px] pointer-events-none rounded-full"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[350px] bg-[#71334B]/20 blur-[140px] pointer-events-none rounded-full"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Column: Heading & Value Proposition */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[rgba(246,240,235,0.12)] bg-[rgba(246,240,235,0.03)] backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#71334B] animate-pulse" />
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d6acc1]">
                  Your D2C Growth Partner
                </span>
              </div>

              {/* Headline */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F6F0EB] leading-[1.1]">
                {title}{" "}
                {(() => {
                  const match = highlightedText.match(/(bottlenecks?)/i);
                  if (match) {
                    const parts = highlightedText.split(
                      new RegExp(`(${match[0]})`, "i")
                    );
                    return (
                      <>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F6F0EB] via-neutral-100 to-[#d6acc1]">
                          {parts[0]}
                        </span>
                        <span className="relative inline-block whitespace-nowrap align-baseline px-1 mx-0.5">
                          <span className="font-lobster font-normal text-[1.12em] tracking-normal text-[#d6acc1] inline-block select-none not-italic drop-shadow-sm">
                            {parts[1]}
                          </span>
                          <svg
                            viewBox="0 0 285 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="absolute -bottom-1 sm:-bottom-2 md:-bottom-2.5 left-0 w-full h-[12px] sm:h-[15px] md:h-[18px] text-[#d6acc1] pointer-events-none overflow-visible"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                          >
                            <motion.path
                              d="M 5 14 C 70 8, 180 5, 280 7"
                              stroke="currentColor"
                              strokeWidth="6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              initial={{ pathLength: 0, opacity: 0 }}
                              whileInView={{ pathLength: 1, opacity: 1 }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 1.1,
                                ease: [0.16, 1, 0.3, 1],
                                delay: 0.2,
                              }}
                            />
                          </svg>
                        </span>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F6F0EB] to-[#d6acc1]">
                          {parts.slice(2).join("")}
                        </span>
                      </>
                    );
                  }

                  return (
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F6F0EB] via-neutral-100 to-[#d6acc1]">
                      {highlightedText}
                    </span>
                  );
                })()}
              </h2>

              <p className="text-base sm:text-lg text-[#B8ADB2] font-normal leading-relaxed">
                {subtitle}
              </p>

              {/* Reassurance Badges */}
              <div className="pt-4 space-y-3.5 text-xs text-[#B8ADB2]">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-md bg-[#492332]/40 border border-[#71334B]/40 flex items-center justify-center text-[#d6acc1] shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[#F6F0EB] font-medium">
                    D2C specialist response within 24 hours
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-md bg-[#492332]/40 border border-[#71334B]/40 flex items-center justify-center text-[#d6acc1] shrink-0">
                    <Lock className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[#F6F0EB] font-medium">
                    Strict brand confidentiality &amp; NDA protection
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-md bg-[#492332]/40 border border-[#71334B]/40 flex items-center justify-center text-[#d6acc1] shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[#F6F0EB] font-medium">
                    Honest audit of your store, creative hooks &amp; ad funnel
                  </span>
                </div>
              </div>

              <div className="pt-4 text-xs text-[#B8ADB2]">
                Prefer a direct conversation?{" "}
                <a
                  href="https://cal.com/znx-labs-qupdl5/15min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F6F0EB] underline hover:text-[#d6acc1] transition-colors font-semibold"
                >
                  Schedule a 15-min call →
                </a>
              </div>
            </div>

            {/* Right Column: Embedded Quick-Enquiry Form */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.12)] p-6 sm:p-8 shadow-2xl shadow-black/80 relative">
                {isSuccess ? (
                  <div className="py-8 text-center space-y-5">
                    <div className="w-16 h-16 rounded-full bg-[#492332]/40 border border-[#71334B]/60 text-[#d6acc1] mx-auto flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div className="space-y-2">
                      <span className="text-[11px] font-mono uppercase tracking-widest text-[#d6acc1] font-semibold">
                        Request Received
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#F6F0EB]">
                        Thank you, {formData.fullName.split(" ")[0]}!
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8ADB2] max-w-sm mx-auto leading-relaxed">
                        Our D2C growth team will review your brand goals and reach out within <strong>24 hours</strong>. Stay tuned.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setIsSuccess(false);
                        setFormData({
                          fullName: "",
                          email: "",
                          phone: "",
                          projectType: defaultService,
                          description: "",
                        });
                      }}
                      className="btn-shine inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-[#F6F0EB] bg-[#492332] hover:bg-[#5f2d40] border border-[#71334B]/60 transition-all cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-[#d6acc1] font-semibold block mb-1">
                        D2C Growth Assessment
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-[#F6F0EB]">
                        Request a Brand &amp; Funnel Plan
                      </h3>
                    </div>

                    {errorMessage && (
                      <div className="p-3 rounded-xl bg-red-950/30 border border-red-500/40 text-xs text-red-300">
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-medium text-[#B8ADB2] mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              fullName: e.target.value,
                            })
                          }
                          placeholder="Alex Mercer"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[rgba(246,240,235,0.03)] border border-[rgba(246,240,235,0.1)] text-xs text-[#F6F0EB] placeholder:text-neutral-600 focus:outline-none focus:border-[#71334B]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#B8ADB2] mb-1">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="founder@yourbrand.com"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[rgba(246,240,235,0.03)] border border-[rgba(246,240,235,0.1)] text-xs text-[#F6F0EB] placeholder:text-neutral-600 focus:outline-none focus:border-[#71334B]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-medium text-[#B8ADB2] mb-1">
                          Phone / WhatsApp (Optional)
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder="+1 (555) 000-0000"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[rgba(246,240,235,0.03)] border border-[rgba(246,240,235,0.1)] text-xs text-[#F6F0EB] placeholder:text-neutral-600 focus:outline-none focus:border-[#71334B]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#B8ADB2] mb-1">
                          Primary Focus
                        </label>
                        <select
                          value={formData.projectType}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              projectType: e.target.value,
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#191316] border border-[rgba(246,240,235,0.1)] text-xs text-[#F6F0EB] focus:outline-none focus:border-[#71334B]"
                        >
                          <option value="Full D2C Growth Partnership">
                            Full D2C Growth Partnership
                          </option>
                          <option value="Branding & Graphic Designing">
                            Branding &amp; Graphic Designing
                          </option>
                          <option value="E-Commerce Website (Custom & Shopify)">
                            E-Commerce Website (Custom &amp; Shopify)
                          </option>
                          <option value="AI Customer Care Chatbot Service">
                            AI Customer Care Chatbot Service
                          </option>
                          <option value="Performance Marketing (Meta & Google Ads)">
                            Performance Marketing (Meta &amp; Google Ads)
                          </option>
                          <option value="AI Image & Video UGC Ad Creatives">
                            AI Image &amp; Video UGC Ad Creatives
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#B8ADB2] mb-1">
                        Store URL &amp; Current Goals (Optional)
                      </label>
                      <textarea
                        rows={2}
                        value={formData.description}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            description: e.target.value,
                          })
                        }
                        placeholder="Share your brand name, product category, or what you want to launch or scale..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[rgba(246,240,235,0.03)] border border-[rgba(246,240,235,0.1)] text-xs text-[#F6F0EB] placeholder:text-neutral-600 focus:outline-none focus:border-[#71334B] resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-shine w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-[#F6F0EB] bg-[#492332] hover:bg-[#5f2d40] active:bg-[#381a26] border border-[#71334B]/70 shadow-lg shadow-[#492332]/30 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting Request...</span>
                        </>
                      ) : (
                        <>
                          <span>Get a Response Within 24 Hours</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>

                    <p className="text-center text-[10px] text-neutral-500">
                      Protected under NDA. Only for D2C consumer brands.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
