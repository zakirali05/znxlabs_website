import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BrandHeroBackground } from "@/components/ui/BrandHeroBackground";
import { TrackedPhoneLink } from "@/components/ui/TrackedLinks";
import { CONTACT_EMAIL, SITE_OG_IMAGE, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/privacy-policy`;

export const metadata: Metadata = {
  title: "Privacy Policy | ZNX Labs",
  description:
    "How ZNX Labs collects, protects, and handles business enquiry details, CRM records, WhatsApp logs, and uploaded company documents.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Privacy Policy | ZNX Labs",
    description:
      "Privacy, confidentiality, and data protection standards for ZNX Labs automation services and website enquiries.",
    url: PAGE_URL,
    siteName: "ZNX Labs",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: SITE_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "ZNX Labs Privacy Policy",
      },
    ],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="relative flex flex-col min-h-screen bg-[#090708] text-[#F6F0EB]">
      <Navbar />
      <main className="flex-1 pb-20 lg:pb-24">
        <div className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 border-b border-[rgba(246,240,235,0.08)] overflow-hidden">
          <BrandHeroBackground />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl sm:text-5xl font-bold text-white mb-6">
              Privacy Policy
            </h1>
            <p className="text-sm font-mono text-[#d6acc1]">
              Last Updated: December 2026
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <div className="prose prose-invert prose-neutral max-w-none space-y-8 text-[#B8ADB2] text-sm sm:text-base leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white">1. Who We Are</h2>
              <p>
                ZNX Labs (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) operates the website{" "}
                <Link href="/" className="text-[#d6acc1] underline">
                  {SITE_URL}
                </Link>{" "}
                and provides AI automation and custom software implementation services for businesses. We are committed to protecting the confidentiality of your enquiries, customer lists, invoices, and operational records.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white">
                2. Information We Collect
              </h2>
              <p>
                When you submit an audit request form, message us on WhatsApp, or contact us by email or phone, we collect only the details needed to respond and prepare your automation audit:
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Your name, phone or WhatsApp number, and work email address.</li>
                <li>Your company name, city, and the workflow or process you want to automate.</li>
                <li>Sample documents, call flows, or tool lists you voluntarily share during consultation.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white">
                3. How We Handle Client Documents &amp; Business Data
              </h2>
              <p>
                All customer records, WhatsApp conversation logs, CRM credentials, ERP exports, and PDF invoices or company manuals shared during an engagement remain strictly your property. We restrict access only to the engineers building your workflow and configure API connections with zero third-party AI model training on your company files.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white">
                4. Website Analytics &amp; Cookies
              </h2>
              <p>
                We use Google Tag Manager and essential browser storage only after consent where applicable to understand how visitors reach our pages, forms, phone links, and WhatsApp buttons. We never sell or rent visitor contact information to third parties.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white">5. Contact Us</h2>
              <p>
                If you want us to update or delete your contact enquiry details, reach us directly:
              </p>
              <p className="text-white">
                Email:{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[#d6acc1] underline"
                >
                  {CONTACT_EMAIL}
                </a>{" "}
                | Phone:{" "}
                <TrackedPhoneLink
                  placement="privacy_policy"
                  className="text-[#d6acc1] underline font-mono"
                />
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
