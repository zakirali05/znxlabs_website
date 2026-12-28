import type { Metadata } from "next";
import {
  CAL_BOOKING_URL,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  SITE_OG_IMAGE,
  SITE_URL,
} from "@/lib/site";

const PAGE_URL = `${SITE_URL}/contact`;

export const metadata: Metadata = {
  title: "Contact ZNX Labs | Book a Free Automation Audit",
  description:
    "Book a free 15-minute AI automation audit, message us on WhatsApp, or email ZNX Labs to automate customer enquiries, voice calls, lead follow-ups, and data entry.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Contact ZNX Labs | Book a Free Automation Audit",
    description:
      "Speak directly with ZNX Labs to map practical AI chatbots, voice agents, and workflow automation for your business.",
    url: PAGE_URL,
    siteName: "ZNX Labs",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: SITE_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Contact ZNX Labs — Book a Free Automation Audit",
      },
    ],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact ZNX Labs",
    url: PAGE_URL,
    description:
      "Request a free AI automation audit or speak with the ZNX Labs team across India, Gujarat, and Ahmedabad.",
    mainEntity: {
      "@type": "Organization",
      name: "ZNX Labs",
      url: SITE_URL,
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: CONTACT_EMAIL,
          telephone: CONTACT_PHONE,
          url: CAL_BOOKING_URL,
          areaServed: ["IN", "Gujarat", "Ahmedabad"],
          availableLanguage: ["English", "Hindi", "Gujarati"],
        },
      ],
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
        name: "Contact",
        item: PAGE_URL,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}
