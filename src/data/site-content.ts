export interface ServiceItem {
  slug: string;
  badgeLabel: string;
  shortTitle: string;
  title: string;
  tagline: string;
  heroDescription: string;
  businessProblem: string;
  ordinaryLanguageExplanation: string;
  useCases: { title: string; description: string }[];
  howItWorks: { step: string; title: string; description: string }[];
  integrationsAndCapabilities: string[];
  engagementProcess: string[];
  relatedServices: { title: string; href: string }[];
}

export interface D2CNicheItem {
  id: string;
  title: string;
  focus: string;
  description: string;
  tag: string;
}

/* =========================================================================
   5 CORE D2C SERVICES
   ========================================================================= */
export const D2C_SERVICES_DATA: ServiceItem[] = [
  {
    slug: "branding-graphic-design",
    badgeLabel: "Brand & Packaging Design",
    shortTitle: "Branding & Graphic Design",
    title: "Branding & Graphic Designing for D2C Brands",
    tagline:
      "Product design, packaging systems, and visual identity crafted to win clicks and unboxing loyalty.",
    heroDescription:
      "We build distinctive brand identities, tactile packaging designs, print-ready dielines, and high-impact graphic systems that make consumer products stand out in crowded feeds and on physical shelves.",
    businessProblem:
      "Many D2C products fail before their first repeat purchase because generic packaging, inconsistent social graphics, and forgettable brand visuals make them look indistinguishable from cheap marketplace alternatives.",
    ordinaryLanguageExplanation:
      "We turn your product into a recognizable consumer brand. From logo marks, typography, and color architecture to boxes, labels, pouches, and comparison graphics for your product pages, every visual asset is cohesive, print-ready, and built for conversion.",
    useCases: [
      {
        title: "Product & Packaging Design",
        description:
          "Print-ready boxes, jars, bottles, flexible pouches, mailer sleeves, and thank-you insert cards engineered around your SKU line.",
      },
      {
        title: "Complete Brand Identity Systems",
        description:
          "Logo suites, typography hierarchies, color palettes, tone guidelines, and graphic elements built for digital and physical consistency.",
      },
      {
        title: "High-Converting PDP & A+ Graphics",
        description:
          "Benefit callouts, ingredient breakdowns, how-to visuals, and comparison infographics designed to boost product page trust.",
      },
      {
        title: "Social & Paid Ad Design Systems",
        description:
          "Reusable Figma templates for launches, seasonal offers, email headers, and high-contrast feed statics.",
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Category & Shelf Audit",
        description:
          "Analyze category competitors, positioning gaps, target buyer demographics, and unboxing touchpoints.",
      },
      {
        step: "02",
        title: "Concept & Visual Direction",
        description:
          "Explore two to three distinct creative directions with moodboards, typography, and packaging mockups.",
      },
      {
        step: "03",
        title: "Packaging & Asset Production",
        description:
          "Build out complete identity guidelines, SKU variants, PDP infographics, and manufacturer-ready print dielines.",
      },
      {
        step: "04",
        title: "Handover & Press Check",
        description:
          "Deliver organized vector source files, Figma libraries, and CMYK/Pantone files verified for your printer.",
      },
    ],
    integrationsAndCapabilities: [
      "Custom Packaging & Dieline Artwork",
      "Full Brand Identity Guidelines",
      "3D Product Renders & Box Mockups",
      "PDP Infographics & Conversion Visuals",
      "Figma Design Systems & Brand Kits",
      "Print-Ready CMYK & Pantone Production Files",
    ],
    engagementProcess: [
      "Brand discovery call: Review product line, SKU formats, target audience, and margin goals.",
      "Creative direction & concept sprint: Align on logo, typography, and primary packaging style.",
      "Full SKU roll-out: Extend approved direction across packaging sizes, inserts, and digital graphics.",
      "Final asset handover: Complete source files in Figma, Illustrator, and press-ready PDF formats.",
    ],
    relatedServices: [
      {
        title: "E-Commerce Websites (Custom & Shopify)",
        href: "/services/ecommerce-website-development",
      },
      {
        title: "AI Image & Video UGC Creatives",
        href: "/services/ai-ugc-creatives",
      },
      {
        title: "Performance Marketing (Meta & Google)",
        href: "/services/performance-marketing",
      },
    ],
  },
  {
    slug: "ecommerce-website-development",
    badgeLabel: "Storefront Engineering",
    shortTitle: "E-Commerce Websites",
    title: "E-Commerce Website Development (Custom & Shopify)",
    tagline:
      "Fast, conversion-focused Shopify and custom web storefronts built to turn paid traffic into customers.",
    heroDescription:
      "Whether your D2C brand needs a bespoke Shopify storefront engineered for rapid merchandising or a custom headless Next.js store with unique configurators and bundles, we build storefronts designed for speed and average order value.",
    businessProblem:
      "Bloated off-the-shelf themes and stacked third-party apps slow down mobile page loads, increase bounce rates from paid ads, and leave money on the table through weak cart upsells and confusing navigation.",
    ordinaryLanguageExplanation:
      "Your website is where every Meta ad, Google click, and unboxing QR code lands. We design and engineer clean, fast-loading Shopify or custom storefronts with persuasive product pages, slide-out bundle carts, subscriptions, and analytics wired cleanly from day one.",
    useCases: [
      {
        title: "Bespoke Shopify & Shopify Plus Stores",
        description:
          "Clean Liquid architecture, custom sections, minimal app bloat, and fast merchandising workflows for your team.",
      },
      {
        title: "Custom Headless Next.js Storefronts",
        description:
          "Sub-second custom storefronts with interactive bundle builders, custom checkouts, and bespoke product configurators.",
      },
      {
        title: "High-Converting PDP & Cart CRO",
        description:
          "Sticky add-to-cart bars, tiered volume discounts, free-shipping progress bars, and smart complementary cross-sells.",
      },
      {
        title: "Subscriptions, Payments & Logistics Sync",
        description:
          "Seamless integration with Recharge/Skio, Razorpay, Stripe, Klaviyo, Meta CAPI, and courier tracking providers.",
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Store & Funnel Architecture",
        description:
          "Map collections, hero SKU flows, bundling logic, and mobile-first wireframes tailored to paid traffic.",
      },
      {
        step: "02",
        title: "Conversion UI/UX Design",
        description:
          "Design custom home, collection, product, and slide-cart experiences matching your brand identity.",
      },
      {
        step: "03",
        title: "Shopify or Custom Build",
        description:
          "Engineer modular Shopify 2.0 sections or a full-stack Next.js storefront without heavy third-party script drag.",
      },
      {
        step: "04",
        title: "QA, Tracking & Launch",
        description:
          "Verify mobile checkout flows, page speed, SEO schema, GA4 events, and Pixel/CAPI tracking prior to go-live.",
      },
    ],
    integrationsAndCapabilities: [
      "Shopify & Shopify Plus (Liquid / Hydrogen)",
      "Custom Headless Next.js & TypeScript Storefronts",
      "Slide-Out Upsell Carts & Tiered Bundles",
      "Klaviyo, Omnisend & Post-Purchase Flows",
      "Meta Conversions API (CAPI) & GA4 Ecommerce Events",
      "Stripe, Razorpay, Shop Pay & Multi-Currency",
    ],
    engagementProcess: [
      "Platform decision & audit: Recommend Shopify 2.0 vs custom headless architecture based on catalog and ops.",
      "UX & Figma design review: Approve desktop and mobile layouts for every core storefront template.",
      "Development & integrations: Build theme/custom code, configure apps, payments, and tax/shipping rules.",
      "Speed test, tracking QA & launch: Zero-downtime launch with team walkthrough and full code ownership.",
    ],
    relatedServices: [
      {
        title: "AI Customer Care Chatbot Service",
        href: "/services/ai-customer-care-chatbot",
      },
      {
        title: "Branding & Graphic Designing",
        href: "/services/branding-graphic-design",
      },
      {
        title: "Performance Marketing (Meta & Google)",
        href: "/services/performance-marketing",
      },
    ],
  },
  {
    slug: "ai-customer-care-chatbot",
    badgeLabel: "24/7 Buyer Support & WISMO",
    shortTitle: "AI Customer Care Chatbot",
    title: "AI Customer Care Chatbot Service for D2C",
    tagline:
      "Resolve order tracking, sizing, ingredient, and return questions instantly—without sacrificing brand tone.",
    heroDescription:
      "Deploy a tailored AI customer care assistant embedded right on your Shopify or custom storefront and WhatsApp. Trained strictly on your verified catalog and policies, it answers pre-purchase buyer questions and pulls live order status 24/7.",
    businessProblem:
      "Support teams spend most of their week answering repetitive 'Where is my order?', shade/size matching, and return policy questions, while shoppers abandon carts at night when nobody is online to clarify a simple product detail.",
    ordinaryLanguageExplanation:
      "Instead of a frustrating button tree that repeats generic links, your store gets a calm, helpful shopping and support assistant. It checks real-time shipment tracking from your store, answers product questions from your documentation, and hands off edge cases cleanly to human agents.",
    useCases: [
      {
        title: "Pre-Purchase Product Concierge",
        description:
          "Recommends products by skin type, size fit, use-case, or bundle savings directly inside the product browsing journey.",
      },
      {
        title: "Automated Order Tracking (WISMO)",
        description:
          "Verifies buyer email/order ID via live Shopify or store API to deliver instant carrier status and delivery ETAs.",
      },
      {
        title: "Returns, Exchanges & Policy Triage",
        description:
          "Guides customers cleanly through your exact exchange eligibility window and initiates requests for support sign-off.",
      },
      {
        title: "Omnichannel Web & WhatsApp Coverage",
        description:
          "Unified brand-voiced AI support across your storefront chat widget, WhatsApp, and helpdesk inbox.",
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Catalog & Policy Grounding",
        description:
          "Index verified product specs, FAQ rules, shipping SLAs, and your brand voice playbook.",
      },
      {
        step: "02",
        title: "Order API Connection",
        description:
          "Connect read-only order status, tracking links, and customer verification webhooks securely.",
      },
      {
        step: "03",
        title: "Guardrail & Boundary Rules",
        description:
          "Enforce strict rules preventing unauthorized refund promises or ungrounded product claims.",
      },
      {
        step: "04",
        title: "Seamless Human Escalation",
        description:
          "Route damaged items, VIP complaints, or policy exceptions to your human team with a complete chat summary.",
      },
    ],
    integrationsAndCapabilities: [
      "Shopify Admin & Storefront API Order Lookup",
      "Grounded Catalog & Policy Retrieval (RAG)",
      "Custom Brand-Styled Web Widget",
      "WhatsApp Business & Gorgias / Zendesk Handoff",
      "Strict Policy Guardrails & Refund Boundaries",
      "Support Deflection & Topic Analytics",
    ],
    engagementProcess: [
      "Support ticket audit: Review your top 50 recurring customer questions and return workflows.",
      "Knowledge & API setup: Ground the assistant in your approved catalog and connect live order lookup.",
      "Edge-case & tone testing: Test dozens of buyer scenarios before making the widget live.",
      "Go-live & weekly tuning: Monitor transcripts and expand helpful pre-purchase prompts.",
    ],
    relatedServices: [
      {
        title: "E-Commerce Websites (Custom & Shopify)",
        href: "/services/ecommerce-website-development",
      },
      {
        title: "Performance Marketing (Meta & Google)",
        href: "/services/performance-marketing",
      },
      {
        title: "AI Image & Video UGC Creatives",
        href: "/services/ai-ugc-creatives",
      },
    ],
  },
  {
    slug: "performance-marketing",
    badgeLabel: "Meta Ads & Google Ads",
    shortTitle: "Performance Marketing",
    title: "Performance Marketing (Meta Ads & Google Ads)",
    tagline:
      "Full-funnel paid social and high-intent search engineered around contribution margin and real MER.",
    heroDescription:
      "We structure, manage, and scale Meta Ads and Google Ads campaigns for D2C brands with clean conversion tracking, disciplined creative testing, and landing-page alignment built around profitable unit economics.",
    businessProblem:
      "Too many brands burn ad budget boosting random posts or letting fragmented media buyers scale vanity platform ROAS while Shopify net contribution margin stays flat.",
    ordinaryLanguageExplanation:
      "We manage your Meta (Facebook & Instagram) and Google Ads (Shopping, Performance Max, Search, and YouTube) alongside your creatives and landing pages. Every campaign is audited against true backend store revenue, customer acquisition cost (CAC), and profitable scale.",
    useCases: [
      {
        title: "Meta Ads Full-Funnel Scaling",
        description:
          "Structured prospecting, dynamic product retargeting (DPA), and disciplined creative testing frameworks for Instagram and Facebook.",
      },
      {
        title: "Google Shopping & Performance Max",
        description:
          "Clean Merchant Center product feeds, segmented PMax asset groups, high-intent brand protection, and non-brand search capture.",
      },
      {
        title: "Server-Side Attribution & CAPI Setup",
        description:
          "Accurate event deduplication across Meta Conversions API, Google Enhanced Conversions, and UTM hygiene.",
      },
      {
        title: "Offer & Landing Page Alignment",
        description:
          "Align ad hooks directly with dedicated advertorials, bundle offers, or collection landing pages to lift click-to-purchase rate.",
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Unit Economics & Pixel Audit",
        description:
          "Establish break-even ROAS targets from AOV and COGS while verifying CAPI and Google tag accuracy.",
      },
      {
        step: "02",
        title: "Account & Feed Structuring",
        description:
          "Clean up campaign fragmentation, optimize Google Shopping titles/images, and separate testing from scaling.",
      },
      {
        step: "03",
        title: "Creative-Led Iteration",
        description:
          "Rotate fresh UGC hooks, static comparison ads, and offer angles weekly inside controlled testing environments.",
      },
      {
        step: "04",
        title: "Margin-First Scaling",
        description:
          "Gradually scale winning concepts while watching blended MER, new-customer percentage, and inventory velocity.",
      },
    ],
    integrationsAndCapabilities: [
      "Meta Ads Manager (FB / IG / Advantage+)",
      "Google Ads (Shopping, Search, PMax, YouTube)",
      "Google Merchant Center Feed Optimization",
      "Meta CAPI & Google Enhanced Conversions",
      "Contribution Margin & MER Reporting",
      "Tight Feedback Loop with Creative Production",
    ],
    engagementProcess: [
      "Ad account, tracking & unit economics audit: Establish clear CAC ceilings and profitable ROAS floors.",
      "Tracking & Merchant feed repair: Ensure clean event signals across Meta and Google.",
      "Campaign launch & structured testing cadence: Launch core prospecting, search, and retargeting.",
      "Weekly reporting & scaling reviews: Clear dashboards showing spend, store revenue, CAC, and next creative tests.",
    ],
    relatedServices: [
      {
        title: "AI Image & Video UGC Ad Creatives",
        href: "/services/ai-ugc-creatives",
      },
      {
        title: "E-Commerce Websites (Custom & Shopify)",
        href: "/services/ecommerce-website-development",
      },
      {
        title: "Branding & Graphic Designing",
        href: "/services/branding-graphic-design",
      },
    ],
  },
  {
    slug: "ai-ugc-creatives",
    badgeLabel: "Ad Creatives & Video Editing",
    shortTitle: "AI Image & Video UGC",
    title: "AI Image & Video UGC Ad Creatives (+ Video Editing)",
    tagline:
      "High-velocity AI product visuals, UGC-style video ads, and sharp direct-response editing built to stop the scroll.",
    heroDescription:
      "Creative is the primary targeting lever on Meta and TikTok/Reels today. We produce AI-enhanced studio & lifestyle imagery, UGC-style video ad variations, and crisp performance video edits so your ad accounts never stall from creative fatigue.",
    businessProblem:
      "Waiting 4 weeks and spending thousands per traditional creator shoot leaves your paid media buyer starving for fresh hooks—causing CPAs to spike every time an existing ad wears out.",
    ordinaryLanguageExplanation:
      "We combine modern AI visual generation, realistic product compositing, UGC-style pacing, and hands-on video editing into one creative engine. Whether you have raw founder footage that needs tight direct-response editing or need brand-new lifestyle scenes and video variations from product photos, we deliver ad-ready batches fast.",
    useCases: [
      {
        title: "AI Product & Lifestyle Photography",
        description:
          "Transform clean studio packshots into editorial bathroom, kitchen, outdoor, or seasonal ad scenes in hours instead of weeks.",
      },
      {
        title: "AI Video & UGC-Style Ad Variations",
        description:
          "Rapid hook variations, problem-agitate-solve scripts, and engaging visual demonstrations tailored to cold audiences.",
      },
      {
        title: "Direct-Response Video Editing",
        description:
          "Dynamic cuts, kinetic captions, before/after callouts, sound design, and B-roll pacing engineered to hold 3-second and 50% retention.",
      },
      {
        title: "Static Comparison & Offer Graphics",
        description:
          "Us-vs-Them charts, founder notes, review overlays, and carousel statics proven to convert high-intent Meta shoppers.",
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Hook & Angle Scripting",
        description:
          "Mine customer reviews, support questions, and competitor gaps to script distinct buying angles.",
      },
      {
        step: "02",
        title: "AI Asset & Scene Generation",
        description:
          "Composite your real product cleanly into authentic lifestyle visuals and dynamic motion sequences.",
      },
      {
        step: "03",
        title: "Retention-Focused Editing",
        description:
          "Cut rapid 3-second visual hooks, punchy captions, social-native pacing, and clear offer CTAs.",
      },
      {
        step: "04",
        title: "Multi-Hook Batch Delivery",
        description:
          "Export ad-ready variations (9:16 Reels/Shorts, 4:5 Feed, 1:1) ready to drop straight into Meta & Google campaigns.",
      },
    ],
    integrationsAndCapabilities: [
      "Realistic AI Product Compositing & Scenes",
      "Direct-Response UGC Video Editing",
      "Multiple 3-Second Hook Variations per Concept",
      "High-Converting Static Ad Frameworks",
      "9:16 Vertical, 4:5 Feed & 1:1 Aspect Formatting",
      "Direct Handoff to Performance Ad Testing",
    ],
    engagementProcess: [
      "Brand & raw asset intake: Collect existing product photos, label renders, brand kit, and any raw video clips.",
      "Creative angle roadmap: Map 3–5 psychological hooks targeting distinct customer objections.",
      "Batch production & editing: Produce coordinated static images, AI lifestyle scenes, and edited UGC video ads.",
      "Review, iterate & scale winners: Analyze ad thumb-stop and hold rates to double down on top hooks.",
    ],
    relatedServices: [
      {
        title: "Performance Marketing (Meta & Google)",
        href: "/services/performance-marketing",
      },
      {
        title: "Branding & Graphic Designing",
        href: "/services/branding-graphic-design",
      },
      {
        title: "E-Commerce Websites (Custom & Shopify)",
        href: "/services/ecommerce-website-development",
      },
    ],
  },
];

/* =========================================================================
   9 D2C SUB-NICHES WE SCALE
   ========================================================================= */
export const D2C_NICHES_DATA: D2CNicheItem[] = [
  {
    id: "beauty-skincare",
    title: "Beauty & Skincare",
    focus: "Regime Quizzes, Shade AI & Visual Trust",
    description:
      "Clean packaging systems, ingredient-focused product pages, AI routine advisors, and high-retention UGC video ads engineered for recurring replenishment.",
    tag: "High Repeat LTV",
  },
  {
    id: "health-supplements",
    title: "Health & Supplements",
    focus: "Subscribe & Save + Trust Infographics",
    description:
      "Supplement label systems, benefit-driven Shopify bundles, policy-safe AI Q&A chatbots, and Meta/Google acquisition funnels built for subscription retention.",
    tag: "Subscription Growth",
  },
  {
    id: "fashion-apparel",
    title: "Fashion & Apparel",
    focus: "Editorial Lookbooks, Fit AI & Dynamic Ads",
    description:
      "High-speed visual storefronts, automated size and exchange support via AI chat, seasonal AI lookbook imagery, and Advantage+ dynamic product campaigns.",
    tag: "Visual Merchandising",
  },
  {
    id: "food-beverage",
    title: "Food & Beverage",
    focus: "Vibrant Packaging, Variety Packs & Trials",
    description:
      "Shelf-ready pouch and box design, custom variety-pack bundle builders, impulse-friendly trial offers, and scroll-stopping taste/unboxing video creatives.",
    tag: "Bundle Conversion",
  },
  {
    id: "home-lifestyle",
    title: "Home & Lifestyle",
    focus: "Custom Configurators & High-AOV CRO",
    description:
      "Tactile brand identities, interior AI product scenes, fast Shopify or custom Next.js storefronts, and Google Shopping optimization for considered purchases.",
    tag: "High-AOV Funnels",
  },
  {
    id: "consumer-electronics",
    title: "Consumer Electronics",
    focus: "Feature Storytelling & Spec Support",
    description:
      "Technical comparison graphics, interactive product feature showcases, 24/7 AI troubleshooting & compatibility bots, and high-intent Google Search campaigns.",
    tag: "Spec & Trust",
  },
  {
    id: "personal-care",
    title: "Personal Care & Grooming",
    focus: "Minimalist Design & Refill Systems",
    description:
      "Refill-ready packaging identities, frictionless mobile checkout flows, AI replenishment reminders, and direct-response Meta video hooks that convert cold buyers.",
    tag: "Daily Essentials",
  },
  {
    id: "jewelry-accessories",
    title: "Jewelry & Accessories",
    focus: "Luxury Identity & Gift Packaging",
    description:
      "Refined unboxing aesthetics, macro AI product photography, gift-ready cart upsells, concierge AI gifting chat, and precision retargeting on Meta.",
    tag: "Premium Positioning",
  },
  {
    id: "pet-care",
    title: "Pet Care & Nutrition",
    focus: "Heartfelt UGC & Auto-Ship Portals",
    description:
      "Playful yet trustworthy branding, breed/weight personalization on custom stores, AI care Q&A, and community-driven video creatives that lower acquisition cost.",
    tag: "Recurring Loyalty",
  },
];

export function getD2CServiceBySlug(slug: string): ServiceItem | undefined {
  return D2C_SERVICES_DATA.find((service) => service.slug === slug);
}
