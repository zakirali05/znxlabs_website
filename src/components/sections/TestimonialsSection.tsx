"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function TestimonialsSection() {
  const testimonials = [
    {
      quote:
        "ZNX Labs brought clarity to our storefront rebuild from day one. Their design sensibility and fast execution elevated how shoppers experience our products on mobile, and communication was clear at every step.",
      author: "Pradip Parmar",
      role: "Founder",
      company: "Consumer Brand Partner",
    },
    {
      quote:
        "Having packaging design, our Shopify store improvements, and AI UGC ad creatives handled by one team made a night-and-day difference. Instead of chasing three freelancers, weekly ad batches went live on time and aligned smoothly with our product pages.",
      author: "Aarav Mehta",
      role: "Co-Founder",
      company: "D2C Personal Care Brand",
    },
    {
      quote:
        "Before ZNX Labs, our small team spent hours every morning answering basic sizing and tracking questions by hand. Their AI customer care chatbot now handles routine order lookups cleanly and escalates anything nuanced straight to us.",
      author: "Nadia Kapoor",
      role: "Head of Operations",
      company: "D2C Wellness & Lifestyle Store",
    },
  ];

  return (
    <section
      id="testimonials"
      className="relative py-24 lg:py-32 bg-[#090708] border-b border-[rgba(246,240,235,0.08)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <MotionReveal>
          <div className="max-w-3xl mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[rgba(246,240,235,0.1)] bg-[rgba(246,240,235,0.02)] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#71334B]" />
              <span className="text-[11px] font-mono tracking-widest text-[#B8ADB2] uppercase">
                Client Feedback
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F6F0EB] leading-[1.12]">
              What D2C founders say about partnering with{" "}
              <span className="relative inline-block whitespace-nowrap align-baseline px-1 mx-0.5">
                <span className="font-lobster font-normal text-[1.12em] tracking-normal text-[#d6acc1] inline-block select-none not-italic drop-shadow-sm">
                  Us
                </span>
                <svg
                  viewBox="0 0 285 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute -bottom-1 sm:-bottom-2 md:-bottom-2.5 left-0 w-full h-[12px] sm:h-[15px] md:h-[18px] text-[#d6acc1] pointer-events-none overflow-visible"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M 5 14 C 70 8, 180 5, 280 7"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.1,
                      ease: [0.16, 1, 0.3, 1],
                      delay: 0.2,
                    }}
                  />
                </svg>
              </span>
              .
            </h2>

            <p className="mt-4 text-base sm:text-lg text-[#B8ADB2] font-normal leading-relaxed">
              Built around reliable execution across design, storefronts, AI support, creatives, and paid acquisition.
            </p>
          </div>
        </MotionReveal>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, idx) => (
            <MotionReveal key={t.author} delay={0.1 * idx}>
              <SpotlightCard className="p-8 sm:p-10 border border-[rgba(246,240,235,0.08)] bg-[#110D0F] h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-[#71334B]/50" />
                  </div>

                  <p className="text-sm sm:text-base text-[#F6F0EB] leading-relaxed italic mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[rgba(246,240,235,0.06)]">
                  <div className="font-bold text-sm text-[#F6F0EB]">
                    {t.author}
                  </div>
                  <div className="text-xs text-[#B8ADB2]">
                    {t.role},{" "}
                    <span className="text-[#d6acc1]">{t.company}</span>
                  </div>
                </div>
              </SpotlightCard>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
