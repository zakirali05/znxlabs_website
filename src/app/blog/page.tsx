import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { BrandHeroBackground } from "@/components/ui/BrandHeroBackground";
import { BLOG_POSTS } from "@/data/blog-posts";
import { SITE_OG_IMAGE, SITE_URL } from "@/lib/site";
import {
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  FileSpreadsheet,
  MessageSquareText,
  PhoneCall,
  Sparkles,
} from "lucide-react";

const PAGE_URL = `${SITE_URL}/blog`;

export const metadata: Metadata = {
  title: "ZNX Labs Blog | Practical AI Automation Guides for Businesses",
  description:
    "Plain-English guides on WhatsApp chatbots, AI voice agents, lead follow-up systems, and document entry automation for Indian businesses.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "ZNX Labs Blog | Practical AI Automation Guides for Businesses",
    description:
      "Learn how businesses automate customer replies, sales follow-ups, voice calls, and invoice entry without unnecessary complexity.",
    url: PAGE_URL,
    siteName: "ZNX Labs",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: SITE_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "ZNX Labs Business AI Automation Guides",
      },
    ],
  },
};

export default function BlogPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "ZNX Labs Blog — Business AI Automation Guides",
    description:
      "Practical guides on WhatsApp automation, AI voice agents, lead follow-up, and document workflow automation for Indian businesses.",
    url: PAGE_URL,
    publisher: {
      "@type": "Organization",
      name: "ZNX Labs",
      url: SITE_URL,
    },
    hasPart: BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${SITE_URL}/blog/${post.slug}`,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
    })),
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
        name: "Blog",
        item: PAGE_URL,
      },
    ],
  };

  const getCardIcon = (index: number) => {
    switch (index) {
      case 0:
        return <MessageSquareText className="w-5 h-5 text-[#d6acc1]" />;
      case 1:
        return <PhoneCall className="w-5 h-5 text-[#d6acc1]" />;
      case 2:
        return <FileSpreadsheet className="w-5 h-5 text-[#d6acc1]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#d6acc1]" />;
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="relative flex flex-col min-h-screen bg-[#090708] text-[#F6F0EB]">
        <Navbar />

        <main className="flex-1 pb-24 lg:pb-32">
          {/* Header Section */}
          <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 border-b border-[rgba(246,240,235,0.08)] overflow-hidden">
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
                <span className="text-[#F6F0EB]">Blog</span>
              </nav>

              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#110D0F] border border-[#492332]/40 text-xs font-mono text-[#d6acc1] mb-6">
                  <span>ZNX Labs Guides</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#71334B]" />
                  <span>Practical Playbooks</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
                  Plain-English{" "}
                  <span className="font-serif-accent italic font-normal text-[#d6acc1]">
                    Automation Guides
                  </span>{" "}
                  for Business Owners.
                </h1>

                <p className="text-lg text-[#B8ADB2] leading-relaxed">
                  Real breakdowns on WhatsApp bots, voice calling agents, lead follow-up systems, and document automation—written for Indian business owners and operations managers.
                </p>
              </div>
            </div>
          </section>

          {/* Articles Grid */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-20">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {BLOG_POSTS.map((post, index) => (
                <article
                  key={post.slug}
                  className="group flex flex-col justify-between rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.1)] hover:border-[#71334B]/60 p-8 transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div className="w-11 h-11 rounded-2xl bg-[#492332]/30 border border-[#71334B]/40 flex items-center justify-center">
                        {getCardIcon(index)}
                      </div>
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono text-[#d6acc1] bg-[#492332]/25 border border-[#71334B]/30">
                        {post.category}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold text-white group-hover:text-[#d6acc1] transition-colors mb-3 leading-snug">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>

                    <p className="text-sm text-[#B8ADB2] leading-relaxed mb-6">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[rgba(246,240,235,0.08)] flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 text-xs font-mono text-[#7D7478]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readingTime}
                      </span>
                    </div>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#d6acc1] group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Read</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Bottom Alignment Strip */}
            <div className="mt-14 rounded-3xl bg-[#110D0F] border border-[rgba(246,240,235,0.12)] p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  Want help picking the first workflow for your team?
                </h2>
                <p className="text-sm text-[#B8ADB2] leading-relaxed">
                  Explore all 8 automation services or check our regional guides for Gujarat and Ahmedabad businesses.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold text-white bg-[#492332] border border-[#71334B] hover:bg-[#5c2c3f] transition-colors"
                >
                  <span>View All Services</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/ai-automation-agency-gujarat"
                  className="px-4 py-3 rounded-full text-xs font-semibold text-[#F6F0EB] bg-[#191316] border border-[rgba(246,240,235,0.15)] hover:border-[#71334B] transition-colors"
                >
                  Gujarat
                </Link>
                <Link
                  href="/ai-automation-agency-ahmedabad"
                  className="px-4 py-3 rounded-full text-xs font-semibold text-[#F6F0EB] bg-[#191316] border border-[rgba(246,240,235,0.15)] hover:border-[#71334B] transition-colors"
                >
                  Ahmedabad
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
