import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { BrandHeroBackground } from "@/components/ui/BrandHeroBackground";
import { TrackedWhatsAppLink } from "@/components/ui/TrackedLinks";
import { ServiceItem } from "@/data/site-content";
import { CONTACT_EMAIL, CONTACT_PHONE, SITE_URL } from "@/lib/site";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  HelpCircle,
  MapPin,
  MessageCircle,
  Wrench,
} from "lucide-react";

interface ServiceDetailProps {
  service: ServiceItem;
  categoryLabel: string;
  categoryHref: string;
}

export function ServiceDetailTemplate({
  service,
  categoryLabel,
  categoryHref,
}: ServiceDetailProps) {
  const serviceUrl = `${SITE_URL}/services/${service.slug}`;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    url: serviceUrl,
    description: service.heroDescription,
    areaServed: [
      "India",
      "Gujarat",
      "Ahmedabad",
      "United Arab Emirates",
      "Oman",
      "United States",
      "United Kingdom",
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
        name: categoryLabel,
        item: `${SITE_URL}${categoryHref}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: serviceUrl,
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
          {/* Hero & Breadcrumb */}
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
                <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
                <Link
                  href={categoryHref}
                  className="hover:text-[#F6F0EB] transition-colors"
                >
                  {categoryLabel}
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
                <span className="text-[#F6F0EB] font-medium" aria-current="page">
                  {service.shortTitle}
                </span>
              </nav>

              <div className="max-w-4xl space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[rgba(246,240,235,0.1)] bg-[rgba(246,240,235,0.02)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#71334B]" />
                  <span className="text-[11px] font-mono tracking-widest text-[#B8ADB2] uppercase">
                    {service.badgeLabel}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#F6F0EB] leading-[1.1]">
                  {service.title}
                </h1>

                <p className="text-lg sm:text-xl text-[#d6acc1] font-medium leading-snug">
                  {service.tagline}
                </p>

                <p className="text-base sm:text-lg text-[#B8ADB2] font-normal leading-relaxed max-w-3xl">
                  {service.heroDescription}
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#F6F0EB] bg-[#492332] hover:bg-[#5f2d40] active:bg-[#381a26] border border-[#71334B]/60 rounded-xl shadow-lg transition-all"
                  >
                    <span>Book a Free Automation Audit</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <TrackedWhatsAppLink
                    placement={`service_${service.slug}`}
                    className="btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#F6F0EB] hover:text-white bg-[rgba(246,240,235,0.04)] hover:bg-[rgba(246,240,235,0.08)] border border-[rgba(246,240,235,0.1)] rounded-xl transition-all"
                  >
                    <MessageCircle className="w-4 h-4 text-[#d6acc1]" />
                    <span>Chat on WhatsApp</span>
                  </TrackedWhatsAppLink>
                </div>
              </div>
            </div>
          </section>

          {/* 1. Problem & 2. What We Build */}
          <section className="mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-6 rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.1)] p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#B8ADB2] font-semibold block mb-2">
                    The Problem
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#F6F0EB] tracking-tight mb-4">
                    Where Your Team Loses Time Today
                  </h2>
                  <p className="text-sm sm:text-base text-[#B8ADB2] leading-relaxed">
                    {service.problem}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[rgba(246,240,235,0.06)] text-[11px] font-mono text-[#d6acc1]">
                  Plain business problem, solved cleanly
                </div>
              </div>

              <div className="lg:col-span-6 rounded-3xl bg-[#191316] border border-[#71334B]/40 p-8 sm:p-10 flex flex-col justify-between shadow-xl">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#d6acc1] font-semibold block mb-2">
                    What We Build
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#F6F0EB] tracking-tight mb-4">
                    How We Automate It Around Your Team
                  </h2>
                  <p className="text-sm sm:text-base text-[#F6F0EB] leading-relaxed">
                    {service.whatWeBuild}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[rgba(246,240,235,0.06)] flex items-center gap-2 text-xs text-[#d6acc1] font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#71334B] shrink-0" />
                  <span>Built around the tools and staff processes you already use</span>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Three Example Use Cases */}
          <section className="mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <span className="text-[11px] font-mono tracking-widest text-[#B8ADB2] uppercase">
                Real Business Scenarios
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#F6F0EB] tracking-tight mt-2">
                Three example use cases.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {service.useCases.map((uc, idx) => (
                <div
                  key={idx}
                  className="p-7 rounded-2xl bg-[#110D0F] border border-[rgba(246,240,235,0.08)] hover:border-[rgba(246,240,235,0.2)] hover:bg-[#191316] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs text-[#d6acc1] font-semibold">
                        Use Case 0{idx + 1}
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#492332]/40 border border-[#71334B]/40 text-[#d6acc1]">
                        {uc.industry}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#F6F0EB] mb-2.5 leading-snug">
                      {uc.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#B8ADB2] leading-relaxed">
                      {uc.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Tools Connected + 5. Steps + 6. Expected Timeline */}
          <section
            id="how-it-works"
            className="mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            <div className="rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.1)] p-8 sm:p-12 space-y-10">
              <div className="max-w-2xl">
                <span className="text-[11px] font-mono tracking-widest text-[#B8ADB2] uppercase">
                  How We Implement It
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#F6F0EB] tracking-tight mt-2">
                  Simple rollout steps from audit to daily use.
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {service.steps.map((st) => (
                  <div
                    key={st.step}
                    className="p-5 rounded-2xl bg-[#090708] border border-[rgba(246,240,235,0.06)] space-y-2"
                  >
                    <span className="font-mono text-xs font-bold text-[#F6F0EB] bg-[#492332] px-2 py-0.5 rounded">
                      Step {st.step}
                    </span>
                    <h3 className="text-sm font-bold text-[#F6F0EB] pt-1">
                      {st.title}
                    </h3>
                    <p className="text-xs text-[#B8ADB2] leading-relaxed">
                      {st.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8 border-t border-[rgba(246,240,235,0.08)]">
                {/* Tools It Connects With */}
                <div className="lg:col-span-7 space-y-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#B8ADB2] flex items-center gap-2 font-semibold">
                    <Wrench className="w-3.5 h-3.5 text-[#d6acc1]" />
                    <span>Tools It Connects With:</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {service.toolsConnected.map((tool, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 rounded-lg text-xs font-mono text-[#F6F0EB] bg-[rgba(246,240,235,0.03)] border border-[rgba(246,240,235,0.1)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Expected Timeline */}
                <div className="lg:col-span-5 rounded-2xl bg-[#191316] border border-[#71334B]/40 p-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#d6acc1] font-semibold">
                    <Clock className="w-3.5 h-3.5 text-[#d6acc1]" />
                    <span>Expected Timeline</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#B8ADB2] leading-relaxed">
                    {service.expectedTimeline}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 7. FAQ Section */}
          <section className="mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[rgba(246,240,235,0.1)] bg-[rgba(246,240,235,0.02)] mb-3">
                <HelpCircle className="w-3.5 h-3.5 text-[#d6acc1]" />
                <span className="text-[11px] font-mono tracking-widest text-[#B8ADB2] uppercase">
                  Common Questions
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#F6F0EB] tracking-tight">
                Frequently asked questions about {service.shortTitle}.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-7 rounded-2xl bg-[#110D0F] border border-[rgba(246,240,235,0.08)] space-y-2.5"
                >
                  <h3 className="text-base font-bold text-[#F6F0EB] leading-snug">
                    {faq.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#B8ADB2] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 8. Main CTA Form */}
          <FinalCTA
            title="Ready to automate"
            highlightedText="repeated work?"
            subtitle={`Book a free automation audit for ${service.title}. We will review your current process and give you honest recommendations.`}
            defaultService={service.title}
          />

          {/* Related Services, Industries & Locations Internal Links */}
          <section className="mt-8 max-w-6xl mx-auto px-4 space-y-4">
            {service.relatedServices && service.relatedServices.length > 0 && (
              <div className="rounded-2xl bg-[#110D0F] border border-[rgba(246,240,235,0.08)] p-6 sm:p-8 text-center">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#B8ADB2] block mb-4 font-semibold">
                  Related Automation Services:
                </span>
                <div className="flex flex-wrap justify-center gap-3">
                  {service.relatedServices.map((rel, i) => (
                    <Link
                      key={i}
                      href={rel.href}
                      className="px-4 py-2 rounded-xl text-xs font-medium text-[#F6F0EB] bg-[rgba(246,240,235,0.03)] hover:bg-[#191316] border border-[rgba(246,240,235,0.1)] transition-colors"
                    >
                      {rel.title} →
                    </Link>
                  ))}
                  <Link
                    href="/#industries"
                    className="px-4 py-2 rounded-xl text-xs font-medium text-[#d6acc1] bg-[rgba(246,240,235,0.03)] hover:bg-[#191316] border border-[rgba(246,240,235,0.1)] transition-colors"
                  >
                    See All Industries We Serve →
                  </Link>
                </div>
              </div>
            )}

            <div className="rounded-2xl bg-[#110D0F] border border-[rgba(246,240,235,0.08)] p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-2 text-[#B8ADB2]">
                <MapPin className="w-4 h-4 text-[#d6acc1] shrink-0" />
                <span>
                  Regional implementation support:
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 font-mono">
                <Link
                  href="/ai-automation-agency-gujarat"
                  className="text-[#d6acc1] hover:underline"
                >
                  Gujarat
                </Link>
                <span className="text-neutral-600">•</span>
                <Link
                  href="/ai-automation-agency-ahmedabad"
                  className="text-[#d6acc1] hover:underline"
                >
                  Ahmedabad
                </Link>
                <span className="text-neutral-600">•</span>
                <Link
                  href="/ai-automation-agency-uae"
                  className="text-[#d6acc1] hover:underline"
                >
                  UAE &amp; Dubai
                </Link>
                <span className="text-neutral-600">•</span>
                <Link
                  href="/ai-automation-agency-oman"
                  className="text-[#d6acc1] hover:underline"
                >
                  Oman
                </Link>
                <span className="text-neutral-600">•</span>
                <Link
                  href="/ai-automation-agency-usa"
                  className="text-[#d6acc1] hover:underline"
                >
                  USA
                </Link>
                <span className="text-neutral-600">•</span>
                <Link
                  href="/ai-automation-agency-uk"
                  className="text-[#d6acc1] hover:underline"
                >
                  UK
                </Link>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
