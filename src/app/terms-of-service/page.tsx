import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BrandHeroBackground } from "@/components/ui/BrandHeroBackground";
import { TrackedPhoneLink } from "@/components/ui/TrackedLinks";
import { CONTACT_EMAIL, SITE_OG_IMAGE, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/terms-of-service`;

export const metadata: Metadata = {
  title: "Terms of Service | ZNX Labs",
  description:
    "Terms governing website use, free automation audits, AI workflow implementation, client asset ownership, and human review responsibilities at ZNX Labs.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Terms of Service | ZNX Labs",
    description:
      "Commercial terms, client ownership rights, and service boundaries for ZNX Labs AI automation services.",
    url: PAGE_URL,
    siteName: "ZNX Labs",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: SITE_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "ZNX Labs Terms of Service",
      },
    ],
  },
};

export default function TermsPage() {
  return (
    <div className="relative flex flex-col min-h-screen bg-[#090708] text-[#F6F0EB]">
      <Navbar />
      <main className="flex-1 pb-20 lg:pb-24">
        <div className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 border-b border-[rgba(246,240,235,0.08)] overflow-hidden">
          <BrandHeroBackground />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl sm:text-5xl font-bold text-white mb-6">
              Terms of Service
            </h1>
            <p className="text-sm font-mono text-[#d6acc1]">
              Last Updated: December 2026
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <div className="prose prose-invert prose-neutral max-w-none space-y-8 text-[#B8ADB2] text-sm sm:text-base leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white">1. Acceptance</h2>
              <p>
                By browsing{" "}
                <Link href="/" className="text-[#d6acc1] underline">
                  {SITE_URL}
                </Link>{" "}
                or requesting an automation audit from ZNX Labs, you agree to these terms. Individual implementation projects are governed by the written scope agreed between ZNX Labs and your business.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white">
                2. Automation Scope &amp; Human Review
              </h2>
              <p>
                ZNX Labs builds custom AI chatbots, voice agents, workflow bridges, lead follow-up automations, document extraction pipelines, knowledge assistants, and bespoke software integrations. Final business decisions, such as pricing approvals, tax filings, medical or legal advice, and payment posting, always remain subject to review by your appointed staff.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white">
                3. Ownership of Accounts &amp; Workflows
              </h2>
              <p>
                Unless agreed otherwise in writing, CRM accounts, official WhatsApp Business numbers, hosting environments, and final custom code or workflows deployed for your organization belong to your company upon agreed milestone completion.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white">
                4. Third-Party Platforms &amp; APIs
              </h2>
              <p>
                Our workflows connect to tools you authorize (such as WhatsApp Business API providers, Google Workspace, Zoho, Tally, or telephony providers). Usage policies, message templates, DLT/TRAI rules in India, and API fees charged by third-party vendors remain governed by each vendor&apos;s own terms.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white">5. Questions</h2>
              <p>
                For questions regarding these terms, write to us at{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[#d6acc1] underline"
                >
                  {CONTACT_EMAIL}
                </a>{" "}
                or call{" "}
                <TrackedPhoneLink
                  placement="terms_of_service"
                  className="text-[#d6acc1] underline font-mono"
                />
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
