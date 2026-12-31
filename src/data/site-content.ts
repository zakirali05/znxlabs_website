export interface ServiceUseCase {
  title: string;
  industry: string;
  description: string;
}

export interface ServiceStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  badgeLabel: string;
  shortTitle: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  tagline: string;
  heroDescription: string;
  problem: string;
  whatWeBuild: string;
  useCases: [ServiceUseCase, ServiceUseCase, ServiceUseCase];
  toolsConnected: string[];
  steps: ServiceStep[];
  expectedTimeline: string;
  faqs: ServiceFAQ[];
  relatedServices: { title: string; href: string }[];
}

export interface IndustryItem {
  id: string;
  title: string;
  focus: string;
  description: string;
  tag: string;
  recommendedServiceHref: string;
  recommendedServiceLabel: string;
}

/* =========================================================================
   8 CORE AI AUTOMATION SERVICES
   ========================================================================= */
export const SERVICES_DATA: ServiceItem[] = [
  {
    slug: "ai-chatbots-whatsapp-automation",
    badgeLabel: "Messaging & Customer Replies",
    shortTitle: "AI Chatbots & WhatsApp Automation",
    title: "AI Chatbots and WhatsApp Automation",
    seoTitle:
      "AI Chatbots and WhatsApp Automation for Businesses | ZNX Labs India",
    metaDescription:
      "Reply to customer queries on WhatsApp and your website 24/7. Automate lead qualification, appointment booking, and order updates without changing how your team works.",
    tagline:
      "Reply to customer inquiries on WhatsApp and your website in seconds, day or night.",
    heroDescription:
      "When prospects message your business on WhatsApp or your website after office hours, slow replies cost you orders. We build practical AI chatbots connected to your business data, booking calendar, and CRM so customers get clear answers and your staff handles only real escalations.",
    problem:
      "Your team spends hours every day answering the same pricing, availability, location, and status questions on WhatsApp and website chat. Leads go cold when nobody is online to reply within minutes.",
    whatWeBuild:
      "We build official WhatsApp Business API assistants and website chat widgets trained strictly on your approved brochures, price lists, FAQs, and rules. When a customer asks a question, wants to book a visit, or needs an order update, the assistant replies clearly and logs details straight into your CRM or Google Sheet.",
    useCases: [
      {
        title: "Real Estate Inquiry & Site-Visit Booking",
        industry: "Real Estate",
        description:
          "Greets property leads from ads on WhatsApp, shares floor plans and brochure PDFs, checks budget fit, and books confirmed site visits.",
      },
      {
        title: "Clinic Appointment & Report Assistance",
        industry: "Healthcare",
        description:
          "Lets patients book or reschedule doctor slots, check clinic timings, and get answers on preparation rules without blocking your reception desk.",
      },
      {
        title: "Dealer Stock, Price & Order Updates",
        industry: "Manufacturing & Retail",
        description:
          "Allows distributors or retail buyers to ask product availability, request quotations, and check dispatch tracking over WhatsApp.",
      },
    ],
    toolsConnected: [
      "WhatsApp Business API",
      "Website Chat Widget",
      "Zoho CRM & LeadSquared",
      "Google Sheets & Calendar",
      "Shopify & WooCommerce",
      "ERP / Order Status APIs",
    ],
    steps: [
      {
        step: "01",
        title: "Review Your Common Chats",
        description:
          "We collect your top customer questions, brochures, pricing sheets, and handoff rules.",
      },
      {
        step: "02",
        title: "Build & Connect to Tools",
        description:
          "We connect the WhatsApp Business API or web widget to your approved knowledge base and CRM or sheet.",
      },
      {
        step: "03",
        title: "Test Guardrails & Tone",
        description:
          "Your managers test edge cases to ensure replies stay polite, accurate, and escalate cleanly to staff.",
      },
      {
        step: "04",
        title: "Go Live & Monitor",
        description:
          "We launch smoothly and review early conversations with your team so nothing slips through.",
      },
    ],
    expectedTimeline:
      "Confirmed during your Free Automation Audit based on WhatsApp Business API verification status, the number of languages needed, and whether live CRM or inventory lookups are required.",
    faqs: [
      {
        question: "Will the bot guess answers or promise wrong discounts?",
        answer:
          "No. We lock the assistant strictly to your approved documents and pricing rules. If a customer asks something outside those documents, it politely hands the chat to your team.",
      },
      {
        question: "Do we need a separate phone number for WhatsApp automation?",
        answer:
          "Official WhatsApp Business API works best on a dedicated business number so automation never conflicts with personal chats on mobile. We guide you through setup step by step.",
      },
      {
        question: "Can our staff still jump into any WhatsApp conversation?",
        answer:
          "Yes. Your team keeps a shared inbox view and can take over any chat with one click whenever human judgment is needed.",
      },
      {
        question: "Does it work in simple English or regional queries?",
        answer:
          "Yes. We configure language handling according to how your customers naturally message you, and test it on real phrasing before launch.",
      },
    ],
    relatedServices: [
      {
        title: "Sales and Lead Follow-up Automation",
        href: "/services/sales-lead-follow-up-automation",
      },
      {
        title: "AI Voice Agents",
        href: "/services/ai-voice-agents",
      },
      {
        title: "Business Workflow Automation",
        href: "/services/business-workflow-automation",
      },
    ],
  },
  {
    slug: "ai-voice-agents",
    badgeLabel: "Inbound & Outbound Calls",
    shortTitle: "AI Voice Agents",
    title: "AI Voice Agents",
    seoTitle:
      "AI Voice Agents for Business Calls & Follow-Ups | ZNX Labs India",
    metaDescription:
      "Answer missed customer calls, confirm appointments, qualify inquiries, and run polite follow-up calls automatically with custom AI voice agents.",
    tagline:
      "Never miss an incoming business call or leave new inquiries waiting for a callback.",
    heroDescription:
      "Many Indian businesses lose qualified inquiries simply because reception lines are busy or calls arrive after 7 PM. Our AI voice agents speak naturally, capture caller details, book appointments, and update your CRM automatically.",
    problem:
      "Sales and front-desk teams struggle to call every new lead within five minutes and cannot attend every incoming call during peak hours, resulting in lost bookings and frustrated callers.",
    whatWeBuild:
      "We set up inbound reception voice agents and outbound follow-up voice assistants connected to your telephony provider, booking calendar, and CRM. Every call creates a clean transcript, summary, and next action in your system.",
    useCases: [
      {
        title: "Admissions & Counselling Inquiry Callbacks",
        industry: "Education",
        description:
          "Calls new student inquiries minutes after form submission, answers basic course and fee questions, and books a counsellor call.",
      },
      {
        title: "After-Hours Reception & Appointment Booking",
        industry: "Healthcare",
        description:
          "Answers clinic calls after hours, confirms patient appointment reminders, and passes urgent queries to on-call staff.",
      },
      {
        title: "Site-Visit Confirmation & Feedback Calls",
        industry: "Real Estate",
        description:
          "Calls scheduled buyers the morning of their property visit to confirm attendance, share directions on WhatsApp, or reschedule cleanly.",
      },
    ],
    toolsConnected: [
      "Exotel & Indian SIP Telephony",
      "Twilio & Cloud Calling APIs",
      "Zoho CRM, HubSpot & Sheets",
      "WhatsApp Post-Call Summaries",
      "Google & Outlook Calendars",
    ],
    steps: [
      {
        step: "01",
        title: "Map Your Call Script",
        description:
          "We review your real customer calls to design natural greetings, key questions, and clear call outcomes.",
      },
      {
        step: "02",
        title: "Connect Telephony & CRM",
        description:
          "We link the voice agent to your cloud number, calendar slots, and CRM or WhatsApp trigger.",
      },
      {
        step: "03",
        title: "Voice & Accent Testing",
        description:
          "Your team tests real call scenarios, background noise handling, and smooth live-agent transfer.",
      },
      {
        step: "04",
        title: "Controlled Launch",
        description:
          "Start with overflow or reminder calls first, inspect call transcripts daily, and expand once verified.",
      },
    ],
    expectedTimeline:
      "Scoped after your Free Automation Audit depending on cloud telephony setup, call volume, language requirements, and CRM integration depth.",
    faqs: [
      {
        question: "What happens if a caller wants to speak to a human manager?",
        answer:
          "We configure instant warm call transfer so the AI voice agent forwards the call directly to your staff number whenever requested or when a complex question arises.",
      },
      {
        question: "Can it update our CRM or send a WhatsApp message after the call?",
        answer:
          "Yes. Right after the call ends, the system logs a structured summary into your CRM or Google Sheet and can send confirmation details on WhatsApp.",
      },
      {
        question: "Should AI voice replace our full sales team?",
        answer:
          "No. AI voice works best for first-response callbacks, appointment reminders, and basic qualification, freeing your experienced staff to close warm buyers.",
      },
      {
        question: "Can we listen to recordings and transcripts?",
        answer:
          "Yes. Every automated call produces both an audio recording and a readable transcript for full oversight.",
      },
    ],
    relatedServices: [
      {
        title: "Sales and Lead Follow-up Automation",
        href: "/services/sales-lead-follow-up-automation",
      },
      {
        title: "AI Chatbots and WhatsApp Automation",
        href: "/services/ai-chatbots-whatsapp-automation",
      },
      {
        title: "AI Consulting and Automation Audit",
        href: "/services/ai-consulting-automation-audit",
      },
    ],
  },
  {
    slug: "business-workflow-automation",
    badgeLabel: "Daily Operations & Sync",
    shortTitle: "Business Workflow Automation",
    title: "Business Workflow Automation",
    seoTitle:
      "Business Workflow Automation Services in India | ZNX Labs",
    metaDescription:
      "Connect your CRM, spreadsheets, accounting, email, and WhatsApp so routine tasks happen automatically without copy-pasting or missed handoffs.",
    tagline:
      "Stop wasting staff hours moving updates between WhatsApp, Excel, email, and billing software.",
    heroDescription:
      "Growing teams often run on dozens of manual handoffs: copying new inquiries into sheets, creating tasks by hand, chasing approvals on WhatsApp, and preparing Friday status updates. We automate those daily sequences reliably.",
    problem:
      "Important updates sit trapped in individual WhatsApp chats, emails, and Excel files. Managers lose visibility into pending orders, approvals stall, and teams spend hours doing copy-paste reporting.",
    whatWeBuild:
      "We connect the tools your office already uses (CRM, Google Workspace, Microsoft 365, Tally, Shopify, email, and WhatsApp) into reliable automated workflows with error alerts and human approval checkpoints where money or compliance is involved.",
    useCases: [
      {
        title: "Order Approval, Dispatch & Billing Notifications",
        industry: "Manufacturing",
        description:
          "Automatically creates production/dispatch alerts when a sales order is approved and notifies the dealer on WhatsApp once shipped.",
      },
      {
        title: "Multi-Platform Shipment & Delivery Alerts",
        industry: "Logistics",
        description:
          "Syncs courier and fleet status updates straight to internal ops sheets and sends proactive arrival alerts to clients.",
      },
      {
        title: "Client Onboarding & Document Checklists",
        industry: "Professional Services",
        description:
          "When a new client signs or pays, automatically creates their folder structure, assigns team tasks, and sends a clean document checklist.",
      },
    ],
    toolsConnected: [
      "Google Workspace & Sheets",
      "Microsoft 365 & Outlook",
      "Zoho, Tally & ERPNext",
      "WhatsApp Business & Slack",
      "n8n, Make & Custom APIs",
      "Razorpay & Billing Portals",
    ],
    steps: [
      {
        step: "01",
        title: "Map Your Current Steps",
        description:
          "We watch how a task actually moves from Person A to Person B inside your business today.",
      },
      {
        step: "02",
        title: "Simplify Before Automating",
        description:
          "We clean up duplicate steps and set clear approval points before writing a single workflow.",
      },
      {
        step: "03",
        title: "Connect & Error-Proof",
        description:
          "We build automated connections with retry logic and alert notifications if an external tool goes offline.",
      },
      {
        step: "04",
        title: "Train Your Managers",
        description:
          "We hand over clean documentation and walk your staff through how to monitor or pause any workflow.",
      },
    ],
    expectedTimeline:
      "Confirmed during your Free Automation Audit based on how many software tools need connecting and whether any legacy system requires custom API work.",
    faqs: [
      {
        question: "Do we have to stop using Excel, Tally, or our current software?",
        answer:
          "No. Our goal is to connect the software your team already knows so they keep working comfortably while manual copy-pasting disappears.",
      },
      {
        question: "What happens if one external app has temporary downtime?",
        answer:
          "We build retry checks and instant failure notifications so tasks never silently vanish without someone knowing.",
      },
      {
        question: "Can workflows wait for manager approval before sending anything?",
        answer:
          "Yes. For invoices, quotes, or high-value actions, we add simple one-click email or WhatsApp approvals before the final step runs.",
      },
      {
        question: "Who owns the workflows after setup?",
        answer:
          "Your company owns every workflow, integration script, and account connection set up for your operations.",
      },
    ],
    relatedServices: [
      {
        title: "Document and Data Entry Automation",
        href: "/services/document-data-entry-automation",
      },
      {
        title: "Custom AI Software and Integrations",
        href: "/services/custom-ai-software-integrations",
      },
      {
        title: "AI Consulting and Automation Audit",
        href: "/services/ai-consulting-automation-audit",
      },
    ],
  },
  {
    slug: "sales-lead-follow-up-automation",
    badgeLabel: "Pipeline & Revenue Follow-Up",
    shortTitle: "Sales & Lead Follow-up Automation",
    title: "Sales and Lead Follow-up Automation",
    seoTitle:
      "Sales and Lead Follow-up Automation Agency India | ZNX Labs",
    metaDescription:
      "Capture leads from ads, IndiaMART, website forms, and WhatsApp in one place. Trigger instant personalized replies and timely follow-up reminders.",
    tagline:
      "Respond to every inquiry automatically and make sure no quotation or lead gets forgotten.",
    heroDescription:
      "Businesses spend lakhs generating inquiries from Google, Meta, Justdial, IndiaMART, and referrals, yet many leads never get a second follow-up. We build clean lead capture and follow-up systems that keep every prospect engaged until your sales team closes the deal.",
    problem:
      "Leads arrive scattered across spreadsheets, ad panels, and staff phones. Without immediate response and structured day-2, day-5, and day-10 follow-ups, buyers pick whichever competitor called them back first.",
    whatWeBuild:
      "We unify every lead source into your CRM or Google Sheet, send instant tailored WhatsApp/email replies with brochures or calendars, assign the lead to the right salesperson by city or product line, and run polite follow-ups when a quote sits unanswered.",
    useCases: [
      {
        title: "Property Portal & Ad Lead Nurturing",
        industry: "Real Estate",
        description:
          "Collects leads from portals and ads, sends project brochures immediately on WhatsApp, and reminds sales reps before every scheduled call.",
      },
      {
        title: "B2B Trade Portal Inquiry Routing",
        industry: "Manufacturing",
        description:
          "Captures bulk product inquiries from B2B portals, sends company catalogs automatically, and routes regional leads to the assigned dealer or manager.",
      },
      {
        title: "Course & Batch Enrollment Follow-Ups",
        industry: "Education",
        description:
          "Sends syllabus details, fee schedules, and helpful counseling reminders to interested students and parents without manual Excel tracking.",
      },
    ],
    toolsConnected: [
      "Meta Lead Ads & Google Ads",
      "IndiaMART & Property Portals",
      "WhatsApp Business API",
      "Zoho CRM, LeadSquared & HubSpot",
      "Gmail, Outlook & Cal.com",
      "Google Sheets Lead Trackers",
    ],
    steps: [
      {
        step: "01",
        title: "Audit Lead Leakage",
        description:
          "We trace every inquiry channel you use today to find where responses are delayed or dropped.",
      },
      {
        step: "02",
        title: "Unify Into One Pipeline",
        description:
          "We connect forms, portals, and ad leads into a single clean CRM or tracking dashboard.",
      },
      {
        step: "03",
        title: "Set Polite Follow-Up Rules",
        description:
          "We write simple, human-sounding WhatsApp, email, and task sequences that stop the moment a buyer replies.",
      },
      {
        step: "04",
        title: "Review Conversion Tracking",
        description:
          "Your sales head gets clear daily visibility into open leads, response times, and pending quotes.",
      },
    ],
    expectedTimeline:
      "Confirmed during your Free Automation Audit based on the number of lead portals, CRM setup, and multi-branch sales routing rules.",
    faqs: [
      {
        question: "Will automated follow-ups spam customers after they already replied?",
        answer:
          "No. Follow-up sequences automatically pause the moment a lead replies, books a call, or gets marked as closed/contacted in your CRM.",
      },
      {
        question: "Can it work if our sales team currently uses Google Sheets instead of a CRM?",
        answer:
          "Yes. We can run clean routing directly on Google Sheets or help set up a lightweight CRM like Zoho if your team is ready for one.",
      },
      {
        question: "Can leads be assigned automatically by city or product category?",
        answer:
          "Yes. We can route inquiries automatically based on state, city, product line, or round-robin turn order.",
      },
      {
        question: "Do messages sound robotic?",
        answer:
          "No. We write short, natural messages tailored around your exact offer, brochure, and inquiry context.",
      },
    ],
    relatedServices: [
      {
        title: "AI Chatbots and WhatsApp Automation",
        href: "/services/ai-chatbots-whatsapp-automation",
      },
      {
        title: "AI Voice Agents",
        href: "/services/ai-voice-agents",
      },
      {
        title: "Business Workflow Automation",
        href: "/services/business-workflow-automation",
      },
    ],
  },
  {
    slug: "document-data-entry-automation",
    badgeLabel: "PDFs, Invoices & Forms",
    shortTitle: "Document & Data Entry Automation",
    title: "Document and Data Entry Automation",
    seoTitle:
      "Document and Invoice Data Entry Automation India | ZNX Labs",
    metaDescription:
      "Extract details from supplier invoices, purchase orders, LR slips, PDFs, and ID forms automatically into Excel, Tally, or your ERP with verification checks.",
    tagline:
      "Turn hours of typing invoices, POs, and scanned forms into quick human-checked reviews.",
    heroDescription:
      "Back-office teams spend huge amounts of time typing numbers from PDF invoices, supplier bills, shipping receipts, and customer forms into Excel or accounting systems. We automate reading, extracting, and checking that data.",
    problem:
      "Manual data entry across PDFs, WhatsApp document photos, and emails is slow, repetitive, and causes GST or quantity mistakes that surface weeks later during reconciliation.",
    whatWeBuild:
      "We build AI document extraction pipelines that read incoming invoices, purchase orders, KYC forms, and delivery slips from email or WhatsApp, validate totals and tax numbers against rules, and prepare clean structured rows for Tally, ERP, or Excel.",
    useCases: [
      {
        title: "Supplier Invoice & Purchase Order Matching",
        industry: "Manufacturing",
        description:
          "Reads vendor PDFs or scanned bills, compares line items and GST rates against your purchase order, and highlights mismatches before payment.",
      },
      {
        title: "Dispatch Challans, LR & Proof-of-Delivery Entry",
        industry: "Logistics",
        description:
          "Extracts consignment numbers, weights, and delivery timestamps from uploaded slips directly into your dispatch tracker.",
      },
      {
        title: "Client KYC, Tax Docs & Onboarding Intake",
        industry: "Professional Services",
        description:
          "Organizes client PAN, GST, bank, and application PDFs from email or WhatsApp into clean folders and structured summary sheets.",
      },
    ],
    toolsConnected: [
      "Email Attachments & WhatsApp Docs",
      "Excel & Google Sheets",
      "Tally & Zoho Books Imports",
      "Google Drive & SharePoint",
      "Custom ERP & SQL Databases",
    ],
    steps: [
      {
        step: "01",
        title: "Collect Sample Documents",
        description:
          "You share 10 to 20 sample real invoices, forms, or slips, including messy scans or mobile photos.",
      },
      {
        step: "02",
        title: "Build Extraction & Math Checks",
        description:
          "We extract key fields and run automatic checks (like subtotal + GST = invoice total).",
      },
      {
        step: "03",
        title: "Add Review Screen for Staff",
        description:
          "Low-confidence fields are flagged clearly for quick 30-second human approval before posting to accounting.",
      },
      {
        step: "04",
        title: "Connect Destination System",
        description:
          "Export clean records straight into Excel, Google Sheets, Tally XML/import, or your ERP.",
      },
    ],
    expectedTimeline:
      "Confirmed during your Free Automation Audit based on document variety, scan quality, and target accounting or ERP system.",
    faqs: [
      {
        question: "Can it handle documents from different suppliers with different layouts?",
        answer:
          "Yes. Modern AI extraction reads unstructured layouts across vendors rather than breaking whenever a column shifts by a few millimeters.",
      },
      {
        question: "What if a scanned photo from WhatsApp is blurry?",
        answer:
          "Our pipeline runs automatic confidence and math checks. If numbers don't add up or text is unclear, it flags that exact line for staff review instead of saving wrong numbers.",
      },
      {
        question: "Do you store our confidential financial documents?",
        answer:
          "No. We set up private processing inside your approved cloud environment with strict zero-retention model APIs.",
      },
      {
        question: "Can it push entries directly into accounting or ERP software?",
        answer:
          "Yes, via direct APIs, structured CSV/Excel exports, or Tally-compatible import formats depending on your accounting setup.",
      },
    ],
    relatedServices: [
      {
        title: "Business Workflow Automation",
        href: "/services/business-workflow-automation",
      },
      {
        title: "Custom AI Software and Integrations",
        href: "/services/custom-ai-software-integrations",
      },
      {
        title: "AI Consulting and Automation Audit",
        href: "/services/ai-consulting-automation-audit",
      },
    ],
  },
  {
    slug: "ai-assistants-company-knowledge",
    badgeLabel: "Internal Team Search & SOPs",
    shortTitle: "AI Assistants for Company Knowledge",
    title: "AI Assistants for Company Knowledge",
    seoTitle:
      "Internal AI Knowledge Assistants for Businesses | ZNX Labs India",
    metaDescription:
      "Let staff find exact answers from company SOPs, product manuals, price lists, and HR policies in seconds using private AI knowledge assistants.",
    tagline:
      "Give every employee instant, accurate answers from your company manuals, SOPs, and catalogs.",
    heroDescription:
      "When product specs, technical datasheets, policy PDFs, and past project notes live across hundreds of Drive folders, junior staff waste hours interrupting senior managers with routine questions. We build private internal AI search assistants with source citations.",
    problem:
      "Experienced managers become daily human helpdesks, constantly answering repeated questions about specs, discount rules, compliance steps, and internal processes because staff cannot locate the right document quickly.",
    whatWeBuild:
      "We organize and index your company's approved PDFs, Google Docs, sheets, and catalogs into a secure internal assistant with strict role permissions and clickable citations pointing back to the exact source document.",
    useCases: [
      {
        title: "Technical Spec & Maintenance Manual Assistant",
        industry: "Manufacturing",
        description:
          "Lets factory engineers and sales reps look up machine specs, part tolerances, and troubleshooting steps in seconds.",
      },
      {
        title: "Case Law, Policy & Client SOP Search",
        industry: "Professional Services",
        description:
          "Helps associates inside CA, legal, or consulting teams locate internal templates, tax circulars, and standard checklists quickly.",
      },
      {
        title: "Student FAQ, Campus Policy & Faculty Desk",
        industry: "Education",
        description:
          "Equips admissions counselors and admin staff with instant verified answers on courses, scholarship rules, and exam schedules.",
      },
    ],
    toolsConnected: [
      "Google Drive & Docs",
      "Microsoft SharePoint & Notion",
      "PDF Catalogs & Spec Sheets",
      "Slack, Teams & Web Portals",
      "Role-Based Company Login",
    ],
    steps: [
      {
        step: "01",
        title: "Audit Approved Documents",
        description:
          "We help you separate current approved manuals from outdated drafts so wrong rules never appear.",
      },
      {
        step: "02",
        title: "Set Permission Rules",
        description:
          "We configure access levels so HR, sales, or factory teams see only documents meant for their role.",
      },
      {
        step: "03",
        title: "Build Cited Search",
        description:
          "Every answer shows the exact filename and page section so staff can verify details easily.",
      },
      {
        step: "04",
        title: "Onboard Your Team",
        description:
          "We launch a clean web portal or Slack/Teams bot and test real questions with your department leads.",
      },
    ],
    expectedTimeline:
      "Scoped after your Free Automation Audit based on document volume, permission structure, and where your files currently live.",
    faqs: [
      {
        question: "Does the AI share our internal files with public ChatGPT models?",
        answer:
          "No. We build on private retrieval infrastructure and enterprise API configurations where your documents are never used to train public models.",
      },
      {
        question: "Can we restrict sensitive HR or finance files to management only?",
        answer:
          "Yes. Role-based access controls ensure staff only retrieve answers from documents they are authorized to read.",
      },
      {
        question: "What happens when we update a price list or SOP?",
        answer:
          "Updated documents in your linked folder automatically replace old versions so the assistant stops quoting outdated policies.",
      },
      {
        question: "Does it show where it got the answer from?",
        answer:
          "Yes. Every response includes direct source citations pointing back to the original PDF or document.",
      },
    ],
    relatedServices: [
      {
        title: "Document and Data Entry Automation",
        href: "/services/document-data-entry-automation",
      },
      {
        title: "Custom AI Software and Integrations",
        href: "/services/custom-ai-software-integrations",
      },
      {
        title: "AI Chatbots and WhatsApp Automation",
        href: "/services/ai-chatbots-whatsapp-automation",
      },
    ],
  },
  {
    slug: "custom-ai-software-integrations",
    badgeLabel: "Bespoke Portals & APIs",
    shortTitle: "Custom AI Software & Integrations",
    title: "Custom AI Software and Integrations",
    seoTitle:
      "Custom AI Software Development & System Integrations | ZNX Labs India",
    metaDescription:
      "When off-the-shelf tools don't fit your workflow, we build reliable custom portals, dashboards, and AI integrations tailored to your operations.",
    tagline:
      "Custom web portals, AI tools, and API bridges when standard SaaS apps fall short.",
    heroDescription:
      "Sometimes off-the-shelf SaaS software forces your staff into awkward workarounds or lacks a key integration with your ERP, dealer network, or inventory system. We engineer clean, reliable custom software tailored to your exact operations.",
    problem:
      "Teams juggle five disconnected tools, pay for features they never use, or hit limits with no-code automation platforms when workflows require custom pricing rules, role portals, or high reliability.",
    whatWeBuild:
      "We build custom web applications, dealer or client portals, custom AI quotation calculators, internal operations dashboards, and robust API integrations connecting legacy accounting/ERP tools with modern AI workflows.",
    useCases: [
      {
        title: "Custom Dealer Portal & Quotation Engine",
        industry: "Manufacturing",
        description:
          "Lets regional distributors log in, configure custom specifications, generate instant PDF quotes, and push approved orders straight to factory ops.",
      },
      {
        title: "Unified Store, Inventory & Warehouse Sync",
        industry: "Retail & E-Commerce",
        description:
          "Syncs multi-warehouse stock, courier tracking, and online orders in real time without fragile third-party plugins.",
      },
      {
        title: "Clinic Portal & Patient Care Coordination",
        industry: "Healthcare",
        description:
          "Connects doctor rosters, diagnostic report uploads, and automated patient WhatsApp reminders under one secure dashboard.",
      },
    ],
    toolsConnected: [
      "Custom Next.js & TypeScript Apps",
      "PostgreSQL & Secure Cloud DBs",
      "REST / GraphQL & Webhook APIs",
      "Tally, Zoho, Shopify & ERPNext",
      "WhatsApp, Payment & Courier APIs",
    ],
    steps: [
      {
        step: "01",
        title: "Requirements & ROI Scope",
        description:
          "We confirm why existing off-the-shelf tools cannot solve the gap cleanly before writing custom code.",
      },
      {
        step: "02",
        title: "System & Screen Design",
        description:
          "You review simple wireframes and data flows so your team understands exactly how daily work will feel.",
      },
      {
        step: "03",
        title: "Phased Build & Integration",
        description:
          "We build in weekly milestones, starting with core workflows and connecting real databases and APIs.",
      },
      {
        step: "04",
        title: "Testing, Hosting & Handover",
        description:
          "Full security testing, team onboarding, clean documentation, and complete ownership of your codebase.",
      },
    ],
    expectedTimeline:
      "Confirmed after your Free Automation Audit and technical scoping based on screen count, data migration, and third-party APIs.",
    faqs: [
      {
        question: "Do we really need custom software, or can existing tools handle it?",
        answer:
          "If off-the-shelf workflows can do the job cleanly at lower cost, we recommend that first. We only suggest custom builds when unique business rules or scale justify it.",
      },
      {
        question: "Who owns the source code we pay for?",
        answer:
          "You own 100% of your custom codebase, database schema, and cloud infrastructure from day one.",
      },
      {
        question: "Can custom software connect to our existing ERP or accounting database?",
        answer:
          "Yes. Connecting modern portals cleanly to legacy accounting or ERP tools is one of our main strengths.",
      },
      {
        question: "Do you provide support after launch?",
        answer:
          "Yes. We provide handover training for your team plus optional ongoing maintenance if you want us on call for updates.",
      },
    ],
    relatedServices: [
      {
        title: "Business Workflow Automation",
        href: "/services/business-workflow-automation",
      },
      {
        title: "AI Assistants for Company Knowledge",
        href: "/services/ai-assistants-company-knowledge",
      },
      {
        title: "AI Consulting and Automation Audit",
        href: "/services/ai-consulting-automation-audit",
      },
    ],
  },
  {
    slug: "ai-ugc-video-photo-ads",
    badgeLabel: "Creative Ads & Sales Growth",
    shortTitle: "AI UGC Video & Photo Ads",
    title: "AI UGC Video and Photo Ads",
    seoTitle: "AI UGC Video and Photo Ads for Brands | ZNX Labs",
    metaDescription:
      "Turn product photos into high-converting AI made UGC video and photo ads for your brand. Launch ad creative variations faster to win more sales across Meta, Google, and Shorts.",
    tagline:
      "Produce realistic AI made UGC video ads and studio-style product photos for your brand so ad campaigns bring in more sales.",
    heroDescription:
      "Paid ad campaigns slow down when every new offer or product requires weeks of creator coordination, studio booking, and editing. We produce realistic AI made UGC video ads and lifestyle product photography around your real packaging so brands test winning hooks faster and drive more sales.",
    problem:
      "Brands lose ad momentum because shooting fresh creator videos and clean product scenes for every product variation is slow and costly. Running the same tired ads drives up cost per click and stalls sales.",
    whatWeBuild:
      "We set up a complete AI UGC and product ad creative workflow for your brand: writing sales-focused opening hooks, generating realistic spokesperson and demonstration video clips around your product visuals, crafting clean lifestyle and studio photo scenes, adding sharp editing with subtitles, and delivering launch-ready variations for paid social and search campaigns.",
    useCases: [
      {
        title: "Product Demo & Spokesperson Video Ads",
        industry: "Consumer & Retail Brands",
        description:
          "Transform simple product photos and benefit notes into natural-looking UGC style video reels testing multiple hooks, voiceovers, and offers.",
      },
      {
        title: "Lifestyle & Studio Product Photo Sets",
        industry: "Beauty, Wellness, Home & Food Brands",
        description:
          "Generate crisp product-in-use photos across clean studios, kitchens, and seasonal backdrops without hiring sets for every single SKU.",
      },
      {
        title: "Multi-Market Offer & Language Variations",
        industry: "India, UAE, UK & US Campaigns",
        description:
          "Quickly localize ad scripts, on-screen text, and festival offers for buyers across different regions using consistent brand colors and tone.",
      },
    ],
    toolsConnected: [
      "Meta Ads (Reels, Stories & Feed)",
      "Google Ads, YouTube Shorts & Demand Gen",
      "Shopify & WooCommerce Product Feeds",
      "Google Drive Creative Review Folders",
      "Ad Hook & Variant Tracking Sheets",
    ],
    steps: [
      {
        step: "01",
        title: "Product Photos & Brand Brief",
        description:
          "You share clear product images, packaging labels, target audience details, and top customer selling points.",
      },
      {
        step: "02",
        title: "Write Ad Hooks & Visual Concepts",
        description:
          "We draft simple, direct sales angles and visual scenes focused on showing product benefits clearly.",
      },
      {
        step: "03",
        title: "Generate, Edit & Quality Check",
        description:
          "We produce AI UGC video clips and lifestyle photos, tighten pacing and captions, and verify packaging accuracy manually.",
      },
      {
        step: "04",
        title: "Deliver Ready-to-Run Ad Packs",
        description:
          "You receive organized vertical and square files ready to upload straight into Meta Ads Manager, Google Ads, or your website.",
      },
    ],
    expectedTimeline:
      "Confirmed during your Free Automation Audit based on how many product SKUs, video ad concepts, and photo sets you need for your launch.",
    faqs: [
      {
        question: "Will our product packaging, logo, and label look accurate?",
        answer:
          "Yes. Every video scene and product photo is checked carefully against your real packaging files before delivery so distorted labels never go live.",
      },
      {
        question: "Can you produce creatives suited for India, UAE, UK, and US audiences?",
        answer:
          "Yes. We match visual style, spoken accents, text styling, and cultural context to the exact country and platform where your ads run.",
      },
      {
        question: "Do we get vertical Reels formats as well as feed sizes?",
        answer:
          "Yes. Ads are exported cleanly in 9:16 vertical format for Reels, Shorts, and Stories as well as 4:5 or 1:1 sizes for feeds.",
      },
      {
        question: "Who reviews and approves the ad creatives before we publish them?",
        answer:
          "Your team reviews every finished video and image inside a shared folder with full revision clarity before any ad spend goes behind it.",
      },
    ],
    relatedServices: [
      {
        title: "Sales and Lead Follow-up Automation",
        href: "/services/sales-lead-follow-up-automation",
      },
      {
        title: "AI Chatbots and WhatsApp Automation",
        href: "/services/ai-chatbots-whatsapp-automation",
      },
      {
        title: "AI Consulting and Automation Audit",
        href: "/services/ai-consulting-automation-audit",
      },
    ],
  },
  {
    slug: "ai-consulting-automation-audit",
    badgeLabel: "Strategy & Roadmap First",
    shortTitle: "AI Consulting & Automation Audit",
    title: "AI Consulting and Automation Audit",
    seoTitle:
      "AI Consulting & Business Automation Audit in India | ZNX Labs",
    metaDescription:
      "Not sure where AI and automation actually save money in your business? Book a practical automation audit with clear priorities and zero tech jargon.",
    tagline:
      "Find out exactly which repeated tasks in your company are worth automating before spending budget on software.",
    heroDescription:
      "Most business owners know their teams waste hours on repetitive follow-ups, data entry, and manual coordination, but don't want to buy random AI tools that nobody uses. We audit your actual daily operations and hand you a clear, prioritized plan.",
    problem:
      "Companies waste budget buying disconnected subscriptions or building flashy AI demos that staff ignore because nobody mapped real bottlenecks, edge cases, and ROI first.",
    whatWeBuild:
      "We conduct structured operational interviews across your sales, support, and back-office managers, inspect your tools and document flows, and deliver a practical Automation Roadmap showing quick wins, tool choices, risks, and build scope.",
    useCases: [
      {
        title: "Multi-Department Bottleneck Discovery",
        industry: "Manufacturing & Logistics",
        description:
          "Maps where order details, dispatch updates, and vendor invoices get re-typed across branches and prioritizes the highest time-saving fixes.",
      },
      {
        title: "Customer Journey & Lead Leak Audit",
        industry: "Real Estate & Education",
        description:
          "Finds exactly where phone, WhatsApp, and portal inquiries go unanswered and blueprints an end-to-end follow-up setup.",
      },
      {
        title: "AI Readiness & Software Consolidation Review",
        industry: "Healthcare & Professional Services",
        description:
          "Reviews existing tools, data privacy rules, and staff workflows to recommend safe, compliant automations instead of redundant software.",
      },
    ],
    toolsConnected: [
      "Existing CRM, Sheets & Email",
      "WhatsApp & Telephony Flows",
      "Accounting & ERP Process Review",
      "SOP & Staff Time-Audit Mapping",
      "Clear Implementation Roadmap",
    ],
    steps: [
      {
        step: "01",
        title: "Department Discovery Calls",
        description:
          "We speak briefly with the owner and 1 to 2 team leads to understand where hours are lost daily.",
      },
      {
        step: "02",
        title: "Inspect Real Data & Tools",
        description:
          "We review real spreadsheets, chat logs, sample invoices, and current software limits.",
      },
      {
        step: "03",
        title: "Rank Quick Wins vs. Custom Builds",
        description:
          "We highlight what should be automated immediately, what needs simple software rules, and what stays human.",
      },
      {
        step: "04",
        title: "Present Actionable Plan",
        description:
          "You receive a clear roadmap you can execute with our team or handle internally with complete clarity.",
      },
    ],
    expectedTimeline:
      "Start with a complimentary 30-minute discovery call to confirm scope; full multi-department audit timelines depend on company size and branch count.",
    faqs: [
      {
        question: "What happens in the Free Automation Audit call?",
        answer:
          "We discuss your biggest time-wasting tasks across leads, WhatsApp, calling, or paperwork, tell you honestly what can be automated reliably, and outline clear next steps.",
      },
      {
        question: "Will you recommend AI even when a simple checklist or rule works better?",
        answer:
          "Never. If a straightforward rule, calendar link, or spreadsheet formula solves the problem cheaper and more reliably than AI, we tell you upfront.",
      },
      {
        question: "Do our managers need technical skills to participate?",
        answer:
          "Not at all. Everything is conducted in plain business English around your real day-to-day work.",
      },
      {
        question: "Are our business processes kept confidential?",
        answer:
          "Yes. All workflows, customer figures, and internal files discussed during an audit remain confidential under strict NDA standards.",
      },
    ],
    relatedServices: [
      {
        title: "Business Workflow Automation",
        href: "/services/business-workflow-automation",
      },
      {
        title: "AI Chatbots and WhatsApp Automation",
        href: "/services/ai-chatbots-whatsapp-automation",
      },
      {
        title: "Document and Data Entry Automation",
        href: "/services/document-data-entry-automation",
      },
    ],
  },
];

/* =========================================================================
   7 TARGET INDIAN BUSINESS INDUSTRIES
   ========================================================================= */
export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: "manufacturing",
    title: "Manufacturing",
    focus: "Dealer Inquiries, PO Matching & Dispatch Updates",
    description:
      "Automate B2B quotation follow-ups, supplier invoice checking against POs, and instant WhatsApp dispatch alerts for distributors.",
    tag: "Factories & B2B",
    recommendedServiceHref: "/services/document-data-entry-automation",
    recommendedServiceLabel: "Automate Manufacturing Ops",
  },
  {
    id: "real-estate",
    title: "Real Estate",
    focus: "Instant Property Replies & Site-Visit Follow-Ups",
    description:
      "Reply to housing portal and ad leads in seconds on WhatsApp, share brochures, confirm site visits by voice, and keep brokers updated.",
    tag: "Builders & Brokers",
    recommendedServiceHref: "/services/sales-lead-follow-up-automation",
    recommendedServiceLabel: "Automate Real Estate Leads",
  },
  {
    id: "healthcare",
    title: "Healthcare",
    focus: "Appointment Booking, Reminders & Patient FAQ",
    description:
      "Handle clinic booking requests, lab timing queries, after-hours voice calls, and automated appointment reminders without overloading reception.",
    tag: "Clinics & Hospitals",
    recommendedServiceHref: "/services/ai-chatbots-whatsapp-automation",
    recommendedServiceLabel: "Automate Clinic Support",
  },
  {
    id: "education",
    title: "Education",
    focus: "Admissions Callbacks, Batch Info & Fee Reminders",
    description:
      "Respond promptly to student and parent inquiries, answer syllabus questions, schedule counselling calls, and automate timely fee notices.",
    tag: "Institutes & EdTech",
    recommendedServiceHref: "/services/ai-voice-agents",
    recommendedServiceLabel: "Automate Admissions",
  },
  {
    id: "professional-services",
    title: "Professional Services",
    focus: "Document Intake, KYC Checklists & SOP Search",
    description:
      "Help CA firms, legal teams, and consultants collect client documents on WhatsApp, organize files cleanly, and search internal policies fast.",
    tag: "CA, Legal & Firms",
    recommendedServiceHref: "/services/ai-assistants-company-knowledge",
    recommendedServiceLabel: "Automate Office Workflows",
  },
  {
    id: "retail-ecommerce",
    title: "Retail & E-Commerce",
    focus: "24/7 Order Tracking, Stock Sync & Support",
    description:
      "Answer product sizing and delivery status questions instantly on WhatsApp and web chat while syncing online orders and accounting.",
    tag: "Stores & Multi-Outlet",
    recommendedServiceHref: "/services/ai-chatbots-whatsapp-automation",
    recommendedServiceLabel: "Automate Retail CX",
  },
  {
    id: "logistics",
    title: "Logistics",
    focus: "LR Slip Extraction, Fleet Alerts & Client Updates",
    description:
      "Extract numbers from delivery slips and invoices into tracking sheets, cut manual coordination calls, and automate shipment status alerts.",
    tag: "Freight & Supply Chain",
    recommendedServiceHref: "/services/business-workflow-automation",
    recommendedServiceLabel: "Automate Dispatch Ops",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES_DATA.find((service) => service.slug === slug);
}
