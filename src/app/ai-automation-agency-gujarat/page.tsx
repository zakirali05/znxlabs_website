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
  Factory,
  FileSpreadsheet,
  HelpCircle,
  MapPin,
  MessageCircle,
  Truck,
  Workflow,
} from "lucide-react";

const PAGE_URL = `${SITE_URL}/ai-automation-agency-gujarat`;

export const metadata: Metadata = {
  title: "AI Automation Agency in Gujarat | ZNX Labs",
  description:
    "Partner with an AI automation agency in Gujarat helping manufacturing plants, exporters, wholesalers, and B2B offices automate WhatsApp enquiries, dealer follow-ups, and Tally invoice entry.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "AI Automation Agency in Gujarat | ZNX Labs",
    description:
      "Practical WhatsApp bots, voice follow-ups, and Tally/ERP workflow automation for businesses across Surat, Vadodara, Rajkot, Morbi, Vapi, and Ahmedabad.",
    url: PAGE_URL,
    siteName: "ZNX Labs",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: SITE_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "AI Automation Agency in Gujarat: ZNX Labs",
      },
    ],
  },
};

const regionalClusters = [
  {
    icon: Factory,
    region: "Surat & South Gujarat (Textiles, Diamonds, Packaging)",
    problem:
      "Hundreds of daily WhatsApp buyer enquiries for catalogues, shade cards, and dispatch tracking overwhelm sales desks.",
    solution:
      "Automated WhatsApp enquiry handling in Gujarati, Hindi, and English that answers standard requests, logs buyer details, and sends payment or LR updates cleanly.",
  },
  {
    icon: Workflow,
    region: "Rajkot & Jamnagar (Engineering, Castings, Brass Parts)",
    problem:
      "RFQs arrive as PDFs and WhatsApp images, leaving estimators spending hours copying dimensions and specs into spreadsheets before quoting.",
    solution:
      "Document and RFQ extraction pipelines that sort incoming specs into structured quote sheets and trigger scheduled sales follow-ups automatically.",
  },
  {
    icon: FileSpreadsheet,
    region: "Vadodara, Ankleshwar & Vapi (Chemicals, Pharma, Logistics)",
    problem:
      "Plant accounts and dispatch teams manually key in supplier bills, test certificates, and transport receipts across multiple branch locations.",
    solution:
      "Automated bill parsing into Tally, Zoho, or custom ERPs with manager review rules, cutting manual entry errors between plant and head office.",
  },
  {
    icon: Truck,
    region: "Morbi & Kutch (Ceramics, Sanitaryware, Export Hubs)",
    problem:
      "Pan-India dealers and overseas buyers constantly chase container schedules, stock lists, and sample approvals across time zones.",
    solution:
      "24/7 WhatsApp dealer support connected to live stock sheets plus automated export milestone messages without adding support staff.",
  },
];

const localExamples = [
  {
    title: "Dealer & Export Buyer WhatsApp Desk",
    context: "Built for multi-branch B2B manufacturers and wholesalers",
    summary:
      "Incoming WhatsApp messages from distributors are sorted automatically: price-list requests receive approved PDF catalogues, order status queries fetch ERP dispatch details, and bulk RFQs route straight to the right territory sales manager.",
    href: "/services/ai-chatbots-whatsapp-automation",
    linkLabel: "See WhatsApp Automation",
  },
  {
    title: "Factory Purchase Bill & E-Way Document Sync",
    context: "Built for accounts teams handling high invoice volume",
    summary:
      "Instead of typing supplier GST invoices, lorry receipts, and delivery challans manually every evening, documents shared on email or WhatsApp are read automatically and queued cleanly for one-click approval into Tally or Zoho.",
    href: "/services/document-data-entry-automation",
    linkLabel: "See Document Automation",
  },
  {
    title: "Scheduled Dealer Payment & Quote Follow-Up",
    context: "Built for B2B sales and collections teams across Gujarat",
    summary:
      "Pending quotations and open invoices receive polite, timed reminders over WhatsApp and AI voice calls, pausing the moment a reply arrives or a payment entry is marked settled.",
    href: "/services/sales-lead-follow-up-automation",
    linkLabel: "See Lead Follow-Up Automation",
  },
];

const gujaratFaqs = [
  {
    question: "Can you automate workflows across a factory in one city and a head office in another?",
    answer:
      "Yes. Many Gujarat businesses run plants in Ankleshwar, Morbi, or Rajkot with sales and accounts offices in Surat, Vadodara, or Ahmedabad. We build shared cloud workflows that connect plant-level WhatsApp groups, Google Sheets, and central Tally or ERP records in real time.",
  },
  {
    question: "Do your WhatsApp and voice bots support Gujarati alongside Hindi and English?",
    answer:
      "Yes. Customers and dealers in Gujarat often write or speak in a mix of Gujarati, Hindi, and English. We design conversational bots that reply clearly in the language your buyer uses while keeping internal logs clean in English.",
  },
  {
    question: "Do you visit factories or regional offices outside Ahmedabad?",
    answer:
      "We start with a quick 15-minute video or phone Free Automation Audit to confirm scope. When an operational rollout needs on-the-ground observation of dispatch desks, billing counters, or storekeepers, we schedule planned on-site visits across Surat, Vadodara, Rajkot, Morbi, Vapi, and nearby GIDC belts.",
  },
  {
    question: "Do we need to replace Tally, Marg, Zoho, or our existing ERP?",
    answer:
      "No. Most Gujarat businesses already rely heavily on Tally, Zoho, custom ERPs, or Excel. We connect WhatsApp, email, and AI document readers around your current software instead of forcing a costly migration.",
  },
];

export default function GujaratLocationPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI Automation Agency in Gujarat",
    url: PAGE_URL,
    description:
      "AI chatbots, WhatsApp dealer automation, voice agents, document entry pipelines, and workflow integrations for businesses across Gujarat.",
    areaServed: [
      "Gujarat",
      "Surat",
      "Vadodara",
      "Rajkot",
      "Morbi",
      "Ankleshwar",
      "Vapi",
      "Ahmedabad",
    ],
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
        name: "AI Automation Agency in Gujarat",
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
                <span className="text-[#F6F0EB]">Gujarat</span>
              </nav>

              <div className="max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#110D0F] border border-[#492332]/40 text-xs font-mono text-[#d6acc1] mb-6">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Surat • Vadodara • Rajkot • Morbi • Vapi • Ahmedabad</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
                  AI Automation Agency in{" "}
                  <span className="font-serif-accent italic font-normal text-[#d6acc1]">
                    Gujarat
                  </span>{" "}
                  Built for High-Volume Operations.
                </h1>

                <p className="text-lg sm:text-xl text-[#B8ADB2] leading-relaxed max-w-3xl mb-10">
                  Across Gujarat&apos;s manufacturing estates, trading hubs, and B2B distributors, skilled teams lose hours every day to manual WhatsApp dealer enquiries, delayed quote follow-ups, and evening Tally bill entry. We automate that daily load reliably.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <MagneticButton href="/contact" variant="primary" className="gap-2">
                    Book a Free Automation Audit
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                  <TrackedWhatsAppLink
                    placement="gujarat_hero"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-[#F6F0EB] bg-[#110D0F] border border-[rgba(246,240,235,0.16)] hover:border-[#71334B] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#d6acc1]" />
                    <span>Chat on WhatsApp</span>
                  </TrackedWhatsAppLink>
                </div>
              </div>
            </div>
          </section>

          {/* Local Industrial Corridors */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d6acc1] block mb-3">
                Industries Across Gujarat
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
                Built for Gujarat&apos;s Trading, Industrial, and Export Belts
              </h2>
              <p className="text-[#B8ADB2]">
                Businesses across different cities face distinct daily bottlenecks. We tailor automation around how each regional corridor buys, quotes, and dispatches.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {regionalClusters.map((item) => {
                const Icon = item.icon;
                return (
                  <SpotlightCard key={item.region} className="p-8 h-full">
                    <div className="w-10 h-10 rounded-xl bg-[#492332]/30 border border-[#71334B]/40 flex items-center justify-center text-[#d6acc1] mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">
                      {item.region}
                    </h3>
                    <p className="text-sm text-[#B8ADB2] leading-relaxed mb-4">
                      <strong className="text-[#F6F0EB]">Daily Bottleneck:</strong>{" "}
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
                Practical Gujarat Workflow Examples
              </h2>
              <p className="text-[#B8ADB2]">
                Real operational setups we design for multi-city plants, wholesale desks, and B2B exporters.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {localExamples.map((example) => (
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

          {/* How We Meet Clients in Gujarat */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
            <div className="rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.12)] p-8 sm:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 space-y-4">
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d6acc1]">
                    Collaboration Model
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    How We Work With Teams Across Gujarat
                  </h2>
                  <p className="text-sm sm:text-base text-[#B8ADB2] leading-relaxed">
                    Whether your plant sits in an industrial estate or your sales desk works from a city hub, you get direct access to our implementation team with no middlemen or outsourced support tickets.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3 text-xs">
                    <TrackedPhoneLink
                      placement="gujarat_meeting"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#191316] border border-[rgba(246,240,235,0.15)] text-[#F6F0EB] font-mono hover:border-[#71334B] transition-colors"
                    />
                    <Link
                      href="/ai-automation-agency-ahmedabad"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#191316] border border-[rgba(246,240,235,0.15)] text-[#d6acc1] hover:border-[#71334B] transition-colors"
                    >
                      <Building2 className="w-3.5 h-3.5" />
                      <span>Also see our Ahmedabad page</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#d6acc1] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        1. Fast Video or Phone Audit First
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8ADB2] mt-1">
                        Walk us through your daily WhatsApp groups, Excel trackers, or Tally billing desk in 15 minutes from anywhere in Gujarat.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#d6acc1] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        2. Scheduled On-Site Plant or Office Visits
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8ADB2] mt-1">
                        For multi-step factory dispatch, weighbridge/gate slips, or multi-desk rollouts, we visit your premises across Surat, Vadodara, Rajkot, Morbi, or Vapi by appointment.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#d6acc1] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        3. Bilingual Training for Plant &amp; Office Staff
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8ADB2] mt-1">
                        We train storekeepers, coordinators, and accounts executives clearly so workflows stick permanently.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Gujarat FAQs */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <div className="max-w-3xl mb-10">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#d6acc1] uppercase tracking-wider mb-3">
                <HelpCircle className="w-4 h-4" />
                <span>Gujarat FAQs</span>
              </div>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Common Questions From Gujarat Businesses
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {gujaratFaqs.map((faq) => (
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

            {/* Cross-links bar */}
            <div className="mt-10 pt-8 border-t border-[rgba(246,240,235,0.08)] flex flex-wrap items-center gap-3 text-xs">
              <span className="text-[#7D7478] font-mono uppercase tracking-wider">
                Explore Further:
              </span>
              <Link
                href="/"
                className="px-3.5 py-1.5 rounded-full bg-[#110D0F] border border-[rgba(246,240,235,0.12)] text-[#F6F0EB] hover:border-[#71334B] transition-colors"
              >
                AI Automation Agency in India
              </Link>
              <Link
                href="/ai-automation-agency-ahmedabad"
                className="px-3.5 py-1.5 rounded-full bg-[#110D0F] border border-[rgba(246,240,235,0.12)] text-[#F6F0EB] hover:border-[#71334B] transition-colors"
              >
                Ahmedabad
              </Link>
              <Link
                href="/ai-automation-agency-uae"
                className="px-3.5 py-1.5 rounded-full bg-[#110D0F] border border-[rgba(246,240,235,0.12)] text-[#F6F0EB] hover:border-[#71334B] transition-colors"
              >
                UAE &amp; Dubai
              </Link>
              <Link
                href="/ai-automation-agency-oman"
                className="px-3.5 py-1.5 rounded-full bg-[#110D0F] border border-[rgba(246,240,235,0.12)] text-[#F6F0EB] hover:border-[#71334B] transition-colors"
              >
                Oman
              </Link>
              <Link
                href="/ai-automation-agency-usa"
                className="px-3.5 py-1.5 rounded-full bg-[#110D0F] border border-[rgba(246,240,235,0.12)] text-[#F6F0EB] hover:border-[#71334B] transition-colors"
              >
                USA
              </Link>
              <Link
                href="/ai-automation-agency-uk"
                className="px-3.5 py-1.5 rounded-full bg-[#110D0F] border border-[rgba(246,240,235,0.12)] text-[#F6F0EB] hover:border-[#71334B] transition-colors"
              >
                UK
              </Link>
              <Link
                href="/services"
                className="px-3.5 py-1.5 rounded-full bg-[#110D0F] border border-[rgba(246,240,235,0.12)] text-[#F6F0EB] hover:border-[#71334B] transition-colors"
              >
                All 8 Services
              </Link>
              <Link
                href="/#industries"
                className="px-3.5 py-1.5 rounded-full bg-[#110D0F] border border-[rgba(246,240,235,0.12)] text-[#F6F0EB] hover:border-[#71334B] transition-colors"
              >
                Industries We Serve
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
