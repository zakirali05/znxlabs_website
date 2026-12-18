import type { Metadata } from "next";
import { CONTACT_EMAIL, CONTACT_PHONE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact ZNX Labs — Your D2C Growth Partner.",
  description:
    "Connect with ZNX Labs to scale your D2C brand. Discuss Branding & Packaging Design, Custom & Shopify E-Commerce Websites, AI Customer Care Chatbots, Meta & Google Ads, and AI UGC Creatives.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: "Contact ZNX Labs — Your D2C Growth Partner.",
    description:
      "Speak with ZNX Labs about scaling your D2C brand across branding, Shopify/custom storefronts, AI customer care, UGC creatives, and paid acquisition.",
    url: `${SITE_URL}/contact`,
    type: "website",
    siteName: "ZNX Labs",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact ZNX Labs — Your D2C Growth Partner.",
    description:
      "Discuss your D2C brand's design, storefront, AI customer care, creatives, or Meta & Google ads with our team.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const contactPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact ZNX Labs",
    description:
      "Brand enquiry and D2C growth consultation intake for ZNX Labs.",
    url: `${SITE_URL}/contact`,
    mainEntity: {
      "@type": "Organization",
      name: "ZNX Labs",
      url: SITE_URL,
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "D2C growth consulting and project intake",
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE,
        availableLanguage: ["English"],
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageJsonLd) }}
      />
      {children}
    </>
  );
}
