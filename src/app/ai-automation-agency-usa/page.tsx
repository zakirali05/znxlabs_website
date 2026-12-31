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
  Briefcase,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Stethoscope,
  Wrench,
} from "lucide-react";

const PAGE_URL = `${SITE_URL}/ai-automation-agency-usa`;

export const metadata: Metadata = {
  title: "AI Automation Agency in USA | ZNX Labs",
  description:
    "Partner with an AI automation agency serving US businesses with AI voice receptionists, HubSpot & Salesforce follow-up automation, QuickBooks document entry, and AI UGC ad creatives.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "AI Automation Agency in USA | ZNX Labs",
    description:
      "Practical speed-to-lead voice and SMS workflows, CRM automations, QuickBooks invoice entry, and AI UGC video ads built for US teams.",
    url: PAGE_URL,
    siteName: "ZNX Labs",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: SITE_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "AI Automation Agency in USA: ZNX Labs",
      },
    ],
  },
};

const usSectors = [
  {
    icon: Wrench,
    sector: "Home Services, HVAC, Roofing & Field Contractors",
    problem:
      "Technicians on job sites miss incoming estimate calls, sending emergency homeowners straight to the next Google search listing.",
    solution:
      "24/7 AI voice receptionists paired with instant SMS text-back that qualify ZIP code, issue urgency, and book dispatch slots cleanly.",
  },
  {
    icon: Briefcase,
    sector: "B2B Agencies, Legal, Accounting & Advisory Firms",
    problem:
      "Consultants and intake staff waste billable hours chasing signed client forms, sorting PDF tax records, and updating HubSpot or QuickBooks manually.",
    solution:
      "Automated client document checklists, QuickBooks/Xero invoice extraction, and internal knowledge assistants over firm SOPs and templates.",
  },
  {
    icon: Stethoscope,
    sector: "Dental, Chiropractic & Outpatient Clinics",
    problem:
      "Front-desk coordinators sit on endless scheduling confirmation calls while unfilled hygiene or follow-up slots go unbooked.",
    solution:
      "Voice and SMS recall workflows that handle routine scheduling questions, cut no-shows, and route complex clinical queries strictly to staff.",
  },
  {
    icon: ShoppingBag,
    sector: "US E-Commerce & Consumer Brands",
    problem:
      "Meta and TikTok acquisition costs climb rapidly whenever creative testing slows down behind studio logistics and expensive creator contracts.",
    solution:
      "AI made UGC video hooks and lifestyle product photo batches delivered rapidly alongside automated post-purchase support chat.",
  },
];

const usExamples = [
  {
    title: "Speed-to-Lead Voice & SMS Dispatcher",
    context: "Home services & local US B2B teams",
    summary:
      "Web forms from Google Ads, Thumbtack, or Angi trigger an immediate polite callback or SMS sequence, check ZIP eligibility, and schedule a site estimate directly onto your dispatch board.",
    href: "/services/ai-voice-agents",
    linkLabel: "Explore AI Voice Agents",
  },
  {
    title: "HubSpot, Salesforce & QuickBooks Workflow Sync",
    context: "B2B consultancies & SaaS sales desks",
    summary:
      "Closed-won deals automatically generate onboarding folders, notify Slack channels, queue client welcome reminders, and push clean billing items without manual re-entry.",
    href: "/services/business-workflow-automation",
    linkLabel: "Explore Workflow Automation",
  },
  {
    title: "High-Velocity AI UGC Video & Photo Ad Packs",
    context: "Shopify & consumer brands scaling Meta & YouTube",
    summary:
      "Turn real product packaging into localized US spokesperson demos, comparison hooks, and lifestyle photos ready to test weekly in Meta Ads Manager and Demand Gen campaigns.",
    href: "/services/ai-ugc-video-photo-ads",
    linkLabel: "Explore AI UGC Ad Creatives",
  },
];

const usFaqs = [
  {
    question: "How do meetings and project updates fit US time zones?",
    answer:
      "We run structured morning US Eastern and Central overlap windows for live strategy calls and demos, while asynchronous updates and builds continue smoothly while your US team is offline so progress greets your inbox next morning.",
  },
  {
    question: "Do you integrate with HubSpot, Salesforce, QuickBooks Online, Slack, and Google Workspace?",
    answer:
      "Yes. All workflows integrate cleanly with standard US stacks including HubSpot, Salesforce, GoHighLevel, QuickBooks Online, Xero, Shopify, Slack, and Microsoft 365.",
  },
  {
    question: "Who holds ownership of API accounts, automations, and ad assets?",
    answer:
      "Everything stays registered under your US company accounts. We build inside your workflows, CRM, and cloud spaces so your business retains full control and zero lock-in.",
  },
  {
    question: "Do you follow data minimization standards for medical or legal offices?",
    answer:
      "Yes. For clinics, legal practices, and financial teams, we strictly limit automated workflows to scheduling, document collection, and public SOP answers without passing sensitive client records to consumer AI training tools.",
  },
];

export default function UsaLocationPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI Automation Agency in USA",
    url: PAGE_URL,
    description:
      "AI voice receptionists, HubSpot and Salesforce lead automation, QuickBooks document entry workflows, and AI UGC ad creatives for US businesses.",
    areaServed: ["United States"],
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
        name: "AI Automation Agency in USA",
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
                <span className="text-[#F6F0EB]">United States</span>
              </nav>

              <div className="max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#110D0F] border border-[#492332]/40 text-xs font-mono text-[#d6acc1] mb-6">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>United States • Remote Execution • US Morning Overlap</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
                  AI Automation Agency in{" "}
                  <span className="font-serif-accent italic font-normal text-[#d6acc1]">
                    USA
                  </span>{" "}
                  Focused on Real Business ROI.
                </h1>

                <p className="text-lg sm:text-xl text-[#B8ADB2] leading-relaxed max-w-3xl mb-10">
                  Rising payroll costs make repetitive CRM data entry, slow lead follow-up, and missed after-hours calls expensive for US operators. We implement practical AI voice receptionists, HubSpot and QuickBooks workflows, and AI UGC ad production systems so lean teams output more without sacrificing quality.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <MagneticButton href="/contact" variant="primary" className="gap-2">
                    Book a Free Automation Audit
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                  <TrackedWhatsAppLink
                    placement="usa_hero"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-[#F6F0EB] bg-[#110D0F] border border-[rgba(246,240,235,0.16)] hover:border-[#71334B] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#d6acc1]" />
                    <span>Chat on WhatsApp</span>
                  </TrackedWhatsAppLink>
                </div>
              </div>
            </div>
          </section>

          {/* US Sectors */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d6acc1] block mb-3">
                US Industries Supported
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
                Built for Lean, Growth-Minded US Teams
              </h2>
              <p className="text-[#B8ADB2]">
                Whether you manage service calls across cities or scale an online storefront, automation removes manual lag from your busiest customer touchpoints.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {usSectors.map((item) => {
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
                      <strong className="text-[#F6F0EB]">Where Hours Slip:</strong>{" "}
                      {item.problem}
                    </p>
                    <p className="text-sm text-[#B8ADB2] leading-relaxed">
                      <strong className="text-[#d6acc1]">What We Build:</strong>{" "}
                      {item.solution}
                    </p>
                  </SpotlightCard>
                );
              })}
            </div>
          </section>

          {/* US Examples */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
            <div className="max-w-3xl mb-12">
              <h2 className="text-3xl font-bold text-white tracking-tight mb-4">
                Practical Automation Examples for US Companies
              </h2>
              <p className="text-[#B8ADB2]">
                Reliable software bridges and AI creatives engineered around common North American SaaS tools.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {usExamples.map((example) => (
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

          {/* How We Collaborate with US Clients */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
            <div className="rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.12)] p-8 sm:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 space-y-4">
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d6acc1]">
                    US Partner Model
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    How We Collaborate Across US Time Zones
                  </h2>
                  <p className="text-sm sm:text-base text-[#B8ADB2] leading-relaxed">
                    Instead of waiting weeks on overloaded domestic retainers, US founders get direct access to experienced builders with clear weekly milestones and crisp documentation.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3 text-xs">
                    <TrackedPhoneLink
                      placement="usa_meeting"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#191316] border border-[rgba(246,240,235,0.15)] text-[#F6F0EB] font-mono hover:border-[#71334B] transition-colors"
                    />
                    <Link
                      href="/ai-automation-agency-uk"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#191316] border border-[rgba(246,240,235,0.15)] text-[#d6acc1] hover:border-[#71334B] transition-colors"
                    >
                      <span>See UK Coverage</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#d6acc1] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        1. Live US Morning Sync Calls
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8ADB2] mt-1">
                        We schedule audits and live workflow walk-throughs cleanly during US Eastern and Central morning hours.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#d6acc1] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        2. Overnight Build &amp; Testing Progress
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8ADB2] mt-1">
                        Feedback given at the end of your US workday gets built and tested overnight so updated demos are waiting for morning review.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#d6acc1] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        3. Complete System Ownership &amp; Clear Handover
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8ADB2] mt-1">
                        All workflows run inside your US accounts with recorded training videos and manager exception alerts built in.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* USA FAQs */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <div className="max-w-3xl mb-10">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#d6acc1] uppercase tracking-wider mb-3">
                <HelpCircle className="w-4 h-4" />
                <span>US Business FAQs</span>
              </div>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Common Questions From US Teams
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {usFaqs.map((faq) => (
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
                href="/ai-automation-agency-uk"
                className="px-3.5 py-1.5 rounded-full bg-[#110D0F] border border-[rgba(246,240,235,0.12)] text-[#F6F0EB] hover:border-[#71334B] transition-colors"
              >
                United Kingdom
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
