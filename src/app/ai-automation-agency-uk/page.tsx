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
  FileText,
  HelpCircle,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Stethoscope,
} from "lucide-react";

const PAGE_URL = `${SITE_URL}/ai-automation-agency-uk`;

export const metadata: Metadata = {
  title: "AI Automation Agency in UK | ZNX Labs",
  description:
    "Work with an AI automation agency serving UK businesses across London, Manchester, and Birmingham with Xero invoice entry, property and clinic booking bots, voice reception, and AI UGC ad creatives.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "AI Automation Agency in UK | ZNX Labs",
    description:
      "Practical WhatsApp and voice reception assistants, GDPR-conscious document pipelines for Xero and Sage, and AI UGC creative packs for UK businesses.",
    url: PAGE_URL,
    siteName: "ZNX Labs",
    type: "website",
    locale: "en_GB",
    images: [
      {
        url: SITE_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "AI Automation Agency in UK: ZNX Labs",
      },
    ],
  },
};

const ukSectors = [
  {
    icon: Building2,
    sector: "Estate Agents, Lettings & Property Managers (London, Manchester, Leeds)",
    problem:
      "Negotiators spend hours fielding Rightmove and Zoopla enquiries, manually chasing tenant referencing documents, and logging basic maintenance tickets.",
    solution:
      "Automated viewing pre-qualification on web chat and WhatsApp, tenant document reminders, and structured maintenance routing straight into property trackers.",
  },
  {
    icon: FileText,
    sector: "Accountants, Solicitors & Recruitment Consultancies (UK SMEs)",
    problem:
      "Fee-earners and admin assistants get bogged down extracting VAT invoices, bank receipts, and compliance paperwork into Xero, Sage, or recruitment CRMs.",
    solution:
      "Automated PDF document extraction paired with polite client follow-ups and internal knowledge assistants so teams locate policy checklists cleanly.",
  },
  {
    icon: Stethoscope,
    sector: "Private Dental, Aesthetics & Physiotherapy Clinics",
    problem:
      "Missed patient calls during busy clinic sessions lead to lost bookings, while late cancellations waste costly clinician calendar hours.",
    solution:
      "UK-voiced AI reception callbacks and automated appointment confirmation messages that cut DNAs (Did Not Attends) and keep reception calm.",
  },
  {
    icon: ShoppingBag,
    sector: "UK Consumer & E-Commerce Brands",
    problem:
      "Meta and Google Shopping ad performance dips rapidly without constant fresh video creatives tailored for British shoppers.",
    solution:
      "Fast-turnaround AI made UGC video and photo ad creatives designed around authentic British English phrasing and brand guidelines.",
  },
];

const ukExamples = [
  {
    title: "Rightmove & Lettings Viewing Qualifier",
    context: "UK residential lettings & sales offices",
    summary:
      "Incoming portal leads receive a clear, polite message confirming move-in date, applicant details, and viewing slots before automatically syncing warm enquiries to your negotiator team.",
    href: "/services/sales-lead-follow-up-automation",
    linkLabel: "Explore Lead Follow-Up",
  },
  {
    title: "VAT Receipt & Supplier Bill Entry for Xero / Sage",
    context: "Accountancy practices & multi-site UK operators",
    summary:
      "Bills emailed by suppliers or clients are read automatically for VAT numbers, line items, and due dates, then prepared cleanly for human sign-off inside Xero or Sage.",
    href: "/services/document-data-entry-automation",
    linkLabel: "Explore Document Entry",
  },
  {
    title: "UK E-Commerce AI UGC Ad Creative Packs",
    context: "British retail, beauty & homeware brands",
    summary:
      "Transform static product packs into crisp Reels, Shorts, and lifestyle photos with British English spelling and natural conversational pacing ready to test in paid media.",
    href: "/services/ai-ugc-video-photo-ads",
    linkLabel: "Explore AI UGC Ads",
  },
];

const ukFaqs = [
  {
    question: "How do UK GDPR data rules factor into your AI automations?",
    answer:
      "We follow strict data minimization principles: keeping API connections inside business tiers that disable third-party model training on your company records, limiting fields to what the workflow needs, and keeping human approval checkpoints for sensitive actions.",
  },
  {
    question: "Do your chatbots and voice agents use natural British English spelling and tone?",
    answer:
      "Yes. Prompts, templates, emails, and voice output are tailored carefully for British English phrasing, UK currency formatting, and polite conversational standards suited to UK customers.",
  },
  {
    question: "Can we integrate seamlessly with Xero, Sage, GoCardless, and UK CRMs?",
    answer:
      "Yes. We build dependable connections around Xero, Sage, HubSpot, Pipedrive, Google Workspace, Microsoft 365, and bespoke UK portals.",
  },
  {
    question: "How do meetings work between the UK and India?",
    answer:
      "India stays ahead of UK GMT/BST by roughly 4.5 to 5.5 hours, which gives us generous morning-to-afternoon UK overlap every single weekday for project audits, screen-shares, and team handover training.",
  },
];

export default function UkLocationPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI Automation Agency in UK",
    url: PAGE_URL,
    description:
      "UK GDPR-conscious workflow automation, Xero and Sage invoice parsing, property and clinic booking assistants, voice callbacks, and AI UGC ad creatives for UK businesses.",
    areaServed: ["United Kingdom", "London", "Manchester", "Birmingham"],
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
        name: "AI Automation Agency in UK",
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
                <span className="text-[#F6F0EB]">United Kingdom</span>
              </nav>

              <div className="max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#110D0F] border border-[#492332]/40 text-xs font-mono text-[#d6acc1] mb-6">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>London • Manchester • Birmingham • UK SMEs</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
                  AI Automation Agency in the{" "}
                  <span className="font-serif-accent italic font-normal text-[#d6acc1]">
                    UK
                  </span>{" "}
                  for Practical Admin Relief.
                </h1>

                <p className="text-lg sm:text-xl text-[#B8ADB2] leading-relaxed max-w-3xl mb-10">
                  UK estate agents, private clinics, accounting firms, and e-commerce brands lose hours every week to manual email sorting, invoice entry into Xero, missed phone enquiries, and slow ad production. We automate that repetitive admin cleanly with British English precision.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <MagneticButton href="/contact" variant="primary" className="gap-2">
                    Book a Free Automation Audit
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                  <TrackedWhatsAppLink
                    placement="uk_hero"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-[#F6F0EB] bg-[#110D0F] border border-[rgba(246,240,235,0.16)] hover:border-[#71334B] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#d6acc1]" />
                    <span>Chat on WhatsApp</span>
                  </TrackedWhatsAppLink>
                </div>
              </div>
            </div>
          </section>

          {/* UK Sectors */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d6acc1] block mb-3">
                UK Business Sectors
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
                Tailored to UK Operations and Compliance Expectations
              </h2>
              <p className="text-[#B8ADB2]">
                Designed with GDPR-conscious workflows, polite customer communication, and clean links to Xero, Sage, and UK CRM tools.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ukSectors.map((item) => {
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
                      <strong className="text-[#F6F0EB]">Daily Bottleneck:</strong>{" "}
                      {item.problem}
                    </p>
                    <p className="text-sm text-[#B8ADB2] leading-relaxed">
                      <strong className="text-[#d6acc1]">Our Solution:</strong>{" "}
                      {item.solution}
                    </p>
                  </SpotlightCard>
                );
              })}
            </div>
          </section>

          {/* UK Examples */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
            <div className="max-w-3xl mb-12">
              <h2 className="text-3xl font-bold text-white tracking-tight mb-4">
                Example Workflows for UK Businesses
              </h2>
              <p className="text-[#B8ADB2]">
                Built to handle high-volume lettings enquiries, monthly VAT receipt sorting, and fresh creative output without expanding admin headcount.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {ukExamples.map((example) => (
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

          {/* UK Collaboration Model */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
            <div className="rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.12)] p-8 sm:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 space-y-4">
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d6acc1]">
                    UK Delivery Overlap
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    Seamless Weekday Overlap With Your UK Office
                  </h2>
                  <p className="text-sm sm:text-base text-[#B8ADB2] leading-relaxed">
                    Our working hours align smoothly through UK mornings and early afternoons, making live discovery calls, UAT testing, and team training straightforward.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3 text-xs">
                    <TrackedPhoneLink
                      placement="uk_meeting"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#191316] border border-[rgba(246,240,235,0.15)] text-[#F6F0EB] font-mono hover:border-[#71334B] transition-colors"
                    />
                    <Link
                      href="/ai-automation-agency-usa"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#191316] border border-[rgba(246,240,235,0.15)] text-[#d6acc1] hover:border-[#71334B] transition-colors"
                    >
                      <span>See USA Coverage</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#d6acc1] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        1. Direct UK Daytime Calls
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8ADB2] mt-1">
                        Walk through real spreadsheets and inbox steps with us live between 9:00 AM and 2:00 PM UK time without late-night scheduling.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#d6acc1] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        2. Strict Privacy &amp; Human Checkpoints
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8ADB2] mt-1">
                        Staff stay in full control of invoice postings, client legal/tax correspondence, and sensitive escalations.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#d6acc1] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        3. Plain Documentation &amp; Team Training
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8ADB2] mt-1">
                        Your UK team receives plain reference guides and clean account ownership with no technical confusion.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* UK FAQs */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <div className="max-w-3xl mb-10">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#d6acc1] uppercase tracking-wider mb-3">
                <HelpCircle className="w-4 h-4" />
                <span>UK Business FAQs</span>
              </div>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Common Questions From UK Teams
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ukFaqs.map((faq) => (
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
                href="/ai-automation-agency-usa"
                className="px-3.5 py-1.5 rounded-full bg-[#110D0F] border border-[rgba(246,240,235,0.12)] text-[#F6F0EB] hover:border-[#71334B] transition-colors"
              >
                United States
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
