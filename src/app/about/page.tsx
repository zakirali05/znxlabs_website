import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { BrandHeroBackground } from "@/components/ui/BrandHeroBackground";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TrackedWhatsAppLink } from "@/components/ui/TrackedLinks";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  SITE_OG_IMAGE,
  SITE_URL,
} from "@/lib/site";
import {
  ArrowRight,
  ChevronRight,
  Layers,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Target,
  Workflow,
} from "lucide-react";

const PAGE_URL = `${SITE_URL}/about`;

export const metadata: Metadata = {
  title: "About ZNX Labs | Practical AI Automation Agency in India",
  description:
    "Meet ZNX Labs, an AI automation and implementation agency helping Indian businesses replace repeated manual work with reliable WhatsApp bots, voice agents, and workflows.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "About ZNX Labs | Practical AI Automation Agency in India",
    description:
      "We help business owners and managers across India connect their everyday tools and automate repeated daily work without disrupting staff.",
    url: PAGE_URL,
    siteName: "ZNX Labs",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: SITE_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "About ZNX Labs AI Automation Agency",
      },
    ],
  },
};

const values = [
  {
    icon: Target,
    title: "Business Results First",
    description:
      "We start with the daily work slowing your staff down, like missed enquiries, slow follow-ups, or manual Excel entry, not with unnecessary software.",
  },
  {
    icon: Layers,
    title: "Works With Current Tools",
    description:
      "You do not need to replace WhatsApp, Tally, Zoho, Google Sheets, or your existing CRM. We connect them so data flows cleanly.",
  },
  {
    icon: ShieldCheck,
    title: "Human Control Built In",
    description:
      "Price approvals, sensitive customer replies, and billing steps stay under manager review. Automation flags exceptions instead of guessing.",
  },
  {
    icon: Workflow,
    title: "Full Ownership & Training",
    description:
      "Everything runs under your company accounts. We train your team with plain-language guides so you are never locked into a vendor.",
  },
];

export default function AboutPage() {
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
        name: "About Us",
        item: PAGE_URL,
      },
    ],
  };

  const aboutPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About ZNX Labs",
    url: PAGE_URL,
    description:
      "Practical AI automation and workflow implementation for Indian businesses across manufacturing, real estate, healthcare, education, professional services, retail, and logistics.",
    mainEntity: {
      "@type": "Organization",
      name: "ZNX Labs",
      url: SITE_URL,
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
      areaServed: ["India", "Gujarat", "Ahmedabad"],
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageJsonLd) }}
      />

      <div className="relative flex flex-col min-h-screen bg-[#090708] text-[#F6F0EB]">
        <Navbar />

        <main className="flex-1 pb-24 lg:pb-32">
          {/* Hero Section */}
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
                <span className="text-[#F6F0EB]">About Us</span>
              </nav>

              <div className="max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#110D0F] border border-[#492332]/40 text-xs font-mono text-[#d6acc1] mb-6">
                  <span>About ZNX Labs</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#71334B]" />
                  <span>AI Automation &amp; Implementation</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
                  Practical{" "}
                  <span className="font-serif-accent italic font-normal text-[#d6acc1]">
                    AI Automation
                  </span>{" "}
                  Built for Everyday Indian Businesses.
                </h1>

                <p className="text-lg sm:text-xl text-[#B8ADB2] leading-relaxed max-w-3xl mb-10">
                  Most businesses do not need another complicated dashboard. They need enquiry messages answered on time, quotes followed up automatically, bills entered without typing errors, and clean daily updates for managers.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <MagneticButton href="/contact" variant="primary" className="gap-2">
                    Book a Free Automation Audit
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                  <TrackedWhatsAppLink
                    placement="about_hero"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-[#F6F0EB] bg-[#110D0F] border border-[rgba(246,240,235,0.16)] hover:border-[#71334B] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#d6acc1]" />
                    <span>Chat on WhatsApp</span>
                  </TrackedWhatsAppLink>
                </div>
              </div>
            </div>
          </section>

          {/* Company Story & Local Context */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-6 space-y-6">
                <h2 className="text-3xl font-bold text-white tracking-tight">
                  Why we focus on execution over hype
                </h2>
                <p className="text-[#B8ADB2] text-base sm:text-lg leading-relaxed">
                  Skilled staff across Indian factories, clinics, real estate offices, coaching institutes, and trading firms spend hours copying messages from WhatsApp into Excel, chasing leads over phone calls, and typing purchase invoices into accounting software.
                </p>
                <p className="text-[#B8ADB2] text-base sm:text-lg leading-relaxed">
                  We built ZNX Labs to automate that repeated work step by step. Whether you run a single-city operation or teams across several branches, we inspect how work moves today, build reliable connections between your existing apps, and stay accountable until your staff uses the system comfortably.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#d6acc1] hover:underline"
                  >
                    <span>Explore all 8 automation services</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <span className="text-[#7D7478]">•</span>
                  <Link
                    href="/how-we-work"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#d6acc1] hover:underline"
                  >
                    <span>See how our 4-step process works</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div className="p-8 sm:p-10 rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.12)] relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-[#492332]/20 rounded-full blur-3xl pointer-events-none" />
                  <h3 className="text-xl font-bold text-white mb-4">
                    What Changes When Repeated Work Runs Automatically
                  </h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3 text-sm sm:text-base text-[#B8ADB2]">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#d6acc1] shrink-0" />
                      <span>
                        <strong className="text-white">Faster customer replies:</strong>{" "}
                        WhatsApp messages and missed calls get answered politely in English, Hindi, or regional languages within seconds.
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-sm sm:text-base text-[#B8ADB2]">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#d6acc1] shrink-0" />
                      <span>
                        <strong className="text-white">Consistent follow-up:</strong>{" "}
                        Sales reminders, quotations, and payment alerts happen on schedule even during busy peak weeks.
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-sm sm:text-base text-[#B8ADB2]">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#d6acc1] shrink-0" />
                      <span>
                        <strong className="text-white">Cleaner records:</strong>{" "}
                        Bills, leads, and shipment updates reach Google Sheets, Tally, or your ERP without copy-paste mistakes.
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-sm sm:text-base text-[#B8ADB2]">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#d6acc1] shrink-0" />
                      <span>
                        <strong className="text-white">Calm manager visibility:</strong>{" "}
                        See daily enquiry counts, pending follow-ups, and team queues in one summary instead of chasing status updates.
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Regional Presence Card */}
                <div className="p-6 rounded-2xl bg-[#110D0F] border border-[rgba(246,240,235,0.1)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#d6acc1] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Serving India remotely &amp; on-site across Gujarat
                      </p>
                      <p className="text-xs text-[#B8ADB2] mt-1">
                        Dedicated regional guides for teams in Ahmedabad and Gujarat industrial hubs.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    <Link
                      href="/ai-automation-agency-ahmedabad"
                      className="px-3 py-1.5 rounded-full text-xs font-mono text-[#F6F0EB] bg-[#191316] border border-[rgba(246,240,235,0.14)] hover:border-[#71334B] transition-colors"
                    >
                      Ahmedabad
                    </Link>
                    <Link
                      href="/ai-automation-agency-gujarat"
                      className="px-3 py-1.5 rounded-full text-xs font-mono text-[#F6F0EB] bg-[#191316] border border-[rgba(246,240,235,0.14)] hover:border-[#71334B] transition-colors"
                    >
                      Gujarat
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* How We Think */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
            <div className="max-w-2xl mb-12">
              <h2 className="text-3xl font-bold text-white tracking-tight mb-4">
                How We Work With Business Owners
              </h2>
              <p className="text-[#B8ADB2]">
                Four simple rules keep every automation project practical, safe, and easy for your team to trust.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((v) => {
                const Icon = v.icon;
                return (
                  <SpotlightCard key={v.title} className="p-8 h-full">
                    <div className="w-10 h-10 rounded-xl bg-[#492332]/30 border border-[#71334B]/40 flex items-center justify-center text-[#d6acc1] mb-6">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-3">
                      {v.title}
                    </h3>
                    <p className="text-sm text-[#B8ADB2] leading-relaxed">
                      {v.description}
                    </p>
                  </SpotlightCard>
                );
              })}
            </div>
          </section>

          {/* Internal Navigation Strip */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
            <div className="rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.12)] p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  Not sure where automation can save the most hours first?
                </h2>
                <p className="text-sm text-[#B8ADB2] leading-relaxed">
                  Book a 15-minute Free Automation Audit. We will review your current WhatsApp, calling, lead follow-up, and document entry tasks and give you an honest priority plan.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/services/ai-consulting-automation-audit"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#492332] border border-[#71334B] hover:bg-[#5c2c3f] transition-colors"
                >
                  <span>About the Free Audit</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/#industries"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-[#F6F0EB] bg-[#191316] border border-[rgba(246,240,235,0.15)] hover:border-[#71334B] transition-colors"
                >
                  <span>Industries We Help</span>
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
