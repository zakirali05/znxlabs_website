import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Space_Grotesk, Instrument_Serif, Lobster } from "next/font/google";
import "locomotive-scroll/locomotive-scroll.css";
import "./globals.css";
import { CookieConsent } from "@/components/ui/CookieConsent";
import { TimedLeadModal } from "@/components/ui/TimedLeadModal";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { BotpressWebchat } from "@/components/integrations/BotpressWebchat";
import { SITE_OG_IMAGE, SITE_TAGLINE, SITE_URL } from "@/lib/site";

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
  title: "ZNX Labs | AI Automation Agency in India",
  description:
    "We automate the repeated work in your business, so your team can focus on customers and growth. AI chatbots, WhatsApp automation, voice agents, and workflow systems for businesses across India.",
  metadataBase: new URL(SITE_URL),
  keywords: [
    "AI automation agency in India",
    "AI automation agency in Gujarat",
    "AI automation agency in Ahmedabad",
    "WhatsApp automation for business India",
    "AI voice agents India",
    "business workflow automation services",
  ],
  authors: [{ name: "ZNX Labs" }],
  openGraph: {
    title: `ZNX Labs | ${SITE_TAGLINE}`,
    description:
      "We automate the repeated work in your business, so your team can focus on customers and growth. Serving manufacturing, real estate, healthcare, education, and service businesses across India.",
    url: SITE_URL,
    siteName: "ZNX Labs",
    images: [
      {
        url: SITE_OG_IMAGE,
        width: 1536,
        height: 1024,
        alt: "ZNX Labs: AI Automation Agency in India",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZNX Labs | AI Automation Agency in India",
    description:
      "We automate repeated work across WhatsApp, voice calls, lead follow-ups, documents, and internal workflows for Indian businesses.",
    images: [SITE_OG_IMAGE],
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
        <BotpressWebchat />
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
