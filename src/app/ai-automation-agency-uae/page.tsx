import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { BrandHeroBackground } from "@/components/ui/BrandHeroBackground";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TrackedPhoneLink, TrackedWhatsAppLink } from "@/components/ui/TrackedLinks";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  SITE_OG_IMAGE,
  SITE_URL,
} from "@/lib/site";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Stethoscope,
  Truck,
} from "lucide-react";

const PAGE_URL = `${SITE_URL}/ai-automation-agency-uae`;

export const metadata: Metadata = {
  title: "AI Automation Agency in UAE & Dubai | ZNX Labs",
  description:
    "Work with an AI automation agency in UAE and Dubai building bilingual WhatsApp bots, AI voice agents, ERP bill automation, and AI UGC ad creatives for fast-growing businesses.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "AI Automation Agency in UAE & Dubai | ZNX Labs",
    description:
      "Practical WhatsApp lead response, clinic booking bots, freight document extraction, and AI UGC ads for teams across Dubai, Abu Dhabi, and Sharjah.",
    url: PAGE_URL,
    siteName: "ZNX Labs",
    type: "website",
    locale: "en_AE",
    images: [
      {
        url: SITE_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "AI Automation Agency in UAE and Dubai: ZNX Labs",
      },
    ],
  },
};

const uaeSectors = [
  {
    icon: Building2,
    sector: "Real Estate Brokerages & Developers (Dubai Marina, Business Bay, Abu Dhabi)",
    problem:
      "High-cost property portal and social media leads go cold within minutes when agents are busy conducting site viewings or driving between communities.",
    solution:
      "Instant WhatsApp and AI voice lead qualification in English and Arabic that shares approved brochures, checks budget and timeline, and books confirmed viewings.",
  },
  {
    icon: Stethoscope,
    sector: "Medical, Dental & Aesthetic Clinics (Healthcare City, Jumeirah, Khalifa City)",
    problem:
      "Front-desk coordinators juggle walk-in patients alongside constant WhatsApp enquiries about treatment slots, insurance panels, and pre-visit preparation.",
    solution:
      "Automated WhatsApp booking desks paired with friendly appointment reminder calls that cut missed consultations while keeping urgent queries routed to clinic staff.",
  },
  {
    icon: Truck,
    sector: "Free Zone Trading & Freight Logistics (Jebel Ali, Dubai South, Sharjah)",
    problem:
      "Operations executives spend hours typing packing lists, commercial invoices, airway bills, and customs status messages across Excel, Zoho, and client email threads.",
    solution:
      "Automated document extraction from PDFs and WhatsApp scans directly into your ERP or accounting software with instant shipment milestone updates.",
  },
  {
    icon: ShoppingBag,
    sector: "Consumer Brands & Retail (Dubai, Abu Dhabi & GCC E-Commerce)",
    problem:
      "Ad fatigue increases acquisition cost quickly while cash-on-delivery orders need manual confirmation before dispatch to prevent costly returns.",
    solution:
      "AI made UGC video and photo ad creatives to refresh Meta and TikTok campaigns faster, plus automated WhatsApp COD order verification before courier pickup.",
  },
];

const uaeExamples = [
  {
    title: "Bilingual Property Inquiry & Viewing Desk",
    context: "Dubai & Abu Dhabi real estate teams",
    summary:
      "When a buyer messages from Property Finder, Bayut, or an Instagram ad, an AI WhatsApp assistant replies within seconds in English or Arabic, qualifies off-plan vs. ready preferences, and books a slot directly on the agent's calendar.",
    href: "/services/ai-chatbots-whatsapp-automation",
    linkLabel: "Explore WhatsApp Automation",
  },
  {
    title: "Commercial Invoice & Packing List Entry",
    context: "JAFZA, DAFZA & Sharjah import/export firms",
    summary:
      "Supplier PDFs and scanned customs paperwork sent over email are parsed automatically, checked against purchase orders, and queued cleanly for manager review into QuickBooks, Zoho Books, or Tally.",
    href: "/services/document-data-entry-automation",
    linkLabel: "Explore Document Automation",
  },
  {
    title: "AI UGC Video & Lifestyle Photo Ad Packs",
    context: "UAE beauty, wellness & lifestyle brands",
    summary:
      "Turn existing product imagery into fresh Reels, TikTok hooks, and seasonal promotion creatives aligned with UAE buying tastes without waiting weeks on physical studio logistics.",
    href: "/services/ai-ugc-video-photo-ads",
    linkLabel: "Explore AI UGC Ad Creatives",
  },
];

const uaeFaqs = [
  {
    question: "Can WhatsApp chatbots and AI voice agents handle both English and Arabic for Dubai customers?",
    answer:
      "Yes. Customers across Dubai and Abu Dhabi switch naturally between English and Arabic. We configure workflows that detect and respond accurately in the caller's or writer's preferred language while keeping your internal CRM records organized in clean English.",
  },
  {
    question: "How do time zones and meetings work when partnering with ZNX Labs from the UAE?",
    answer:
      "UAE Gulf Standard Time is only 90 minutes behind India, giving us virtually the entire workday together for live discovery audits, screen-share reviews, and direct team training without scheduling friction.",
  },
  {
    question: "Can you integrate with Zoho CRM, HubSpot, Bitrix24, and UAE VAT accounting tools?",
    answer:
      "Yes. We connect directly with popular CRMs used in Dubai property and service offices as well as Zoho Books, QuickBooks, Xero, Odoo, and custom ERP setups.",
  },
  {
    question: "Can we automate cash-on-delivery confirmation on WhatsApp?",
    answer:
      "Yes. Before handing an order to your courier partner, a quick automated WhatsApp confirmation message verifies the customer's address and order intent, flagging unconfirmed orders for team review.",
  },
];

export default function UaeLocationPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI Automation Agency in UAE & Dubai",
    url: PAGE_URL,
    description:
      "Bilingual WhatsApp automation, AI voice callbacks, freight and invoice extraction, CRM workflow integration, and AI UGC ad creatives for UAE and Dubai businesses.",
    areaServed: ["United Arab Emirates", "Dubai", "Abu Dhabi", "Sharjah"],
    provider: {
      "@type": "Organization",
      name: "ZNX Labs",
      url: SITE_URL,
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
    },
  };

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
        name: "AI Automation Agency in UAE & Dubai",
        item: PAGE_URL,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="relative flex flex-col min-h-screen bg-[#090708] text-[#F6F0EB]">
        <Navbar />

        <main className="flex-1 pb-24 lg:pb-32">
          {/* Hero */}
          <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 border-b border-[rgba(246,240,235,0.08)] overflow-hidden">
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
                <span className="text-[#F6F0EB]">UAE &amp; Dubai</span>
              </nav>

              <div className="max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#110D0F] border border-[#492332]/40 text-xs font-mono text-[#d6acc1] mb-6">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Dubai • Abu Dhabi • Sharjah • UAE Free Zones</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
                  AI Automation Agency in{" "}
                  <span className="font-serif-accent italic font-normal text-[#d6acc1]">
                    UAE &amp; Dubai
                  </span>{" "}
                  for Fast Customer Response.
                </h1>

                <p className="text-lg sm:text-xl text-[#B8ADB2] leading-relaxed max-w-3xl mb-10">
                  Customers across Dubai and Abu Dhabi expect answers in minutes, not the next afternoon. We help UAE real estate desks, clinics, trading firms, and consumer brands automate WhatsApp replies, voice follow-ups, shipping paperwork, and AI UGC ad production reliably.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <MagneticButton href="/contact" variant="primary" className="gap-2">
                    Book a Free Automation Audit
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                  <TrackedWhatsAppLink
                    placement="uae_hero"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-[#F6F0EB] bg-[#110D0F] border border-[rgba(246,240,235,0.16)] hover:border-[#71334B] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#d6acc1]" />
                    <span>Chat on WhatsApp</span>
                  </TrackedWhatsAppLink>
                </div>
              </div>
            </div>
          </section>

          {/* UAE Sectors */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d6acc1] block mb-3">
                UAE &amp; Dubai Industries
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
                Built for Fast-Moving Dubai &amp; UAE Teams
              </h2>
              <p className="text-[#B8ADB2]">
                From bilingual property brokerages and JAFZA logistics desks to multi-specialty clinics, we automate high-touch customer journeys without risking brand trust.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {uaeSectors.map((item) => {
                const Icon = item.icon;
                return (
                  <SpotlightCard key={item.sector} className="p-8 h-full">
                    <div className="w-10 h-10 rounded-xl bg-[#492332]/30 border border-[#71334B]/40 flex items-center justify-center text-[#d6acc1] mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">
                      {item.sector}
                    </h3>
                    <p className="text-sm text-[#B8ADB2] leading-relaxed mb-4">
                      <strong className="text-[#F6F0EB]">Daily Challenge:</strong>{" "}
                      {item.problem}
                    </p>
                    <p className="text-sm text-[#B8ADB2] leading-relaxed">
                      <strong className="text-[#d6acc1]">What We Automate:</strong>{" "}
                      {item.solution}
                    </p>
                  </SpotlightCard>
                );
              })}
            </div>
          </section>

          {/* Local Examples */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
            <div className="max-w-3xl mb-12">
              <h2 className="text-3xl font-bold text-white tracking-tight mb-4">
                Practical UAE Automation Workflows
              </h2>
              <p className="text-[#B8ADB2]">
                Real-world workflows built to support multilingual buyers, rapid property viewings, and cross-border documentation.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {uaeExamples.map((example) => (
                <div
                  key={example.title}
                  className="flex flex-col justify-between p-8 rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.1)]"
                >
                  <div>
                    <span className="text-[11px] font-mono text-[#d6acc1] uppercase tracking-wider block mb-2">
                      {example.context}
                    </span>
                    <h3 className="text-lg font-bold text-white mb-3">
                      {example.title}
                    </h3>
                    <p className="text-sm text-[#B8ADB2] leading-relaxed mb-6">
                      {example.summary}
                    </p>
                  </div>
                  <Link
                    href={example.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#d6acc1] hover:underline"
                  >
                    <span>{example.linkLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* How We Meet Clients in UAE */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
            <div className="rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.12)] p-8 sm:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 space-y-4">
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d6acc1]">
                    GCC Collaboration
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    How We Work With UAE &amp; Dubai Businesses
                  </h2>
                  <p className="text-sm sm:text-base text-[#B8ADB2] leading-relaxed">
                    Our working day overlaps directly with Dubai and Abu Dhabi business hours, making live screen-share builds, test calls, and rapid adjustments seamless.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3 text-xs">
                    <TrackedPhoneLink
                      placement="uae_meeting"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#191316] border border-[rgba(246,240,235,0.15)] text-[#F6F0EB] font-mono hover:border-[#71334B] transition-colors"
                    />
                    <Link
                      href="/ai-automation-agency-oman"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#191316] border border-[rgba(246,240,235,0.15)] text-[#d6acc1] hover:border-[#71334B] transition-colors"
                    >
                      <span>Also see our Oman page</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#d6acc1] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        1. Same-Day Timezone Alignment (UTC+4)
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8ADB2] mt-1">
                        Quick WhatsApp updates and live video sessions aligned neatly with your UAE managers during normal office hours.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#d6acc1] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        2. WhatsApp Business API &amp; Regional Compliance
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8ADB2] mt-1">
                        We structure official WhatsApp template approvals, opt-ins, and polite escalation paths directly inside your company Meta Business account.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#d6acc1] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        3. Clear Ownership Without Retainer Traps
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8ADB2] mt-1">
                        Your CRM, ad creatives, and workflow accounts remain completely in your company name with clear handover training.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* UAE FAQs */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <div className="max-w-3xl mb-10">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#d6acc1] uppercase tracking-wider mb-3">
                <HelpCircle className="w-4 h-4" />
                <span>UAE &amp; Dubai FAQs</span>
              </div>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Common Questions From UAE Teams
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {uaeFaqs.map((faq) => (
                <div
                  key={faq.question}
                  className="p-7 rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.1)] space-y-3"
                >
                  <h3 className="text-base font-bold text-white">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-[#B8ADB2] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-[rgba(246,240,235,0.08)] flex flex-wrap items-center gap-3 text-xs">
              <span className="text-[#7D7478] font-mono uppercase tracking-wider">
                Other Markets:
              </span>
              <Link
                href="/ai-automation-agency-oman"
                className="px-3.5 py-1.5 rounded-full bg-[#110D0F] border border-[rgba(246,240,235,0.12)] text-[#F6F0EB] hover:border-[#71334B] transition-colors"
              >
                Oman
              </Link>
              <Link
                href="/ai-automation-agency-uk"
                className="px-3.5 py-1.5 rounded-full bg-[#110D0F] border border-[rgba(246,240,235,0.12)] text-[#F6F0EB] hover:border-[#71334B] transition-colors"
              >
                United Kingdom
              </Link>
              <Link
                href="/ai-automation-agency-usa"
                className="px-3.5 py-1.5 rounded-full bg-[#110D0F] border border-[rgba(246,240,235,0.12)] text-[#F6F0EB] hover:border-[#71334B] transition-colors"
              >
                United States
              </Link>
              <Link
                href="/services"
                className="px-3.5 py-1.5 rounded-full bg-[#110D0F] border border-[rgba(246,240,235,0.12)] text-[#F6F0EB] hover:border-[#71334B] transition-colors"
              >
                All Services
              </Link>
            </div>
          </section>
        </main>

        <FinalCTA />
        <Footer />
      </div>
    </>
  );
}
