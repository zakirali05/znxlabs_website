import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { BrandHeroBackground } from "@/components/ui/BrandHeroBackground";
import { TrackedWhatsAppLink } from "@/components/ui/TrackedLinks";
import { SERVICES_DATA } from "@/data/site-content";
import { CONTACT_EMAIL, CONTACT_PHONE, SITE_OG_IMAGE, SITE_URL } from "@/lib/site";
import {
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  Code2,
  Compass,
  FileText,
  MapPin,
  MessageCircle,
  PhoneCall,
  TrendingUp,
  Video,
  Workflow,
} from "lucide-react";

export const metadata: Metadata = {
  title: "AI Automation Services for Growing Businesses | ZNX Labs",
  description:
    "Explore our nine AI automation services: WhatsApp chatbots, AI voice agents, workflow automation, lead follow-ups, document entry, company knowledge bots, AI UGC ads, and audits.",
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: "AI Automation Services | ZNX Labs",
    description:
      "Practical AI chatbots, voice agents, workflow automation, AI UGC ad creatives, and custom software built for businesses.",
    url: `${SITE_URL}/services`,
    images: [SITE_OG_IMAGE],
  },
};

const SERVICE_ICONS: Record<string, React.ElementType> = {
  "ai-chatbots-whatsapp-automation": Bot,
  "ai-voice-agents": PhoneCall,
  "business-workflow-automation": Workflow,
  "sales-lead-follow-up-automation": TrendingUp,
  "document-data-entry-automation": FileText,
  "ai-assistants-company-knowledge": BookOpen,
  "custom-ai-software-integrations": Code2,
  "ai-ugc-video-photo-ads": Video,
  "ai-consulting-automation-audit": Compass,
};

export default function ServicesPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${SITE_URL}/services`,
      },
    ],
  };

  const catalogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Business AI Automation Services",
    provider: {
      "@type": "Organization",
      name: "ZNX Labs",
      url: SITE_URL,
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
    },
    areaServed: [
      "India",
      "Gujarat",
      "Ahmedabad",
      "United Arab Emirates",
      "Oman",
      "United States",
      "United Kingdom",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AI Automation Services",
      itemListElement: SERVICES_DATA.map((svc) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: svc.title,
          url: `${SITE_URL}/services/${svc.slug}`,
          description: svc.tagline,
        },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogJsonLd) }}
      />

      <div className="relative flex flex-col min-h-screen bg-[#090708] text-[#F6F0EB]">
        <Navbar />

        <main className="flex-1 pb-24 lg:pb-32">
          {/* Header Section */}
          <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 border-b border-[rgba(246,240,235,0.08)] overflow-hidden">
            <BrandHeroBackground />
            <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[rgba(246,240,235,0.12)] bg-[rgba(246,240,235,0.03)] backdrop-blur-md mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#71334B]" />
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d6acc1]">
                  AI Automation &amp; Implementation
                </span>
              </div>

              <h1 className="max-w-4xl mx-auto text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F6F0EB] leading-[1.1]">
                Nine practical ways we automate{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F6F0EB] via-neutral-100 to-[#d6acc1]">
                  repeated work and drive growth.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-[#B8ADB2] font-normal leading-relaxed">
                Start with one busy bottleneck like WhatsApp replies, missed calls, follow-up delays, data entry, or AI UGC ad creatives connected cleanly with the tools your team already knows.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
                <Link
                  href="/contact"
                  className="btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#492332] hover:bg-[#5f2f42] rounded-xl border border-[#7e0e3c]/50 shadow-lg shadow-[#492332]/30 transition-all"
                >
                  <span>Book a Free Automation Audit</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <TrackedWhatsAppLink
                  placement="services_hero"
                  className="btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#F6F0EB] bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#d6acc1]" />
                  <span>Chat on WhatsApp</span>
                </TrackedWhatsAppLink>
              </div>
            </div>
          </section>

          {/* 9 Detailed Service Blocks */}
          <div className="mt-20 space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {SERVICES_DATA.map((svc, idx) => {
              const Icon = SERVICE_ICONS[svc.slug] || Bot;
              return (
                <section
                  key={svc.slug}
                  id={svc.slug}
                  className="relative rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.1)] p-8 sm:p-12 lg:p-14 overflow-hidden hover:border-[rgba(246,240,235,0.2)] transition-colors"
                >
                  <div className="absolute top-0 right-0 w-96 h-96 bg-[#492332]/20 rounded-full blur-3xl pointer-events-none" />

                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    <div className="lg:col-span-6 space-y-5">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-bold text-[#d6acc1] bg-[#492332]/40 px-2.5 py-1 rounded border border-[#71334B]/50">
                          Service 0{idx + 1}
                        </span>
                        <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                          {svc.badgeLabel}
                        </span>
                      </div>

                      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                        {svc.title}
                      </h2>

                      <p className="text-sm font-medium text-[#d6acc1] leading-snug">
                        {svc.tagline}
                      </p>

                      <p className="text-sm sm:text-base text-[#B8ADB2] leading-relaxed">
                        {svc.whatWeBuild}
                      </p>

                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        <Link
                          href={`/services/${svc.slug}`}
                          className="btn-shine inline-flex items-center gap-2 text-xs font-semibold text-white bg-[#492332] hover:bg-[#5f2f42] px-5 py-3 rounded-xl border border-[#71334B]/60 transition-colors"
                        >
                          <span>See Use Cases, Steps &amp; FAQs</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href={`/contact?service=${encodeURIComponent(svc.title)}`}
                          className="inline-flex items-center gap-2 text-xs font-medium text-[#F6F0EB] bg-white/5 hover:bg-white/10 px-4 py-3 rounded-xl border border-white/10 transition-colors"
                        >
                          <span>Book Free Audit</span>
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <div className="rounded-2xl bg-[#090708]/80 border border-[rgba(246,240,235,0.08)] p-6 sm:p-7 space-y-4">
                        <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-2">
                          <Icon className="w-4 h-4 text-[#d6acc1]" />
                          <span>Example Business Applications:</span>
                        </h3>

                        <ul className="space-y-3">
                          {svc.useCases.map((uc, uIdx) => (
                            <li
                              key={uIdx}
                              className="flex items-start gap-3 text-xs sm:text-sm text-neutral-300"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#71334B] shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-white block font-medium">
                                  {uc.title}{" "}
                                  <span className="text-[11px] font-mono text-[#d6acc1] font-normal">
                                    ({uc.industry})
                                  </span>
                                </strong>
                                <span className="text-xs text-[#B8ADB2]">
                                  {uc.description}
                                </span>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </section>
              );
            })}
          </div>

          {/* Regional & Industries Cross-Links */}
          <section className="mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-[#110D0F] border border-[rgba(246,240,235,0.08)] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-2.5 text-[#B8ADB2]">
                <MapPin className="w-4 h-4 text-[#d6acc1] shrink-0" />
                <span>
                  Explore industry applications or regional coverage across India, UAE, Oman, USA, and UK:
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4 font-mono">
                <Link href="/#industries" className="text-[#F6F0EB] hover:text-[#d6acc1] underline">
                  7 Industries Served
                </Link>
                <Link href="/ai-automation-agency-gujarat" className="text-[#d6acc1] hover:underline">
                  Gujarat
                </Link>
                <Link href="/ai-automation-agency-ahmedabad" className="text-[#d6acc1] hover:underline">
                  Ahmedabad
                </Link>
                <Link href="/ai-automation-agency-uae" className="text-[#d6acc1] hover:underline">
                  UAE &amp; Dubai
                </Link>
                <Link href="/ai-automation-agency-oman" className="text-[#d6acc1] hover:underline">
                  Oman
                </Link>
                <Link href="/ai-automation-agency-usa" className="text-[#d6acc1] hover:underline">
                  USA
                </Link>
                <Link href="/ai-automation-agency-uk" className="text-[#d6acc1] hover:underline">
                  UK
                </Link>
              </div>
            </div>
          </section>

          {/* Interactive Conversion CTA */}
          <div className="mt-20">
            <FinalCTA />
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
