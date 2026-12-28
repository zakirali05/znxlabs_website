"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BrandHeroBackground } from "@/components/ui/BrandHeroBackground";
import { SERVICES_DATA } from "@/data/site-content";
import {
  trackFormSubmission,
  trackPhoneClick,
  trackWhatsAppClick,
} from "@/lib/analytics";
import {
  CAL_BOOKING_URL,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  WHATSAPP_HREF,
} from "@/lib/site";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";

const PROJECT_TYPES = [
  ...SERVICES_DATA.map((service) => service.title),
  "Not Sure Yet — Need a Free Automation Audit",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    projectType: SERVICES_DATA[0]?.title || "Business Workflow Automation",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [submissionSuccess, setSubmissionSuccess] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionError(null);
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
        setSubmissionError(
          data.error || "Something went wrong. Please try again or reach us on WhatsApp."
        );
      } else {
        trackFormSubmission("Contact Page (/contact)", formData.projectType);
        setSubmissionSuccess({
          referenceId: data.referenceId,
          message: data.message,
        });
      }
    } catch {
      setSubmissionError(
        "Unable to send right now. Please message us on WhatsApp or call us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative flex flex-col min-h-screen bg-[#090708] text-[#F6F0EB]">
      <Navbar />

      <main className="flex-1 pb-24 lg:pb-32">
        {/* Hero Header */}
        <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 border-b border-[rgba(246,240,235,0.08)] overflow-hidden">
          <BrandHeroBackground />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-2 text-xs text-[#B8ADB2]"
            >
              <Link href="/" className="hover:text-[#F6F0EB] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#7D7478]" />
              <span className="text-[#F6F0EB]">Contact</span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#110D0F] border border-[#492332]/40 text-xs font-mono text-[#d6acc1] mb-6">
                <span>Free Automation Audit</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#71334B]" />
                <span>Direct Team Response</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
                Book a{" "}
                <span className="font-serif-accent italic font-normal text-[#d6acc1]">
                  Free Automation Audit
                </span>{" "}
                for Your Business.
              </h1>

              <p className="text-lg text-[#B8ADB2] leading-relaxed">
                Tell us which manual tasks take up your team&apos;s day—WhatsApp replies, phone calls, sales follow-ups, or bill entry—and we will map a clear plan to automate them safely.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-6">
              {/* WhatsApp Fast Action */}
              <div className="p-7 rounded-3xl bg-[#110D0F] border border-[#71334B]/40 space-y-4">
                <span className="inline-block text-xs font-mono uppercase tracking-wider text-[#d6acc1]">
                  Fastest Way to Connect
                </span>
                <h2 className="text-xl font-bold text-white">
                  Chat Directly on WhatsApp
                </h2>
                <p className="text-sm text-[#B8ADB2] leading-relaxed">
                  Share a quick voice note or message about the workflow you want to automate. We reply during business hours across India.
                </p>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("contact_page")}
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-full text-sm font-semibold text-white bg-[#492332] border border-[#71334B] hover:bg-[#5c2c3f] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#d6acc1]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Direct Contact Channels */}
              <div className="p-7 rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.1)] space-y-5">
                <h3 className="text-base font-bold text-white">
                  Direct Contact Details
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3 text-neutral-300">
                    <Mail className="w-4 h-4 text-[#d6acc1] shrink-0" />
                    <span className="text-[#B8ADB2]">Email:</span>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-white hover:text-[#d6acc1] underline font-mono"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-neutral-300">
                    <Phone className="w-4 h-4 text-[#d6acc1] shrink-0" />
                    <span className="text-[#B8ADB2]">Phone:</span>
                    <a
                      href={CONTACT_PHONE_HREF}
                      onClick={() => trackPhoneClick("contact_page")}
                      className="text-white hover:text-[#d6acc1] underline font-mono"
                    >
                      {CONTACT_PHONE}
                    </a>
                  </div>
                  <div className="flex items-start gap-3 text-neutral-300">
                    <Calendar className="w-4 h-4 text-[#d6acc1] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[#B8ADB2] block">15-Minute Calendar Slot:</span>
                      <a
                        href={CAL_BOOKING_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-[#d6acc1] underline text-xs font-mono"
                      >
                        Pick a meeting time on Cal.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* What happens on the call */}
              <div className="p-7 rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.1)] space-y-4">
                <h3 className="text-base font-bold text-white">
                  What Happens After You Enquire
                </h3>
                <ul className="space-y-3 text-sm text-[#B8ADB2]">
                  <li className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#d6acc1] shrink-0 mt-0.5" />
                    <span>
                      We reply promptly to confirm a short 15-minute audit call.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#d6acc1] shrink-0 mt-0.5" />
                    <span>
                      We listen to your current process and tell you honestly what should be automated first—with no pushy sales pitch.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#d6acc1] shrink-0 mt-0.5" />
                    <span>
                      Remote audits across India, plus in-person visits in{" "}
                      <Link
                        href="/ai-automation-agency-ahmedabad"
                        className="text-[#d6acc1] hover:underline"
                      >
                        Ahmedabad
                      </Link>{" "}
                      and across{" "}
                      <Link
                        href="/ai-automation-agency-gujarat"
                        className="text-[#d6acc1] hover:underline"
                      >
                        Gujarat
                      </Link>
                      .
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-7">
              <div className="p-8 sm:p-10 rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.12)]">
                {submissionSuccess ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-14 h-14 mx-auto rounded-full bg-[#492332]/40 border border-[#71334B] flex items-center justify-center text-[#d6acc1]">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">
                      Audit Request Received
                    </h2>
                    <p className="text-sm text-[#B8ADB2] max-w-md mx-auto">
                      {submissionSuccess.message}
                    </p>
                    <p className="text-xs font-mono text-[#d6acc1]">
                      Reference ID: {submissionSuccess.referenceId}
                    </p>
                    <div className="pt-4 flex flex-wrap justify-center gap-3">
                      <a
                        href={WHATSAPP_HREF}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackWhatsAppClick("contact_success")}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-[#492332] border border-[#71334B] hover:bg-[#5c2c3f] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send Notes on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmissionSuccess(null);
                          setFormData((prev) => ({ ...prev, message: "" }));
                        }}
                        className="px-5 py-2.5 rounded-full text-xs font-semibold text-[#B8ADB2] hover:text-white border border-[rgba(246,240,235,0.14)]"
                      >
                        Submit Another Request
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-1">
                        Tell Us About Your Business Workflow
                      </h2>
                      <p className="text-sm text-[#B8ADB2]">
                        Share basic details below. No technical jargon needed.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-[#B8ADB2] mb-1.5"
                        >
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="Rajesh Patel"
                          className="w-full px-4 py-3 rounded-xl bg-[#090708] border border-[rgba(246,240,235,0.14)] text-white text-sm placeholder:text-[#7D7478] focus:outline-none focus:border-[#d6acc1]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-medium text-[#B8ADB2] mb-1.5"
                        >
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder="+91 98XXX XXXXX"
                          className="w-full px-4 py-3 rounded-xl bg-[#090708] border border-[rgba(246,240,235,0.14)] text-white text-sm placeholder:text-[#7D7478] focus:outline-none focus:border-[#d6acc1]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-[#B8ADB2] mb-1.5"
                        >
                          Work Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="rajesh@yourcompany.in"
                          className="w-full px-4 py-3 rounded-xl bg-[#090708] border border-[rgba(246,240,235,0.14)] text-white text-sm placeholder:text-[#7D7478] focus:outline-none focus:border-[#d6acc1]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-company"
                          className="block text-xs font-medium text-[#B8ADB2] mb-1.5"
                        >
                          Company Name &amp; City
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          value={formData.company}
                          onChange={(e) =>
                            setFormData({ ...formData, company: e.target.value })
                          }
                          placeholder="e.g. Patel Engineering, Ahmedabad"
                          className="w-full px-4 py-3 rounded-xl bg-[#090708] border border-[rgba(246,240,235,0.14)] text-white text-sm placeholder:text-[#7D7478] focus:outline-none focus:border-[#d6acc1]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-medium text-[#B8ADB2] mb-1.5"
                      >
                        What Do You Want to Automate? *
                      </label>
                      <select
                        id="contact-service"
                        value={formData.projectType}
                        onChange={(e) =>
                          setFormData({ ...formData, projectType: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#090708] border border-[rgba(246,240,235,0.14)] text-white text-sm focus:outline-none focus:border-[#d6acc1]"
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type} className="bg-[#110D0F]">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-[#B8ADB2] mb-1.5"
                      >
                        Briefly Describe the Manual Work You Want to Reduce *
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Example: We receive 50+ WhatsApp enquiries daily and lose track of follow-ups, or our team types PDF supplier bills into Tally manually."
                        className="w-full px-4 py-3 rounded-xl bg-[#090708] border border-[rgba(246,240,235,0.14)] text-white text-sm placeholder:text-[#7D7478] focus:outline-none focus:border-[#d6acc1]"
                      />
                    </div>

                    {submissionError && (
                      <div className="p-3.5 rounded-xl bg-red-950/50 border border-red-500/40 text-xs text-red-200">
                        {submissionError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full text-sm font-semibold text-white bg-[#492332] border border-[#71334B] hover:bg-[#5c2c3f] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      <span>
                        {isSubmitting
                          ? "Sending Request..."
                          : "Book a Free Automation Audit"}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <p className="text-[11px] text-[#7D7478] leading-relaxed text-center">
                      By submitting this form, you agree to our{" "}
                      <Link
                        href="/privacy-policy"
                        className="text-[#B8ADB2] underline hover:text-white"
                      >
                        Privacy Policy
                      </Link>
                      . Your business details stay private.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
