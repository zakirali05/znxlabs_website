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
  Car,
  CheckCircle2,
  ChevronRight,
  Compass,
  HardHat,
  HelpCircle,
  MapPin,
  MessageCircle,
  Stethoscope,
} from "lucide-react";

const PAGE_URL = `${SITE_URL}/ai-automation-agency-oman`;

export const metadata: Metadata = {
  title: "AI Automation Agency in Oman | ZNX Labs",
  description:
    "Partner with an AI automation agency in Oman helping businesses in Muscat, Sohar, and Salalah automate bilingual WhatsApp support, spare-parts inquiries, invoice entry, and clinic bookings.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "AI Automation Agency in Oman | ZNX Labs",
    description:
      "Practical WhatsApp bots, voice callback agents, and ERP/Tally document workflows for trading houses, contractors, clinics, and distributors across Oman.",
    url: PAGE_URL,
    siteName: "ZNX Labs",
    type: "website",
    locale: "en_OM",
    images: [
      {
        url: SITE_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "AI Automation Agency in Oman: ZNX Labs",
      },
    ],
  },
};

const omanSectors = [
  {
    icon: HardHat,
    sector: "Construction, Contracting & Industrial Supplies (Muscat, Sohar Port, Duqm)",
    problem:
      "Site supervisors send daily material requests, delivery notes, and vendor invoices via fragmented WhatsApp messages that head-office accounts struggle to reconcile.",
    solution:
      "Automated WhatsApp intake and invoice extraction workflows that turn site photos and supplier PDFs into clean records ready for ERP, Tally, or Zoho review.",
  },
  {
    icon: Car,
    sector: "Automotive, Equipment & Spare Parts Dealers (Ghala, Wadi Kabir, Mabela)",
    problem:
      "Workshop buyers and retail customers wait too long for part availability checks, service bay bookings, and periodic maintenance reminders.",
    solution:
      "WhatsApp part-enquiry assistants synced with inventory sheets plus automated voice and message reminders that keep service bays booked consistently.",
  },
  {
    icon: Stethoscope,
    sector: "Private Clinics, Optical Centres & Training Institutes (Al Khuwair, Qurum, Seeb)",
    problem:
      "Reception staff handle repetitive timing questions, doctor availability calls, and document verification requests in both Arabic and English.",
    solution:
      "Bilingual WhatsApp scheduling assistants paired with automated confirmation callbacks that lower missed appointments and free reception desks.",
  },
  {
    icon: Compass,
    sector: "Hospitality, Travel & Fleet Operators (Muscat, Nizwa & Salalah Khareef)",
    problem:
      "Seasonal peaks create overwhelming bursts of WhatsApp package requests, car rental quotes, and booking changes late at night.",
    solution:
      "Always-on WhatsApp inquiry responders that collect dates, guest counts, and vehicle preferences automatically before handing confirmed leads to booking agents.",
  },
];

const omanExamples = [
  {
    title: "Site Material Request & Vendor Bill Sync",
    context: "Contracting & Sohar trading distributors",
    summary:
      "When project sites forward vendor delivery notes or GST/VAT bills via WhatsApp or email, our extraction workflow reads line items automatically and prepares structured entries for your finance desk to approve.",
    href: "/services/document-data-entry-automation",
    linkLabel: "See Document Entry Automation",
  },
  {
    title: "Service Bay Booking & Spare Part Lookup Bot",
    context: "Muscat auto workshops & equipment dealers",
    summary:
      "Buyers type a part number or model on WhatsApp to check stock status instantly, schedule a service slot, and receive polite pickup notifications when work finishes.",
    href: "/services/ai-chatbots-whatsapp-automation",
    linkLabel: "See WhatsApp Chatbots",
  },
  {
    title: "After-Hours Enquiry Voice Callback",
    context: "Showrooms, clinics & tour operators",
    summary:
      "Missed calls outside split-shift office hours receive an immediate polite WhatsApp reply or morning AI callback to capture requirements and book an advisor call.",
    href: "/services/ai-voice-agents",
    linkLabel: "See AI Voice Agents",
  },
];

const omanFaqs = [
  {
    question: "Can WhatsApp and voice automations handle Arabic alongside English in Oman?",
    answer:
      "Yes. Customers across Muscat, Sohar, and Salalah frequently switch between Arabic and English. We set up flows that reply smoothly in either language while storing structured summaries neatly for your managers.",
  },
  {
    question: "Do you work seamlessly with Oman's Sunday to Thursday business week?",
    answer:
      "Yes. Our scheduling, support hours, and automated customer follow-up calendars are configured strictly around Oman's Sunday to Thursday workweek and local public holidays.",
  },
  {
    question: "We use Tally, Odoo, or Zoho Books in Muscat. Do we need to change software?",
    answer:
      "Not at all. We connect WhatsApp Business, web enquiries, and AI bill readers directly to the Tally, Odoo, Zoho, QuickBooks, or Excel workflows your finance and sales staff already trust.",
  },
  {
    question: "How do we get started if we operate multiple branches between Muscat and Sohar?",
    answer:
      "We start with one focused 15-minute Free Automation Audit call with your operations lead, choose a high-impact workflow for your busiest branch first, test safely with real sample data, and then roll it out across branches.",
  },
];

export default function OmanLocationPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI Automation Agency in Oman",
    url: PAGE_URL,
    description:
      "Bilingual WhatsApp automation, voice callback agents, Tally and ERP bill automation, and workflow integrations for businesses across Muscat, Sohar, and Salalah.",
    areaServed: ["Oman", "Muscat", "Sohar", "Salalah", "Duqm"],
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
        name: "AI Automation Agency in Oman",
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
                <span className="text-[#F6F0EB]">Oman</span>
              </nav>

              <div className="max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#110D0F] border border-[#492332]/40 text-xs font-mono text-[#d6acc1] mb-6">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Muscat • Sohar • Salalah • Duqm</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
                  AI Automation Agency in{" "}
                  <span className="font-serif-accent italic font-normal text-[#d6acc1]">
                    Oman
                  </span>{" "}
                  for Reliable Daily Operations.
                </h1>

                <p className="text-lg sm:text-xl text-[#B8ADB2] leading-relaxed max-w-3xl mb-10">
                  Across Muscat showrooms, Sohar industrial suppliers, clinics, and contracting offices, teams lose valuable hours re-typing WhatsApp orders, following up quotes, and reconciling supplier bills. We automate those daily bottlenecks cleanly around your schedule.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <MagneticButton href="/contact" variant="primary" className="gap-2">
                    Book a Free Automation Audit
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                  <TrackedWhatsAppLink
                    placement="oman_hero"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-[#F6F0EB] bg-[#110D0F] border border-[rgba(246,240,235,0.16)] hover:border-[#71334B] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#d6acc1]" />
                    <span>Chat on WhatsApp</span>
                  </TrackedWhatsAppLink>
                </div>
              </div>
            </div>
          </section>

          {/* Oman Industries */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d6acc1] block mb-3">
                Industries Across Oman
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
                Tailored to Omani Trading, Industrial, and Service Teams
              </h2>
              <p className="text-[#B8ADB2]">
                Designed around Sunday to Thursday workweeks, split-shift customer communication, and bilingual Arabic and English WhatsApp support.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {omanSectors.map((item) => {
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
                      <strong className="text-[#F6F0EB]">Common Delay:</strong>{" "}
                      {item.problem}
                    </p>
                    <p className="text-sm text-[#B8ADB2] leading-relaxed">
                      <strong className="text-[#d6acc1]">Our Automation:</strong>{" "}
                      {item.solution}
                    </p>
                  </SpotlightCard>
                );
              })}
            </div>
          </section>

          {/* Oman Examples */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
            <div className="max-w-3xl mb-12">
              <h2 className="text-3xl font-bold text-white tracking-tight mb-4">
                Practical Workflows for Businesses in Oman
              </h2>
              <p className="text-[#B8ADB2]">
                Clear automation systems that remove manual follow-ups and invoice typing without forcing staff onto complex new portals.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {omanExamples.map((example) => (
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

          {/* Collaboration Model */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
            <div className="rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.12)] p-8 sm:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 space-y-4">
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d6acc1]">
                    Working Together
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    Direct Delivery for Muscat &amp; Sohar Offices
                  </h2>
                  <p className="text-sm sm:text-base text-[#B8ADB2] leading-relaxed">
                    With Oman just 90 minutes behind our core engineering hours, you work with our senior specialists live over screen-share and WhatsApp at every milestone.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3 text-xs">
                    <TrackedPhoneLink
                      placement="oman_meeting"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#191316] border border-[rgba(246,240,235,0.15)] text-[#F6F0EB] font-mono hover:border-[#71334B] transition-colors"
                    />
                    <Link
                      href="/ai-automation-agency-uae"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#191316] border border-[rgba(246,240,235,0.15)] text-[#d6acc1] hover:border-[#71334B] transition-colors"
                    >
                      <span>See UAE &amp; Dubai Coverage</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#d6acc1] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        1. Audit Around Real Sample Bills &amp; Chats
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8ADB2] mt-1">
                        We review actual Arabic/English WhatsApp enquiries or VAT invoices in a quick 15-minute call before recommending any build.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#d6acc1] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        2. Built Around Tally, Odoo, Zoho &amp; Excel
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8ADB2] mt-1">
                        Keep your existing accounting and stock systems running safely while automation fills the repetitive gaps between them.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#d6acc1] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        3. Full Team Walkthrough &amp; Documentation
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8ADB2] mt-1">
                        We walk through every exception alert and approval switch with your branch managers before switching live.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Oman FAQs */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <div className="max-w-3xl mb-10">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#d6acc1] uppercase tracking-wider mb-3">
                <HelpCircle className="w-4 h-4" />
                <span>Oman FAQs</span>
              </div>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Common Questions From Oman Businesses
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {omanFaqs.map((faq) => (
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
                href="/ai-automation-agency-uae"
                className="px-3.5 py-1.5 rounded-full bg-[#110D0F] border border-[rgba(246,240,235,0.12)] text-[#F6F0EB] hover:border-[#71334B] transition-colors"
              >
                UAE &amp; Dubai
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
