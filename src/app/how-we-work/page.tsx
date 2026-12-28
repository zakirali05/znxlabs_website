import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { BrandHeroBackground } from "@/components/ui/BrandHeroBackground";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TrackedWhatsAppLink } from "@/components/ui/TrackedLinks";
import { SITE_OG_IMAGE, SITE_URL } from "@/lib/site";
import {
  ArrowRight,
  ChevronRight,
  Compass,
  MessageCircle,
  Rocket,
  Settings2,
  ShieldCheck,
  Workflow,
} from "lucide-react";

const PAGE_URL = `${SITE_URL}/how-we-work`;

export const metadata: Metadata = {
  title: "How We Work | 4-Step AI Automation Delivery | ZNX Labs",
  description:
    "See how ZNX Labs audits your repeated daily tasks, connects WhatsApp, CRM, and billing tools with approval rules, tests safely, and trains your staff.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "How We Work | 4-Step AI Automation Delivery | ZNX Labs",
    description:
      "A clear, low-risk 4-step process to automate enquiries, voice calls, lead follow-ups, and document entry without disrupting active operations.",
    url: PAGE_URL,
    siteName: "ZNX Labs",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: SITE_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "How ZNX Labs Implements Business AI Automation",
      },
    ],
  },
};

const stages = [
  {
    number: "01",
    icon: Compass,
    title: "Free Automation Audit",
    subtitle: "Find the hours lost every week",
    description:
      "We speak with you or your department manager to walk through daily bottlenecks across enquiries, follow-ups, calling, and data entry.",
    deliverables: [
      "Audit of repeated manual tasks across sales, support, and back-office",
      "Shortlist of 1 to 3 high-return workflows to automate first",
      "Plain-English scope, tool list, and confirmed timeline before starting",
    ],
  },
  {
    number: "02",
    icon: Workflow,
    title: "Map Workflows & Approvals",
    subtitle: "Design around how your team works",
    description:
      "Instead of forcing a new process on your staff, we map exact triggers, CRM/Tally fields, message templates, and manager handoff rules.",
    deliverables: [
      "Step-by-step workflow chart showing automated vs. human review points",
      "Approved WhatsApp templates, call scripts, or extraction field list",
      "Fail-safe rules for unusual questions, missing data, or escalation",
    ],
  },
  {
    number: "03",
    icon: Settings2,
    title: "Build, Connect & Test",
    subtitle: "Real business tests before launch",
    description:
      "We build the chatbot, voice agent, document parser, or workflow connection and test it against real sample enquiries, bills, and edge cases.",
    deliverables: [
      "Connected WhatsApp Business API, CRM, Google Sheets, ERP, or email inbox",
      "Live testing sandbox where your managers try real scenarios safely",
      "Error alerts and fallback notifications configured before go-live",
    ],
  },
  {
    number: "04",
    icon: Rocket,
    title: "Launch & Team Training",
    subtitle: "Smooth handover with ongoing support",
    description:
      "We turn on the workflow cleanly without breaking live customer threads, train your staff, and monitor initial performance closely.",
    deliverables: [
      "Walkthrough training and simple reference sheets for your team",
      "Full access and ownership under your business accounts",
      "Monitoring for missed triggers, template updates, and next-step improvements",
    ],
  },
];

const commitments = [
  {
    icon: ShieldCheck,
    title: "Zero Disruption to Active Work",
    description:
      "New automations run alongside your current tools in test mode first so live enquiries, customer chats, and invoices never break.",
  },
  {
    icon: Settings2,
    title: "Human Override at Every Step",
    description:
      "Managers can step into any WhatsApp chat, pause an automated follow-up when a deal closes by phone, or review flagged invoices before posting.",
  },
  {
    icon: Workflow,
    title: "Clear Ownership & Support",
    description:
      "Workflows, CRM data, and accounts stay registered under your company name. We give you clear documentation and practical post-launch support.",
  },
];

export default function HowWeWorkPage() {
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
        name: "How We Work",
        item: PAGE_URL,
      },
    ],
  };

  return (
    <>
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
                <span className="text-[#F6F0EB]">How We Work</span>
              </nav>

              <div className="max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#110D0F] border border-[#492332]/40 text-xs font-mono text-[#d6acc1] mb-6">
                  <span>Delivery Process</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#71334B]" />
                  <span>Step-by-Step Implementation</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
                  From{" "}
                  <span className="font-serif-accent italic font-normal text-[#d6acc1]">
                    First Audit
                  </span>{" "}
                  to Trained Team — Without Slowing Operations Down.
                </h1>

                <p className="text-lg sm:text-xl text-[#B8ADB2] leading-relaxed max-w-3xl mb-10">
                  Good automation feels simple for the people using it every day. Here is the exact four-stage process we follow so your staff adopts the workflow quickly and customers get faster, consistent replies.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <MagneticButton href="/contact" variant="primary" className="gap-2">
                    Book a Free Automation Audit
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                  <TrackedWhatsAppLink
                    placement="how_we_work_hero"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-[#F6F0EB] bg-[#110D0F] border border-[rgba(246,240,235,0.16)] hover:border-[#71334B] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#d6acc1]" />
                    <span>Chat on WhatsApp</span>
                  </TrackedWhatsAppLink>
                </div>
              </div>
            </div>
          </section>

          {/* 4 Stages */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="space-y-8">
              {stages.map((stage) => {
                const Icon = stage.icon;
                return (
                  <div
                    key={stage.number}
                    className="p-8 sm:p-10 rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.12)]"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      <div className="lg:col-span-5">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="text-xs font-mono text-[#d6acc1] bg-[#492332]/40 px-2.5 py-1 rounded-md border border-[#71334B]/40">
                            Stage {stage.number}
                          </span>
                          <span className="text-xs font-mono text-[#7D7478] uppercase tracking-wider">
                            {stage.subtitle}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 rounded-xl bg-[#492332]/30 border border-[#71334B]/40 flex items-center justify-center text-[#d6acc1]">
                            <Icon className="w-5 h-5" />
                          </div>
                          <h2 className="text-2xl font-bold text-white">
                            {stage.title}
                          </h2>
                        </div>
                        <p className="text-[#B8ADB2] text-sm sm:text-base leading-relaxed">
                          {stage.description}
                        </p>
                      </div>

                      <div className="lg:col-span-7 lg:pl-8 lg:border-l border-[rgba(246,240,235,0.08)]">
                        <h3 className="text-xs font-mono uppercase tracking-wider text-[#d6acc1] mb-4">
                          What You Receive
                        </h3>
                        <ul className="space-y-3">
                          {stage.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 text-sm text-[#B8ADB2]"
                            >
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#d6acc1] shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Commitments */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <div className="max-w-2xl mb-12">
              <h2 className="text-3xl font-bold text-white tracking-tight mb-4">
                Built for Real-World Reliability
              </h2>
              <p className="text-[#B8ADB2]">
                Every automation includes simple fallback controls so your team stays confident from day one.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {commitments.map((c) => {
                const Icon = c.icon;
                return (
                  <SpotlightCard key={c.title} className="p-8 h-full">
                    <div className="w-10 h-10 rounded-xl bg-[#492332]/30 border border-[#71334B]/40 flex items-center justify-center text-[#d6acc1] mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-3">
                      {c.title}
                    </h3>
                    <p className="text-sm text-[#B8ADB2] leading-relaxed">
                      {c.description}
                    </p>
                  </SpotlightCard>
                );
              })}
            </div>

            <div className="mt-12 rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.12)] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-white">
                  Explore Services or Book Your Audit
                </h3>
                <p className="text-sm text-[#B8ADB2]">
                  See the 8 workflows we automate or review how we work on-site with clients across Gujarat and Ahmedabad.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/services"
                  className="px-4 py-2.5 rounded-full text-xs font-semibold text-white bg-[#492332] border border-[#71334B] hover:bg-[#5c2c3f] transition-colors"
                >
                  View All Services
                </Link>
                <Link
                  href="/ai-automation-agency-gujarat"
                  className="px-4 py-2.5 rounded-full text-xs font-semibold text-[#F6F0EB] bg-[#191316] border border-[rgba(246,240,235,0.15)] hover:border-[#71334B] transition-colors"
                >
                  Gujarat Presence
                </Link>
                <Link
                  href="/ai-automation-agency-ahmedabad"
                  className="px-4 py-2.5 rounded-full text-xs font-semibold text-[#F6F0EB] bg-[#191316] border border-[rgba(246,240,235,0.15)] hover:border-[#71334B] transition-colors"
                >
                  Ahmedabad Presence
                </Link>
              </div>
            </div>
          </section>
        </main>

        <FinalCTA />
        <Footer />
      </div>
    </>
  );
}
