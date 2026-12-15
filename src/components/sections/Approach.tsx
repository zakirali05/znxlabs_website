"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Compass,
  Palette,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { motion, AnimatePresence } from "framer-motion";

interface Milestone {
  step: string;
  name: string;
  focus: string;
  tagline: string;
  description: string;
  concreteDeliverables: string[];
  icon: React.ElementType;
}

const MILESTONES: Milestone[] = [
  {
    step: "01",
    name: "Brand & Store Audit",
    focus: "Positioning & Economics",
    tagline:
      "Uncover where your D2C funnel loses clicks, conversion rate, or creative momentum.",
    description:
      "We audit your packaging appeal, Shopify or custom store UX, unit economics, customer support tickets, and historical ad performance so every dollar goes toward the highest-impact lever.",
    concreteDeliverables: [
      "Storefront UX & Speed Audit",
      "Unit Economics & Target CAC Plan",
      "Unified 5-Pillar D2C Growth Roadmap",
    ],
    icon: Compass,
  },
  {
    step: "02",
    name: "Design & Storefront Build",
    focus: "Identity & Conversion",
    tagline:
      "Craft standout packaging, cohesive graphics, and fast Shopify or custom stores.",
    description:
      "Our designers and storefront developers refresh your visual identity, product packaging, and mobile-first product pages with native bundle upsells and airtight conversion tracking.",
    concreteDeliverables: [
      "Packaging Dielines & Brand Guidelines",
      "Custom Next.js or Shopify 2.0 Storefront",
      "Meta CAPI, Pixel & GA4 Event Wiring",
    ],
    icon: Palette,
  },
  {
    step: "03",
    name: "AI Care & UGC Engine",
    focus: "Automation & Creatives",
    tagline:
      "Launch 24/7 AI customer care alongside scroll-stopping AI UGC image & video ads.",
    description:
      "We deploy a brand-voiced AI customer care chatbot tied to your live order status while our creative studio produces AI lifestyle scenes, UGC video hooks, and edited ad batches.",
    concreteDeliverables: [
      "Grounded Storefront & Order AI Chatbot",
      "AI Lifestyle Photography & Static Ads",
      "Edited Direct-Response Video Hooks",
    ],
    icon: Bot,
  },
  {
    step: "04",
    name: "Meta & Google Scaling",
    focus: "Acquisition & ROAS",
    tagline:
      "Scale winning ad angles across Meta and Google Ads while protecting margin.",
    description:
      "We run structured prospecting, Shopping/PMax, and retargeting campaigns fed directly by our creative engine—monitoring blended MER and customer feedback weekly.",
    concreteDeliverables: [
      "Structured Meta & Google Ad Campaigns",
      "Weekly Creative Testing & Video Iterations",
      "Transparent Revenue, MER & CAC Reporting",
    ],
    icon: TrendingUp,
  },
];

export function Approach() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeMilestone = MILESTONES[activeStepIndex];

  return (
    <section
      id="how-we-work"
      className="relative py-24 lg:py-32 bg-[#0c090a] border-b border-[rgba(246,240,235,0.08)] overflow-hidden"
    >
      {/* Background ambient glow */}
      <div
        className="absolute top-1/2 left-1/3 w-[550px] h-[350px] bg-[#492332]/15 blur-[170px] pointer-events-none rounded-full"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <MotionReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[rgba(246,240,235,0.1)] bg-[rgba(246,240,235,0.02)] mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#71334B]" />
                <span className="text-[11px] font-mono tracking-widest text-[#B8ADB2] uppercase">
                  Our Process
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F6F0EB] leading-[1.12]">
                Four coordinated stages from brand concept to scalable{" "}
                <span className="relative inline-block whitespace-nowrap align-baseline px-1 mx-0.5">
                  <span className="font-lobster font-normal text-[1.12em] tracking-normal text-[#d6acc1] inline-block select-none not-italic drop-shadow-sm">
                    revenue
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
                Engage us for a single capability or our full 5-pillar D2C partnership. Every milestone has clear deliverables, realistic timelines, and direct accountability.
              </p>
            </div>

            <div className="shrink-0">
              <MagneticButton
                href="/how-we-work"
                variant="secondary"
                className="text-xs py-2.5 px-4"
              >
                <span>View Full Process Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </MagneticButton>
            </div>
          </div>
        </MotionReveal>

        {/* Interactive Milestone Selector */}
        <MotionReveal delay={0.1}>
          <div className="relative mb-10">
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-[rgba(246,240,235,0.08)] -translate-y-1/2 z-0" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
              {MILESTONES.map((m, idx) => {
                const isSelected = activeStepIndex === idx;
                const Icon = m.icon;

                return (
                  <button
                    key={m.step}
                    type="button"
                    onClick={() => setActiveStepIndex(idx)}
                    className={`text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? "bg-[#191316] border-[#71334B] shadow-xl shadow-[#492332]/30 scale-[1.02]"
                        : "bg-[#110D0F] border-[rgba(246,240,235,0.08)] hover:border-[rgba(246,240,235,0.2)] hover:bg-[#140F11]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between pb-3 border-b border-[rgba(246,240,235,0.06)] mb-3">
                        <span
                          className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${
                            isSelected
                              ? "bg-[#492332] text-[#F6F0EB] border border-[#71334B]"
                              : "bg-[rgba(246,240,235,0.04)] text-[#B8ADB2]"
                          }`}
                        >
                          Step {m.step}
                        </span>
                        <span className="text-[10px] font-mono text-[#d6acc1]">
                          {m.focus}
                        </span>
                      </div>

                      <h3 className="text-sm font-bold text-[#F6F0EB] tracking-tight">
                        {m.name}
                      </h3>
                    </div>

                    <div className="mt-4 flex items-center justify-between text-[11px] font-mono">
                      <span
                        className={
                          isSelected ? "text-[#F6F0EB]" : "text-neutral-500"
                        }
                      >
                        {isSelected ? "Active Step" : "View Step"}
                      </span>
                      <Icon
                        className={`w-4 h-4 ${
                          isSelected ? "text-[#71334B]" : "text-neutral-600"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </MotionReveal>

        {/* Dynamic Detail Card */}
        <MotionReveal delay={0.2}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMilestone.step}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard
                className="p-8 sm:p-12 border border-[#71334B] bg-[#492332] shadow-2xl shadow-[#492332]/35"
                spotlightColor="rgba(214, 172, 193, 0.25)"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-[#F6F0EB] bg-black/25 px-3 py-1 rounded-full border border-white/15">
                        Step {activeMilestone.step} • {activeMilestone.focus}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-[#F6F0EB] tracking-tight">
                      {activeMilestone.tagline}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#F6F0EB]/85 leading-relaxed">
                      {activeMilestone.description}
                    </p>
                  </div>

                  <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-black/25 border border-white/10 shadow-xl space-y-4 backdrop-blur-sm">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#d6acc1] font-bold block">
                      Key Deliverables At This Stage
                    </span>

                    <ul className="space-y-3 text-xs text-[#F6F0EB]">
                      {activeMilestone.concreteDeliverables.map((del, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#d6acc1] shrink-0 mt-0.5" />
                          <span className="font-medium text-[#F6F0EB]">
                            {del}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          </AnimatePresence>
        </MotionReveal>

        {/* Zero Disruption Guarantee */}
        <MotionReveal delay={0.3}>
          <div className="mt-10 p-5 rounded-2xl bg-[rgba(246,240,235,0.02)] border border-[rgba(246,240,235,0.06)] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs sm:text-sm text-[#F6F0EB]">
              <ShieldCheck className="w-5 h-5 text-[#71334B] shrink-0" />
              <span>
                <strong>Safe Rollout Guarantee:</strong> Storefront updates, AI chatbots, and ad tests launch in staged rollouts without interrupting live checkout revenue.
              </span>
            </div>

            <MagneticButton
              href="/contact"
              variant="primary"
              className="shrink-0 text-xs py-2 px-4"
            >
              <span>Book a D2C Strategy Call</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </MagneticButton>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
