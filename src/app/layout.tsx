import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Space_Grotesk, Instrument_Serif, Lobster } from "next/font/google";
import "locomotive-scroll/locomotive-scroll.css";
import "./globals.css";
import { CookieConsent } from "@/components/ui/CookieConsent";
import { TimedLeadModal } from "@/components/ui/TimedLeadModal";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { SITE_URL } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const lobster = Lobster({
  variable: "--font-lobster",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ZNX Labs | Your D2C Growth Partner.",
  description:
    "Full-stack growth partner exclusively for D2C brands: Branding & packaging design, Custom & Shopify e-commerce stores, AI customer care chatbots, AI UGC ad creatives, and Meta & Google performance marketing.",
  metadataBase: new URL(SITE_URL),
  keywords: [
    "D2C growth partner",
    "D2C branding and packaging design",
    "Shopify and custom ecommerce development",
    "AI customer care chatbot for ecommerce",
    "D2C performance marketing Meta Google ads",
    "AI UGC ad creatives and video editing",
  ],
  authors: [{ name: "ZNX Labs" }],
  openGraph: {
    title: "ZNX Labs — Your D2C Growth Partner.",
    description:
      "Branding, Shopify & custom e-commerce websites, AI customer care chatbots, AI UGC creatives, and Meta & Google ads built exclusively for D2C brands.",
    url: SITE_URL,
    siteName: "ZNX Labs",
    images: [
      {
        url: "/brand/poster.jpeg",
        width: 1536,
        height: 1024,
        alt: "ZNX Labs — Your D2C Growth Partner",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZNX Labs | Your D2C Growth Partner.",
    description:
      "Branding, Shopify & custom stores, AI customer care, AI UGC creatives, and Meta & Google Ads for ambitious D2C brands.",
    images: ["/brand/poster.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/brand/logo.svg",
    apple: "/brand/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable} ${lobster.variable} scroll-smooth antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#000000] text-[#f4f4f6] font-sans selection:bg-[#492332] selection:text-white flex flex-col"
      >
        <SmoothScrollProvider>
          {children}
          <CookieConsent />
          <TimedLeadModal />
        </SmoothScrollProvider>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-W6RSVTX2"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
      </body>
    </html>
  );
}
