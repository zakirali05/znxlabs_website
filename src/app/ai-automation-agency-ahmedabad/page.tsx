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
  Building2,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  HelpCircle,
  MapPin,
  MessageCircle,
  Stethoscope,
} from "lucide-react";

const PAGE_URL = `${SITE_URL}/ai-automation-agency-ahmedabad`;

export const metadata: Metadata = {
  title: "AI Automation Agency in Ahmedabad | ZNX Labs",
  description:
    "Work directly with an AI automation agency in Ahmedabad helping local real estate developers, clinics, coaching institutes, service offices, and GIDC units automate calls, WhatsApp, and office paperwork.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "AI Automation Agency in Ahmedabad | ZNX Labs",
    description:
      "In-person automation audits and fast implementation for businesses across SG Highway, Prahlad Nagar, Navrangpura, and Ahmedabad GIDC estates.",
    url: PAGE_URL,
    siteName: "ZNX Labs",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: SITE_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "AI Automation Agency in Ahmedabad: ZNX Labs",
      },
    ],
  },
};

const citySectors = [
  {
    icon: Building2,
    sector: "Real Estate Developers & Brokerages (SG Highway, Prahlad Nagar, Science City, Bopal)",
    problem:
      "Portal leads from 99acres, Magicbricks, and Meta enquiry forms go cold when telecallers cannot answer dozens of weekend site-visit enquiries at once.",
    solution:
      "Instant WhatsApp replies plus AI voice callbacks that qualify budget and unit size, share project brochures, and book confirmed site visits onto manager calendars.",
  },
  {
    icon: Stethoscope,
    sector: "Clinics, Hospitals & Diagnostic Labs (Navrangpura, Satellite, Vastrapur, Bodakdev)",
    problem:
      "Front-desk receptionists spend their day answering identical timing, test-prep, and appointment slot phone calls while walk-in patients wait.",
    solution:
      "WhatsApp and voice reception assistants that schedule slots, send pre-visit instructions, trigger reminder messages to cut no-shows, and escalate urgent cases directly to staff.",
  },
  {
    icon: GraduationCap,
    sector: "Coaching Institutes & Colleges (Navrangpura, C.G. Road, Nikol, Maninagar)",
    problem:
      "Admission enquiries spike around exam results, leaving parents waiting for fee cards, batch timings, and counselling callbacks.",
    solution:
      "Automated admission assistants on WhatsApp that answer course questions around the clock and pass warm parent enquiries straight to admission counsellors.",
  },
  {
    icon: Briefcase,
    sector: "CA Firms, Service Offices & GIDC Plants (Ashram Road, Naroda, Vatva, Sanand, Changodar)",
    problem:
      "City offices wait on factory challans, tax documents, or recurring client paperwork via messy email threads and WhatsApp chats.",
    solution:
      "Automated client document reminders, folder indexing, internal SOP assistants, and GIDC-to-head-office bill syncing into Tally or Zoho.",
  },
];

const ahmedabadExamples = [
  {
    title: "24/7 Property & Clinic Appointment Callback",
    context: "SG Highway offices & multi-specialty clinics",
    summary:
      "When a missed call or website form arrives after 8 PM, an AI voice agent calls or messages on WhatsApp politely, notes the caller's requirement, and places a confirmed slot on the morning desk schedule.",
    href: "/services/ai-voice-agents",
    linkLabel: "Explore AI Voice Agents",
  },
  {
    title: "Staff Policy, Pricing & Rate-Card Search Bot",
    context: "Fast-growing service & sales offices",
    summary:
      "Instead of new sales reps pinging senior managers all day on WhatsApp for warranty rules, pricing slabs, or service terms, staff query one private AI assistant built from your approved company PDFs.",
    href: "/services/ai-assistants-company-knowledge",
    linkLabel: "Explore Company Knowledge Assistants",
  },
  {
    title: "Custom Bridge Between Portal Leads, CRM & Billing",
    context: "Consultancies, showrooms & GIDC head offices",
    summary:
      "We build direct API links connecting lead portals, internal approval sheets, WhatsApp alerts, and billing tools into one predictable system owned completely by your office.",
    href: "/services/custom-ai-software-integrations",
    linkLabel: "Explore Custom Integrations",
  },
];

const ahmedabadFaqs = [
  {
    question: "Can we meet in person at our Ahmedabad office before starting?",
    answer:
      "Yes. After a brief initial phone or video check to understand your goal, we can visit your office along SG Highway, Prahlad Nagar, Navrangpura, Ashram Road, or industrial units in Sanand, Changodar, Naroda, and Vatva to observe your exact workflow firsthand.",
  },
  {
    question: "We are a small 5 to 25-person office in Ahmedabad. Is AI automation too big for us?",
    answer:
      "Not at all. Smaller teams feel the biggest immediate relief from automation because fewer staff members wear multiple hats. Most city offices start with just one focused workflow, such as WhatsApp enquiry handling or missed-call lead follow-up, before adding anything else.",
  },
  {
    question: "Will automation replace our existing receptionists or telecallers?",
    answer:
      "No. The goal is to clear repetitive data copying, midnight form replies, and routine reminder calls so your existing team can focus on warm buyers, walk-in visitors, and closing conversations.",
  },
  {
    question: "How quickly do you confirm timeline and pricing?",
    answer:
      "During your Free Automation Audit, we inspect the tools you already use, define which steps stay automated vs. under manager approval, and share a clear timeline and scope tailored to that workflow.",
  },
];

export default function AhmedabadLocationPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI Automation Agency in Ahmedabad",
    url: PAGE_URL,
    description:
      "Face-to-face automation audits, WhatsApp chatbots, AI voice calling agents, knowledge assistants, and CRM workflow integrations for Ahmedabad businesses.",
    areaServed: [
      "Ahmedabad",
      "SG Highway",
      "Prahlad Nagar",
      "Navrangpura",
      "Sanand GIDC",
      "Changodar",
      "Naroda",
      "Vatva",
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
        name: "AI Automation Agency in Ahmedabad",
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
                <span className="text-[#F6F0EB]">Ahmedabad</span>
              </nav>

              <div className="max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#110D0F] border border-[#492332]/40 text-xs font-mono text-[#d6acc1] mb-6">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>SG Highway • Navrangpura • Prahlad Nagar • GIDC Estates</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
                  AI Automation Agency in{" "}
                  <span className="font-serif-accent italic font-normal text-[#d6acc1]">
                    Ahmedabad
                  </span>{" "}
                  for Fast-Moving Teams.
                </h1>

                <p className="text-lg sm:text-xl text-[#B8ADB2] leading-relaxed max-w-3xl mb-10">
                  From busy reception desks on SG Highway and Navrangpura to billing teams connecting with Sanand, Naroda, and Vatva GIDC plants, we help Ahmedabad businesses reply to every lead fast and remove repetitive daily computer work.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <MagneticButton href="/contact" variant="primary" className="gap-2">
                    Book a Free Automation Audit
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                  <TrackedWhatsAppLink
                    placement="ahmedabad_hero"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-[#F6F0EB] bg-[#110D0F] border border-[rgba(246,240,235,0.16)] hover:border-[#71334B] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#d6acc1]" />
                    <span>Chat on WhatsApp</span>
                  </TrackedWhatsAppLink>
                </div>
              </div>
            </div>
          </section>

          {/* Local Ahmedabad Sectors */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d6acc1] block mb-3">
                Ahmedabad Business Clusters
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
                Practical Automation Around How Ahmedabad Works
              </h2>
              <p className="text-[#B8ADB2]">
                Whether you manage customer footfall, telephone enquiries, or GIDC back-office operations, here is where automation delivers immediate breathing room.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {citySectors.map((item) => {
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
                      <strong className="text-[#F6F0EB]">Common Roadblock:</strong>{" "}
                      {item.problem}
                    </p>
                    <p className="text-sm text-[#B8ADB2] leading-relaxed">
                      <strong className="text-[#d6acc1]">Our Setup:</strong>{" "}
                      {item.solution}
                    </p>
                  </SpotlightCard>
                );
              })}
            </div>
          </section>

          {/* Ahmedabad Examples */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
            <div className="max-w-3xl mb-12">
              <h2 className="text-3xl font-bold text-white tracking-tight mb-4">
                Example Automations for Ahmedabad Offices
              </h2>
              <p className="text-[#B8ADB2]">
                Built to handle city peak hours, evening phone enquiries, and multi-department coordination cleanly.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {ahmedabadExamples.map((example) => (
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

          {/* Face-to-Face Meeting Model in Ahmedabad */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
            <div className="rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.12)] p-8 sm:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 space-y-4">
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d6acc1]">
                    Face-to-Face Delivery
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    How We Meet Clients in Ahmedabad
                  </h2>
                  <p className="text-sm sm:text-base text-[#B8ADB2] leading-relaxed">
                    Seeing how your reception desk, sales executive, or accounts person actually opens WhatsApp Web and Tally reveals bottlenecks no slide deck ever shows.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3 text-xs">
                    <TrackedPhoneLink
                      placement="ahmedabad_meeting"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#191316] border border-[rgba(246,240,235,0.15)] text-[#F6F0EB] font-mono hover:border-[#71334B] transition-colors"
                    />
                    <Link
                      href="/ai-automation-agency-gujarat"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#191316] border border-[rgba(246,240,235,0.15)] text-[#d6acc1] hover:border-[#71334B] transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Serving Wider Gujarat Too</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#d6acc1] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        1. Intro Call &amp; Quick Bottleneck Check
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8ADB2] mt-1">
                        Speak with us for 15 minutes over call or video to shortlist which manual task causes the most daily delay.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#d6acc1] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        2. In-Office Workflow Walkthrough
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8ADB2] mt-1">
                        We visit your Ahmedabad office or GIDC unit in person to map the real spreadsheets, CRM screens, and staff handoff steps cleanly.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#d6acc1] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        3. Deskside Launch &amp; Team Adoption Check
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8ADB2] mt-1">
                        When your automation goes live, we verify real customer chats and bills with your team directly so nobody feels stuck.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Ahmedabad FAQs */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <div className="max-w-3xl mb-10">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#d6acc1] uppercase tracking-wider mb-3">
                <HelpCircle className="w-4 h-4" />
                <span>Ahmedabad FAQs</span>
              </div>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Common Questions From Ahmedabad Teams
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ahmedabadFaqs.map((faq) => (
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
                href="/ai-automation-agency-gujarat"
                className="px-3.5 py-1.5 rounded-full bg-[#110D0F] border border-[rgba(246,240,235,0.12)] text-[#F6F0EB] hover:border-[#71334B] transition-colors"
              >
                Gujarat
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
