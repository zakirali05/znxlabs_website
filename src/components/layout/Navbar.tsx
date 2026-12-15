"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import {
  ArrowRight,
  Bot,
  ChevronDown,
  Layers,
  Menu,
  Palette,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Video,
  X,
} from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface DropdownItem {
  name: string;
  href: string;
  description: string;
  icon: React.ElementType;
}

const SERVICE_ITEMS: DropdownItem[] = [
  {
    name: "Branding & Graphic Design",
    href: "/services/branding-graphic-design",
    description: "Product design, packaging dielines & brand identity systems",
    icon: Palette,
  },
  {
    name: "E-Commerce Websites",
    href: "/services/ecommerce-website-development",
    description: "Conversion-engineered Custom Next.js & Shopify storefronts",
    icon: ShoppingBag,
  },
  {
    name: "AI Customer Care Chatbot",
    href: "/services/ai-customer-care-chatbot",
    description: "24/7 store concierge for product Q&A, tracking & returns",
    icon: Bot,
  },
  {
    name: "Performance Marketing",
    href: "/services/performance-marketing",
    description: "Full-funnel Meta Ads & Google Ads built around MER & ROAS",
    icon: TrendingUp,
  },
  {
    name: "AI Image & Video UGC Ads",
    href: "/services/ai-ugc-creatives",
    description: "AI product scenes, UGC ad creatives & direct-response editing",
    icon: Video,
  },
];

const DIRECT_LINKS = [
  { title: "D2C Niches", href: "/#niches" },
  { title: "How We Work", href: "/how-we-work" },
  { title: "Blog", href: "/blog" },
  { title: "About", href: "/about" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setServicesOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 150);
  };

  const isServicesActive = pathname.startsWith("/services");

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#090708]/90 backdrop-blur-md border-b border-[rgba(246,240,235,0.1)] py-3 shadow-xl shadow-black/60"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none focus:ring-0 focus:ring-[#71334B] rounded-lg border-0"
          aria-label="ZNX Labs Homepage"
        >
          <Logo className="h-7 sm:h-8 md:h-10 w-auto text-[#F6F0EB] transition-opacity group-hover:opacity-90" />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center space-x-1 bg-[rgba(246,240,235,0.03)] border border-[rgba(246,240,235,0.1)] px-3 py-1.5 rounded-full backdrop-blur-md"
          aria-label="Main Navigation"
        >
          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => setServicesOpen(!servicesOpen)}
              className={`inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                servicesOpen || isServicesActive
                  ? "bg-[#492332] text-[#F6F0EB] shadow-sm font-semibold"
                  : "text-[#B8ADB2] hover:text-[#F6F0EB] hover:bg-white/5"
              }`}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen ? "rotate-180 text-[#F6F0EB]" : "text-[#B8ADB2]"
                }`}
              />
            </button>

            {servicesOpen && (
              <div
                className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 sm:w-96 rounded-2xl bg-[#110D0F] border border-[rgba(246,240,235,0.12)] p-3 shadow-2xl shadow-black/80 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <div className="flex items-center justify-between px-3 py-2 border-b border-[rgba(246,240,235,0.06)] mb-2">
                  <Link
                    href="/services"
                    className="text-xs font-semibold text-[#F6F0EB] hover:text-[#B8ADB2] transition-colors flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#71334B]" />
                    <span>All 5 D2C Growth Services</span>
                  </Link>
                  <Link
                    href="/services"
                    className="text-[10px] font-mono uppercase tracking-wider text-[#B8ADB2] hover:text-[#F6F0EB]"
                  >
                    Overview →
                  </Link>
                </div>

                <div
                  data-lenis-prevent
                  className="space-y-1 max-h-[65vh] overflow-y-auto pr-1 custom-scrollbar"
                >
                  {SERVICE_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="group block px-3 py-2.5 rounded-xl hover:bg-[#191316] transition-colors"
                      >
                        <div className="text-xs font-semibold text-[#F6F0EB] group-hover:text-white flex items-center justify-between">
                          <span className="flex items-center gap-2">
                            <Icon className="w-3.5 h-3.5 text-[#d6acc1]" />
                            <span>{item.name}</span>
                          </span>
                          <ArrowRight className="w-3 h-3 text-[#B8ADB2] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                        </div>
                        <p className="text-[11px] text-[#B8ADB2] mt-0.5 pl-5.5 leading-snug">
                          {item.description}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Direct Links */}
          {DIRECT_LINKS.map((link) => {
            const isActive =
              link.href !== "/#niches" && pathname.startsWith(link.href);
            return (
              <Link
                key={link.title}
                href={link.href}
                className={`inline-flex items-center text-xs font-medium px-3.5 py-1.5 rounded-full transition-all ${
                  isActive
                    ? "bg-[#492332] text-[#F6F0EB] shadow-sm font-semibold"
                    : "text-[#B8ADB2] hover:text-[#F6F0EB] hover:bg-white/5"
                }`}
              >
                {link.title}
              </Link>
            );
          })}
        </nav>

        {/* Primary CTA Button */}
        <div className="hidden lg:flex items-center gap-4">
          <MagneticButton
            href="/contact"
            variant="primary"
            className="text-xs py-2 px-4"
          >
            <span>Grow Your Brand</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </MagneticButton>
        </div>

        {/* Mobile menu trigger */}
        <div className="lg:hidden flex items-center gap-2">
          <Link
            href="/contact"
            className="btn-shine px-3 py-1.5 text-xs font-semibold text-[#F6F0EB] bg-[#492332] rounded-lg"
          >
            Start Scaling
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="no-shine p-2 rounded-lg text-[#B8ADB2] hover:text-[#F6F0EB] hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-[#71334B]"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          data-lenis-prevent
          className="lg:hidden bg-[#090708] border-b border-[rgba(246,240,235,0.12)] px-4 pt-3 pb-6 max-h-[85vh] overflow-y-auto space-y-3 shadow-2xl"
        >
          <div className="space-y-1">
            {/* Services Accordion */}
            <div className="border-b border-[rgba(246,240,235,0.06)] pb-1">
              <div className="flex items-center justify-between py-2">
                <Link
                  href="/services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-semibold text-[#F6F0EB] hover:text-white flex items-center gap-2"
                >
                  <Layers className="w-4 h-4 text-[#71334B]" />
                  <span>Services</span>
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    setMobileServicesExpanded(!mobileServicesExpanded)
                  }
                  className="p-2 text-[#B8ADB2]"
                  aria-label="Toggle Services sub-menu"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileServicesExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              {mobileServicesExpanded && (
                <div className="pl-6 pb-2 space-y-2">
                  {SERVICE_ITEMS.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block text-xs text-[#B8ADB2] hover:text-[#F6F0EB] py-1"
                    >
                      <div className="font-medium text-[#F6F0EB]">
                        {item.name}
                      </div>
                      <div className="text-[10px] text-neutral-400">
                        {item.description}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {DIRECT_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-semibold text-[#F6F0EB] hover:text-white py-2.5 border-b border-[rgba(246,240,235,0.06)]"
              >
                {link.title}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-semibold text-[#F6F0EB] hover:text-white py-2.5"
            >
              Contact
            </Link>
          </div>

          <div className="pt-4">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-shine w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#F6F0EB] bg-[#492332] rounded-xl"
            >
              <span>Grow Your Brand</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
