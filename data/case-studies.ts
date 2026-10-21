export type CaseStudySection = {
  title: string
  description: string
}

export type CaseStudy = {
  slug: string
  name: string
  tagline: string
  industry: string
  region: string
  type: string
  status: string
  /** Icon key, resolved to a lucide-react component in the UI layer */
  icon: string
  /** Optional real product screenshot — only the flagship, named case studies have one */
  image?: string
  overview: string
  challenge: string
  solution: CaseStudySection[]
  howItWorks: string[]
  architecture: CaseStudySection[]
  highlights: string[]
  outcome: string[]
  techStack: string[]
  featured?: boolean
}

export const caseStudies: CaseStudy[] = [
  // ───────────────────────────── Flagship / named case studies ─────────────────────────────
  {
    slug: "honk-hire",
    name: "Honk Hire",
    tagline: "Omnichannel AI Booking Agent for Vehicle Rental",
    industry: "Vehicle Rental",
    region: "Australia",
    type: "Conversational agent + dashboard",
    status: "Live",
    icon: "Calendar",
    image: "/work/honk-hire.webp",
    featured: true,
    overview:
      "One AI agent works across WhatsApp, Messenger, and Instagram — it talks to customers in plain language, confirms bookings, takes payment through Stripe, and writes everything into one operations dashboard with bookings, fleet, customers, subscriptions, and live revenue. Enquiries that used to be scattered across three inboxes now run through a single agent and a single screen.",
    challenge:
      "Enquiries arrived on WhatsApp, Instagram and Messenger day and night. Availability, bookings, payments and vehicle servicing were tracked by hand, so leads went cold overnight and service dates slipped.",
    solution: [
      {
        title: "One agent, three channels",
        description:
          "Same knowledge, tone and booking logic on WhatsApp, Facebook Messenger and Instagram.",
      },
      {
        title: "End-to-end booking",
        description:
          "Checks availability, quotes, collects customer details, sends a Stripe payment link and confirms.",
      },
      {
        title: "Fleet tracking",
        description: "Service and registration due-date alerts for every vehicle.",
      },
      {
        title: "Admin dashboard",
        description:
          "Bookings, customers, conversations and fleet in one screen, plus a daily WhatsApp summary to the owner.",
      },
    ],
    howItWorks: [
      "Customer message (WA / IG / FB)",
      "Socket + webhooks",
      "Unified message router",
      "AI agent with booking tools",
      "Stripe checkout",
      "MongoDB + dashboard",
    ],
    architecture: [
      {
        title: "WhatsApp connector",
        description: "Direct socket connection (Baileys) with its own session.",
      },
      {
        title: "Meta webhooks",
        description: "Messenger and Instagram events received through the Meta Graph API.",
      },
      {
        title: "Message router",
        description: "One handler normalises every platform, so a fix lands on all channels at once.",
      },
      {
        title: "Booking agent",
        description: "LLM with tools for availability, pricing, customer capture and booking.",
      },
      { title: "Payments", description: "Stripe payment links tied to each booking." },
      {
        title: "Dashboard + ops",
        description: "React dashboard and MongoDB in Docker on a Mac Mini, reached over Tailscale.",
      },
    ],
    highlights: [
      "Self-hosted on the business's own Mac Mini, so customer data never leaves their hardware.",
      "Container autostart plus a cron watchdog: the whole stack recovers on its own after restarts or sleep.",
      "Single messaging layer for three platforms keeps behaviour consistent and maintenance cheap.",
      "Daily owner report delivered on WhatsApp, no dashboard login needed.",
    ],
    outcome: [
      "Enquiries answered and booked 24/7 on all three channels.",
      "5-star review from the client.",
      "Ongoing monthly maintenance retainer.",
    ],
    techStack: [
      "Node.js",
      "Baileys (WhatsApp)",
      "Meta Graph API",
      "LLM tool use",
      "Stripe",
      "MongoDB",
      "React",
      "Docker",
      "Mac Mini",
      "Tailscale",
    ],
  },
  {
    slug: "alfaphox",
    name: "AlfaPhox",
    tagline: "AI Lead Generation & Cold Email Platform",
    industry: "B2B Services",
    region: "United States",
    type: "Lead gen SaaS",
    status: "Live",
    icon: "Send",
    image: "/work/alfaphox.webp",
    featured: true,
    overview:
      "A complete AI sales agent that builds targeted lead lists, drafts and sends personalized email, tracks every open and reply, and presents everything as a CRM-style pipeline with live analytics — open rate, reply rate, and a full outreach funnel, all running in production from the client's own self-hosted infrastructure.",
    challenge:
      "The business needed a steady pipeline of local leads and outreach at volume without paying for several SaaS subscriptions per seat, and without losing visibility into what was actually working.",
    solution: [
      {
        title: "Google Maps lead scraper",
        description: "Sources local business leads with deduplication and filtering built in.",
      },
      {
        title: "Email finder",
        description: "Crawls business websites to fill in missing contacts automatically.",
      },
      {
        title: "AI-personalised cold email",
        description: "Sent from self-hosted mail infrastructure, no per-seat SaaS fees.",
      },
      {
        title: "AI reply agent",
        description:
          "Reads responses and drafts follow-ups, surfaced in a CRM-style pipeline dashboard with live analytics.",
      },
    ],
    howItWorks: [
      "Scrape Google Maps",
      "Enrich + find emails",
      "Dedupe + filter",
      "AI personalisation",
      "Self-hosted sending",
      "Inbox monitor → AI replies",
    ],
    architecture: [
      {
        title: "Scraper",
        description: "Headless Playwright collection from Google Maps by niche and city.",
      },
      {
        title: "Email finder",
        description: "Website crawler that extracts contact emails for leads that lack one.",
      },
      {
        title: "Lead store",
        description: "PostgreSQL with dedupe and contacted-history checks.",
      },
      {
        title: "Outreach engine",
        description: "LLM-personalised emails sent through self-hosted mail infrastructure.",
      },
      {
        title: "Reply agent",
        description: "Monitors the inbox and drafts context-aware follow-ups.",
      },
      {
        title: "Dashboard",
        description: "React and FastAPI pipeline view with bulk actions and marketing analytics.",
      },
    ],
    highlights: [
      "Two-stage enrichment: Maps data first, website crawl only for gaps, so no wasted requests.",
      "Self-hosted sending keeps cost flat as volume grows, with no per-seat SaaS fees.",
      "CRM-style lead pipeline with live status tracking, open rate, reply rate and funnel analytics.",
      "Client owns the server, code and data end to end.",
    ],
    outcome: [
      "Live on the client's own domain and infrastructure.",
      "Delivered with post-launch support and feature updates.",
      "Replaced a stack of monthly outreach tools with one owned system.",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "React",
      "Playwright",
      "Custom AI Agents",
      "Email Warmup",
      "VPS Hosting",
    ],
  },
  {
    slug: "leadflow-ai",
    name: "LeadFlow AI",
    tagline: "LinkedIn AI Prospecting Engine",
    industry: "B2B Training & HR Consulting",
    region: "Australia · Singapore · UK markets",
    type: "Outreach SaaS",
    status: "Live",
    icon: "Users",
    image: "/work/leadflow-ai.webp",
    featured: true,
    overview:
      "An always-on outreach agent deployed on dedicated infrastructure. It runs on a schedule by itself — finding decision makers on LinkedIn, writing personalised outreach, scoring interested leads, and tracking conversions through a live pipeline — with nobody pressing a button. Real data, a real workflow, a real dashboard, running unattended in production.",
    challenge:
      "Finding and messaging HR, L&D and C-level buyers on LinkedIn was manual and inconsistent. Automating it naively risks the account being restricted, so the system had to behave like a careful human, not a bot.",
    solution: [
      {
        title: "Prospect discovery",
        description: "By role, seniority and country — HR, L&D, CEO, Chief People Officer.",
      },
      {
        title: "AI-personalised messaging",
        description: "Connection notes and follow-ups written per prospect from their profile.",
      },
      {
        title: "Account safety",
        description: "Warmup schedule and human-like pacing to keep the LinkedIn account healthy.",
      },
      {
        title: "Live pipeline dashboard",
        description:
          "Found, contacted, replied, meeting — with conversion analytics and a Telegram control panel to pause, resume and get alerts.",
      },
    ],
    howItWorks: [
      "Target criteria",
      "Prospect search",
      "Profile enrichment",
      "AI message drafting",
      "Paced sending",
      "Reply detection → CRM + Telegram",
    ],
    architecture: [
      {
        title: "Browser automation",
        description: "Stealth browser with persistent sessions, acting like a real user.",
      },
      {
        title: "Scheduler",
        description: "Warmup curve and daily limits that pace activity safely.",
      },
      {
        title: "Message engine",
        description: "LLM drafts notes and follow-ups from each prospect's profile.",
      },
      {
        title: "CRM",
        description: "PostgreSQL pipeline with stages from found to meeting.",
      },
      {
        title: "Dashboard",
        description: "React and Vite web app on the client's own domain.",
      },
      {
        title: "Telegram bot",
        description: "Pause, resume, stats and instant reply alerts from a phone.",
      },
    ],
    highlights: [
      "Works through a real browser session instead of unofficial APIs, which keeps the account safe.",
      "Launch timed around account warmup rather than pushing volume on day one.",
      "Full stack deployed on a private VPS and running fully unattended.",
      "Owner controls everything from Telegram without opening the dashboard.",
    ],
    outcome: [
      "Live with the client's LinkedIn connected and finding leads in their target markets.",
      "5-star review praising communication and support.",
      "Follow-up support handled after launch.",
    ],
    techStack: [
      "React / Vite",
      "FastAPI",
      "PostgreSQL",
      "Custom Agent Runtime",
      "Browser Automation",
      "Telegram Bot API",
      "Linux VPS",
    ],
  },
  {
    slug: "lms-platform",
    name: "LMS Platform",
    tagline: "Multi-User, Role-Based Full-Stack Build",
    industry: "Education Technology",
    region: "United States",
    type: "Full-stack SaaS",
    status: "Full-Stack Build",
    icon: "GraduationCap",
    image: "/work/lms-platform.webp",
    featured: true,
    overview:
      "A full-stack learning platform with two distinct user roles — students browse, buy, and watch courses, while admins manage everything from a dedicated dashboard with live stats and 12-month analytics charts. Separate access levels enforced on both the API and the UI, 29 REST endpoints, role-protected throughout, built clean and type-safe.",
    challenge:
      "The client needed a production-grade learning platform that could scale to real students and real payments from day one, with a clean separation between what a student can do and what an admin can do — enforced everywhere, not just hidden in the UI.",
    solution: [
      {
        title: "Role-based access",
        description: "Strict student vs. admin separation enforced on both the API and the UI.",
      },
      {
        title: "Admin dashboard",
        description: "Live stats and 12-month analytics charts for courses, students and revenue.",
      },
      {
        title: "Course commerce",
        description: "Students browse, purchase and watch courses through a type-safe, tested flow.",
      },
      {
        title: "Scalable architecture",
        description: "Caching, secure JWT auth, and 29 REST endpoints, all role-protected.",
      },
    ],
    howItWorks: [],
    architecture: [],
    highlights: [
      "Multi-user with strict role-based access: admin vs. user, enforced end to end.",
      "Admin dashboard with live stats and analytics charts.",
      "Scalable architecture: caching, secure auth, 29 REST APIs.",
      "Built clean, type-safe, and tested throughout.",
    ],
    outcome: [
      "Delivered as a production-ready, full-stack platform.",
      "Clean separation of roles across the entire API and UI surface.",
    ],
    techStack: ["Next.js", "TypeScript", "Node / Express", "MongoDB", "Redis", "JWT Auth"],
  },

  // ───────────────────────────── Confidential case studies ─────────────────────────────
  {
    slug: "ai-investigation-knowledge-platform",
    name: "AI Investigation & Knowledge Platform",
    tagline: "RAG platform that turns a power plant's manuals and engineering drawings into cited investigation reports and instant answers.",
    industry: "Energy / Power Generation",
    region: "UAE",
    type: "RAG platform",
    status: "Live in production",
    icon: "Search",
    overview:
      "A production AI platform for the control room and engineering teams of a pumped-storage hydroelectric plant. Operators describe a trip, alarm or site observation and the platform drafts a structured investigation report grounded in the plant's own documentation. A second module, a conversational technical assistant, answers follow-up questions with sources.",
    challenge:
      "Investigations meant searching thousands of pages of manuals, procedures and engineering drawings by hand. The answer often depended on which engineer remembered where something was written, and diagrams were effectively unsearchable.",
    solution: [
      {
        title: "Investigation report generator",
        description:
          "Turns an event description into a structured report with findings, likely causes and references back to the source documents.",
      },
      {
        title: "Drawing intelligence",
        description:
          "Engineering drawings are read with vision AI so the content of diagrams becomes searchable, not just the text around them.",
      },
      {
        title: "Conversational technical assistant",
        description:
          "Multi-turn Q&A with follow-up memory, answers grounded strictly in the plant's knowledge base, multi-document synthesis with citations.",
      },
      {
        title: "Document pipeline",
        description: "Upload, parsing, chunking, embedding and indexing for PDFs and drawings.",
      },
    ],
    howItWorks: [
      "Docs & drawings uploaded",
      "Parsing + vision analysis",
      "Voyage AI embeddings",
      "Qdrant vector index",
      "Hybrid retrieval + ranking",
      "Claude report / answer with sources",
    ],
    architecture: [
      {
        title: "Ingestion API",
        description:
          "FastAPI endpoints for upload, parsing and chunking, with safe handling of concurrent uploads.",
      },
      {
        title: "Vision layer",
        description: "Claude vision describes engineering drawings so they can be embedded and retrieved.",
      },
      { title: "Vector index", description: "Voyage AI embeddings stored in Qdrant." },
      {
        title: "Retrieval engine",
        description: "Vector search plus keyword boosts, phrase rescue and breadth-penalty damping.",
      },
      {
        title: "Report generator",
        description: "Claude produces structured reports with citations to the exact source documents.",
      },
      {
        title: "Web app",
        description: "React, Vite and Tailwind interface for reports, chat and document management.",
      },
    ],
    highlights: [
      "Retrieval tuned against real QA batches submitted by plant engineers, so accuracy is measured on real questions, not demos.",
      "Keyword-boost disambiguation and breadth-penalty damping stop large equipment catalogues from drowning out the right document.",
      "Embeddings migrated from local sentence-transformers to Voyage AI for a clear accuracy gain.",
      "Fixed a production race condition where concurrent uploads could corrupt files.",
    ],
    outcome: [
      "Live in production for control room operators and engineers.",
      "Delivered across multiple paid phases, each with a 5-star review.",
      "Ongoing engagement focused on retrieval accuracy and new features.",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "React",
      "Vite",
      "Tailwind CSS",
      "Qdrant",
      "Voyage AI",
      "Claude API (text + vision)",
      "Ubuntu 22.04 VPS",
      "Custom domain + SSL",
    ],
  },
  {
    slug: "ai-sms-agent-surplus-funds-recovery",
    name: "AI SMS Agent for Surplus Funds Recovery",
    tagline: "An AI that qualifies claimants over text, answers from company knowledge and pushes everything into the CRM.",
    industry: "Financial Recovery Services",
    region: "United States",
    type: "SMS agent + CRM automation",
    status: "Delivered in milestones",
    icon: "MessageSquare",
    overview:
      "A surplus funds recovery company handles a large volume of claimant leads that need fast, accurate follow-up. We built an AI SMS system on their business number that holds the conversation, captures claimant details into GoHighLevel, and drives e-signature and routing steps.",
    challenge:
      "The team spent its day on repetitive texting and data entry. Replies had to be fast and accurate, because claimants are cautious and the process has strict steps.",
    solution: [
      {
        title: "AI SMS conversations",
        description: "On the business number: qualifies claimants, answers questions, captures their details.",
      },
      {
        title: "Knowledge retrieval",
        description: "Over the company's own process documents so answers stay accurate and on-script.",
      },
      {
        title: "CRM sync",
        description: "Leads, stages and tasks pushed into GoHighLevel automatically.",
      },
      {
        title: "E-signature flow",
        description: "County-based routing, plus a field operations tool for the team.",
      },
    ],
    howItWorks: [
      "Inbound / outbound SMS",
      "FastAPI webhook",
      "Qdrant knowledge retrieval",
      "Claude reply + data extraction",
      "GoHighLevel CRM update",
      "E-sign + routing",
    ],
    architecture: [
      { title: "SMS gateway", description: "Twilio webhooks into a FastAPI service." },
      {
        title: "Knowledge base",
        description: "Company documents embedded in Qdrant for retrieval.",
      },
      {
        title: "Conversation agent",
        description: "Claude writes replies and extracts structured fields from free text.",
      },
      {
        title: "CRM layer",
        description: "GoHighLevel API for contacts, pipeline stages and tasks.",
      },
      {
        title: "Documents",
        description: "SignWell e-signature templates triggered at the right stage.",
      },
      {
        title: "Routing",
        description: "County-based logic that sends each case down the correct path.",
      },
    ],
    highlights: [
      "Structured extraction from free-text SMS straight into CRM fields, no manual entry.",
      "RAG over internal process docs keeps replies compliant with how the company works.",
      "Milestone delivery: the core AI SMS pipeline shipped first, then CRM, e-sign and routing layers.",
    ],
    outcome: [
      "Core AI SMS pipeline delivered as the first milestone.",
      "Further milestones delivered on the same system.",
      "Client returned to scope a larger workflow rebuild.",
    ],
    techStack: ["Python", "FastAPI", "Claude API", "Twilio", "Qdrant", "GoHighLevel API", "SignWell", "VPS"],
  },
  {
    slug: "coaching-business-admin-portal",
    name: "Coaching Business Admin Portal",
    tagline: "A German-language operations dashboard that pulls leads, calls and clients from Notion and Calendly into one place.",
    industry: "Coaching & Education",
    region: "Germany",
    type: "Internal dashboard",
    status: "Delivered",
    icon: "LayoutDashboard",
    overview:
      "A coaching company was running sales and delivery across Notion, Calendly and email. We built a branded, German-language admin portal on its own subdomain that syncs their Notion databases and Calendly bookings, with separate access for staff and admins.",
    challenge:
      "Leads, calls and clients lived in different tools with no single view, and the whole team works in German.",
    solution: [
      {
        title: "German-language admin portal",
        description: "On its own subdomain, with staff and admin logins.",
      },
      {
        title: "Notion integration",
        description: "For the Leads, Calls and Clients databases.",
      },
      {
        title: "Calendly API and webhooks",
        description: "So new bookings land automatically against the right lead.",
      },
      {
        title: "Market updates and social media module",
        description: "Consistent branding across site and dashboard, hosting, DNS and SSL.",
      },
    ],
    howItWorks: [
      "Calendly booking",
      "Webhook",
      "Backend API",
      "Notion database sync",
      "Admin portal",
      "Team",
    ],
    architecture: [
      { title: "Portal", description: "React interface, fully localised in German." },
      { title: "Access control", description: "Two tiers: staff area and admin management area." },
      {
        title: "Notion sync",
        description: "Reads and writes the Leads, Calls and Clients databases.",
      },
      { title: "Calendly", description: "API plus signed webhooks for new and changed bookings." },
      {
        title: "Content module",
        description: "Market updates and social media management for the team.",
      },
      {
        title: "Hosting",
        description: "VPS deployment with DNS, SSL and brand favicon across properties.",
      },
    ],
    highlights: [
      "Webhook-driven, so data stays in sync without exports.",
      "Fully localised UI, built for a German-speaking team.",
      "Branding applied across the main site and the dashboard.",
    ],
    outcome: [
      "Delivered and running on the client's subdomain.",
      "One place for the team to manage leads, calls and clients.",
    ],
    techStack: ["React", "REST API backend", "Notion API", "Calendly API + webhooks", "Linux VPS", "DNS + SSL"],
  },
  {
    slug: "personal-ai-executive-assistant",
    name: "Personal AI Executive Assistant",
    tagline: "An owner's assistant on WhatsApp that reads email, manages four calendars and schedules the team.",
    industry: "Food Distribution",
    region: "Ireland",
    type: "Personal AI agent",
    status: "Delivered",
    icon: "Briefcase",
    overview:
      "A business owner was running the company from WhatsApp, email and four calendars. We built an assistant he talks to on WhatsApp that can read and draft email, check availability and book across his calendar and three staff calendars.",
    challenge:
      "Constant switching between WhatsApp, inbox and calendars, and scheduling staff by hand, was eating the owner's day.",
    solution: [
      {
        title: "One assistant",
        description: "Connected to WhatsApp direct chats, email and calendar with full read and write access.",
      },
      {
        title: "Team scheduling",
        description:
          "Across the owner's calendar plus three employee calendars: check availability, book, move.",
      },
      {
        title: "Email handling",
        description: "Reads, summarises and drafts replies for approval.",
      },
      {
        title: "Privacy by design",
        description: "Direct chats only, WhatsApp groups excluded from monitoring.",
      },
    ],
    howItWorks: [
      "Owner command on WhatsApp",
      "AI agent",
      "Tool: email",
      "Tool: 4 calendars",
      "Action taken",
      "Confirmation back",
    ],
    architecture: [
      { title: "Interface", description: "WhatsApp direct chat with the owner." },
      { title: "Agent", description: "LLM with tool use and tightly scoped permissions." },
      { title: "Email tools", description: "Gmail API for read, summarise, draft and send." },
      { title: "Calendar tools", description: "Google Calendar API across four calendars." },
      {
        title: "Guardrails",
        description: "Group chats excluded; actions confirmed back to the owner.",
      },
      { title: "Hosting", description: "Runs on the client's own Ubuntu VPS." },
    ],
    highlights: [
      "Real write access to email and calendars, scoped so the agent only acts where it should.",
      "Availability logic across four people's calendars.",
      "Built and delivered in a short fixed-scope sprint.",
    ],
    outcome: [
      "Delivered and running on the client's server.",
      "Owner manages email and team scheduling from one chat.",
    ],
    techStack: ["LLM tool use", "WhatsApp", "Gmail API", "Google Calendar API", "Ubuntu VPS"],
  },
  {
    slug: "ai-property-tour-video-generator",
    name: "AI Property Tour Video Generator",
    tagline: "Turns listing photos into a branded walkthrough video narrated in the agent's own cloned voice.",
    industry: "Real Estate",
    region: "Canada",
    type: "AI video product",
    status: "Live · subscription",
    icon: "Video",
    overview:
      "Real estate agents wanted listing videos with themselves on screen and their own voice, without paying a videographer for every property. We rebuilt a frontend-only prototype into a full product: upload photos and details, and the system writes the script, generates room-by-room clips, clones the agent's voice and assembles the tour.",
    challenge: "Professional listing videos cost $200+ per property and take days to turn around.",
    solution: [
      {
        title: "Simple input",
        description: "Listing photos, agent photo, property details and a chosen language.",
      },
      {
        title: "AI script",
        description: "Written scene by scene to match each room.",
      },
      {
        title: "Agent compositing and room-by-room clips",
        description: "Generated from still photos.",
      },
      {
        title: "Cloned-voice narration",
        description: "Synced per scene, then the finished tour is packaged for social media.",
      },
    ],
    howItWorks: [
      "Photos + details",
      "AI script per scene",
      "Agent compositing (Flux)",
      "Room clips (Kling v3)",
      "Voice clone (ElevenLabs)",
      "Assembly → social",
    ],
    architecture: [
      { title: "App", description: "Next.js and TypeScript, with API routes for each generation step." },
      { title: "Script engine", description: "LLM via OpenRouter writes narration per scene." },
      { title: "Image layer", description: "Flux on Fal.ai composites the agent into the scene." },
      { title: "Video layer", description: "Kling v3 on Fal.ai turns stills into room clips." },
      { title: "Voice", description: "ElevenLabs voice clone from a short sample of the agent." },
      { title: "Assembly", description: "Clips and narration stitched into one tour, ready to post." },
    ],
    highlights: [
      "Rebuilt from a frontend-only prototype into a product with a real backend pipeline.",
      "Scene-by-scene generation fixed narration drifting out of sync with the video.",
      "Clear API error handling so credit or quota issues surface instead of failing silently.",
    ],
    outcome: [
      "Live with realtors on a monthly subscription.",
      "Full property tour for roughly $5 to $10 in API cost, versus $200+ for a videographer.",
    ],
    techStack: ["Next.js", "TypeScript", "Fal.ai", "Flux", "Kling v3", "ElevenLabs", "OpenRouter LLM", "Social media APIs"],
  },
  {
    slug: "wine-review-intelligence-platform",
    name: "Wine Review Intelligence Platform",
    tagline: "Collects expert critic reviews from four paywalled sources, matches each to the industry wine ID and runs from a chat command.",
    industry: "Wine Trade",
    region: "Europe",
    type: "Data platform + AI agent",
    status: "Delivered",
    icon: "Wine",
    overview:
      "A wine intelligence business needed a large, clean database of professional critic reviews. We built a scraping and enrichment platform that pulls reviews from four leading critic sources, matches every review to the LWIN11 wine identifier, checks quality automatically and is controlled through a dashboard and a plain-language AI agent.",
    challenge:
      "The best wine reviews sit behind paywalls, logins and bot protection across several sites with different score scales. Collecting them by hand for tens of thousands of wines was impossible.",
    solution: [
      {
        title: "Four-source scraping engine",
        description:
          "For Jancis Robinson, Robert Parker, James Suckling and Decanter, each as its own plug-in module.",
      },
      {
        title: "Wine matching and extraction",
        description:
          "Score, critic, review text, drinking window, vintage and source URL, matched to LWIN11.",
      },
      {
        title: "Automatic quality control",
        description: "Catches paywalled rows, duplicates and stub entries.",
      },
      {
        title: "Dashboard and AI control agent",
        description: "Monitor jobs, download files and type commands like \"start Decanter from row 3000\".",
      },
    ],
    howItWorks: [
      "Wine list (CSV / batch)",
      "Source modules",
      "Authenticated scraping",
      "Match to LWIN11",
      "Quality control",
      "Dashboard + export",
    ],
    architecture: [
      { title: "Backend", description: "Flask API with blueprints and dynamic source dispatch." },
      {
        title: "Database",
        description: "SQLite in WAL mode with resume snapshots for long batches.",
      },
      {
        title: "Source modules",
        description: "One module per critic site, each handling its own login and scale.",
      },
      {
        title: "De-duplication",
        description: "Note fingerprinting so repeated reviews are stored once.",
      },
      { title: "Live updates", description: "Socket.IO pushes job progress to the dashboard in real time." },
      {
        title: "Dashboard",
        description: "React and Vite app with job control, wine list and file export.",
      },
    ],
    highlights: [
      "Batches of 5,000 wines with resume support, so a long run never restarts from zero.",
      "Handles four different score scales (/20 and /100) in one consistent schema.",
      "Codebase audit and redesign: fixed CORS, removed hardcoded secrets and committed cookies, added a modern dashboard.",
      "Docker deployment on a VPS with a custom domain.",
    ],
    outcome: [
      "35,000+ wines processed across four critic sources.",
      "12,000+ verified reviews delivered in clean, structured files.",
      "Delivered in paid milestones.",
    ],
    techStack: ["Python", "Flask", "SQLite", "Socket.IO", "React", "Vite", "Playwright", "Docker", "Ubuntu VPS"],
  },
  {
    slug: "b2b-lead-gen-agent-consultant",
    name: "B2B Lead Gen Agent for a Consultant",
    tagline: "A Telegram-controlled AI agent that finds prospects, writes cold emails in the consultant's voice and books meetings.",
    industry: "Management Consulting",
    region: "Canada",
    type: "AI agent",
    status: "Delivered",
    icon: "Target",
    overview:
      "A management consultant wanted a steady flow of discovery calls without spending hours prospecting. We deployed an AI agent on a secured VPS that he controls from Telegram: it sources leads, finds their emails, drafts personalised outreach for his approval, sends from his own Google Workspace and books Google Meet calls.",
    challenge:
      "Prospecting, writing outreach and chasing replies took time he wanted to spend on client work, and anything sent had to sound like him.",
    solution: [
      {
        title: "Lead sourcing",
        description:
          "From Google Maps by business type and city, plus a website crawler for missing emails.",
      },
      {
        title: "Cold emails in his voice",
        description: "Filtered against everyone already contacted.",
      },
      {
        title: "Approval gate",
        description: "Every draft goes to Telegram first; nothing sends without APPROVE.",
      },
      {
        title: "Reply handling and booking",
        description:
          "Drafts follow-ups and creates Google Meet calls on his calendar, plus a morning summary.",
      },
    ],
    howItWorks: [
      "Telegram command",
      "Maps scrape + email finder",
      "Dedupe vs contacted",
      "AI drafts in his voice",
      "Approve on Telegram",
      "Gmail send → Meet booking",
    ],
    architecture: [
      {
        title: "Agent framework",
        description: "One skill orchestrating sub-agents for outreach, inbox and booking.",
      },
      {
        title: "Scraper",
        description: "Docker-based Google Maps scraper plus a custom website email scraper.",
      },
      { title: "Email", description: "Gmail API with OAuth for sending and inbox monitoring." },
      {
        title: "Calendar",
        description: "Google Calendar API creating Meet links in his time zone.",
      },
      { title: "Interface", description: "Telegram bot for commands and approvals." },
      {
        title: "Server",
        description: "Contabo VPS with security hardening and daily automatic updates.",
      },
    ],
    highlights: [
      "Human-in-the-loop by design: the consultant approves every email before it goes out.",
      "Full pipeline tested end to end on real local data before handover.",
      "Fixed CPU spikes and Telegram timeouts by tuning model thinking mode and clearing a stale webhook.",
      "Delivered with written documentation.",
    ],
    outcome: [
      "Delivered and running on the client's own server.",
      "Prospecting to booked meeting handled from one Telegram chat.",
    ],
    techStack: ["OpenRouter LLM", "Telegram Bot API", "Gmail API", "Google Calendar / Meet", "Docker", "Python", "Contabo VPS"],
  },
  {
    slug: "restaurant-operations-ai-assistant",
    name: "Restaurant Operations AI Assistant",
    tagline: "An AI assistant for a three-location restaurant group that handles rosters, email, social content and reviews.",
    industry: "Hospitality",
    region: "Netherlands",
    type: "AI agent",
    status: "Delivered",
    icon: "UtensilsCrossed",
    overview:
      "A restaurant group with three locations wanted to take admin off the owner's plate. We set up an AI assistant on their own Mac Mini that sends the weekly staff roster, summarises and drafts email, works with Google Drive and Calendar, generates social media ideas and visuals, and prepares Google review handling, all through a Telegram bot.",
    challenge:
      "Scheduling across three locations, a busy inbox and keeping social media active were all landing on the owner while he was opening a new location.",
    solution: [
      {
        title: "Staff scheduling integration",
        description:
          "With the Eitje rostering system across all three locations, with a weekly roster every Monday at 08:00.",
      },
      {
        title: "Email assistant",
        description: "Daily inbox summary plus drafted replies.",
      },
      {
        title: "Social media engine",
        description: "Daily trend research, post ideas and AI-generated images.",
      },
      {
        title: "Google Workspace and reviews",
        description:
          "Drive and Calendar access, with Google Business Profile review handling submitted for API approval.",
      },
    ],
    howItWorks: [
      "Telegram bot",
      "AI agent",
      "Eitje API (3 locations)",
      "Gmail / Drive / Calendar",
      "Social research + images",
      "Scheduled reports",
    ],
    architecture: [
      {
        title: "Agent",
        description: "Custom skills for scheduling, email, social and reviews.",
      },
      { title: "Rostering", description: "Eitje Open API across three environments." },
      { title: "Workspace", description: "Gmail, Google Drive and Google Calendar." },
      { title: "Content", description: "Web research plus AI image generation for posts." },
      {
        title: "Schedules",
        description: "Cron jobs for the weekly roster, daily email summary and daily post idea.",
      },
      { title: "Hosting", description: "Client's own Mac Mini, reached securely over Tailscale." },
    ],
    highlights: [
      "Worked through undocumented API behaviour (strict 7-day ranges, encoded filters) to get rostering data flowing.",
      "Runs on hardware the business already owns, no cloud server bill.",
      "Three locations handled by one assistant.",
    ],
    outcome: [
      "Delivered and running on the client's Mac Mini.",
      "Weekly rosters, daily email summaries and daily post ideas sent automatically.",
    ],
    techStack: ["LLM API", "Eitje API", "Gmail", "Google Drive", "Google Calendar", "Telegram Bot API", "Mac Mini", "Tailscale"],
  },
  {
    slug: "email-warmup-crm-lead-pipeline",
    name: "Email Warmup & CRM Lead Pipeline",
    tagline: "Warms up a new sending domain automatically, then feeds fresh scraped leads into the CRM every morning.",
    industry: "Small Business Services",
    region: "Undisclosed",
    type: "Outreach automation",
    status: "Delivered",
    icon: "Mail",
    overview:
      "A business launching cold email needed a new sending domain warmed up safely and a daily stream of leads in its CRM. We built a scheduled warmup routine on GoHighLevel, a scraping chain that finds and enriches local leads and pushes them into the CRM, and a cold email campaign ready to switch on once warmup completes.",
    challenge:
      "Sending cold email from a fresh domain gets it blocked fast, and leads had to be found and entered into the CRM by hand.",
    solution: [
      {
        title: "Six-week warmup routine",
        description: "Sends daily through the CRM and removes its own schedule when finished.",
      },
      {
        title: "Daily lead chain",
        description: "Google Maps scrape, email gap-filler, then push into GoHighLevel.",
      },
      {
        title: "Cold email campaign",
        description: "Built and staged for after warmup.",
      },
      {
        title: "Domain authentication",
        description: "On a dedicated sending subdomain, including DMARC.",
      },
    ],
    howItWorks: [
      "08:30 Maps scrape",
      "Email gap filler",
      "Push to GoHighLevel",
      "09:00 warmup send",
      "Track replies + state",
      "Campaign after warmup",
    ],
    architecture: [
      { title: "Warmup script", description: "Python job with persistent state and rate-limit retry." },
      { title: "Scheduler", description: "Cron jobs for the scraper chain and daily warmup." },
      { title: "Scraper", description: "Google Maps scraper plus website email extraction." },
      { title: "CRM", description: "GoHighLevel API for contacts and sending." },
      { title: "Agent", description: "Automation skills wrapping each step." },
      { title: "DNS", description: "SPF, DKIM and subdomain-level DMARC configured." },
    ],
    highlights: [
      "Self-removing schedule: the warmup job deletes its own cron after day 42.",
      "429 rate-limit handling with automatic retry.",
      "Correct subdomain DMARC unblocked sending in the CRM within minutes.",
    ],
    outcome: [
      "Delivered with warmup running and the lead chain feeding the CRM daily.",
      "Campaign ready to launch once warmup completes.",
    ],
    techStack: ["Python", "GoHighLevel API", "Cron", "Google Maps scraper", "DNS (SPF / DKIM / DMARC)", "Linux VPS"],
  },
  {
    slug: "ai-etsy-print-on-demand-automation",
    name: "AI Etsy Print-on-Demand Automation",
    tagline: "Researches trends, generates designs, writes SEO listings and routes orders to fulfilment, with email approval.",
    industry: "E-commerce",
    region: "United Kingdom",
    type: "E-commerce automation",
    status: "Delivered",
    icon: "ShoppingBag",
    overview:
      "An Etsy seller wanted a print-on-demand shop that runs itself. We built a pipeline that researches trends, generates designs with AI, writes SEO-optimised listings, sends each one for email approval, and pushes orders to Printify for fulfilment, deployed live on the client's server.",
    challenge:
      "Finding trends, making designs and writing listings by hand limited how many products the shop could launch.",
    solution: [
      { title: "Trend research", description: "To pick product ideas." },
      { title: "AI design generation", description: "Using the client's own image model." },
      { title: "SEO listing writer", description: "For titles, tags and descriptions." },
      {
        title: "Approval and fulfilment",
        description: "Gmail approval step, Printify fulfilment, order tracking and a weekly scheduler.",
      },
    ],
    howItWorks: [
      "Trend research",
      "AI design",
      "SEO listing",
      "Email approval",
      "Publish to Etsy",
      "Printify fulfilment + tracking",
    ],
    architecture: [
      { title: "Research", description: "Trend discovery that feeds product ideas." },
      { title: "Design", description: "AI image generation using the client's API credits." },
      { title: "Listings", description: "LLM-written titles, tags and descriptions." },
      { title: "Approval", description: "Gmail-based approve or reject before publishing." },
      { title: "Fulfilment", description: "Printify integration for production and shipping." },
      { title: "Tracking", description: "Order database plus a weekly scheduler." },
    ],
    highlights: [
      "Human approval built in, so nothing publishes without the owner's yes.",
      "Delivered within two days of the order.",
      "Approval system added later as a separate same-day order.",
    ],
    outcome: [
      "Deployed live on the client's server.",
      "End-to-end flow from idea to fulfilled order.",
    ],
    techStack: ["Python", "LLM API", "AI image generation", "Etsy", "Printify API", "Gmail API", "Scheduler", "Linux server"],
  },
  {
    slug: "telegram-to-mt5-trade-copier",
    name: "Telegram to MT5 Trade Copier",
    tagline: "Reads gold trading signals from a Telegram channel and executes them on MetaTrader 5 with partial take-profits and breakeven.",
    industry: "Trading",
    region: "Australia",
    type: "Trading automation",
    status: "Delivered (demo account)",
    icon: "TrendingUp",
    overview:
      "A trader wanted signals from a Telegram channel executed automatically on his MetaTrader 5 account. We built a bot that listens to the channel, parses XAUUSD signals, checks price against the stop loss, places the trade through MetaAPI and manages it with staged take-profits and breakeven moves.",
    challenge:
      "Signals arrive at all hours and are often edited after posting. Copying them by hand was slow and missed entries.",
    solution: [
      {
        title: "Signal listener",
        description:
          "Handles both new messages and later edits, since the provider builds each signal over 40 to 90 seconds.",
      },
      {
        title: "Safe entry",
        description: "Real-time price check with a stop-loss buffer before any order is placed.",
      },
      {
        title: "Partial take-profits",
        description:
          "Position closed in 20% steps across up to five TP levels, with stop moved to breakeven.",
      },
      {
        title: "Management commands",
        description: "Parsed from the channel: set breakeven, take partials, move SL.",
      },
    ],
    howItWorks: [
      "Telegram channel",
      "Telethon listener (new + edit)",
      "Signal parser",
      "Price + SL buffer check",
      "MetaAPI order on MT5",
      "Monitor TPs → breakeven",
    ],
    architecture: [
      {
        title: "Listener",
        description: "Telethon client on NewMessage and MessageEdited events.",
      },
      { title: "Parser", description: "Extracts side, entry, SL and TP levels for XAUUSD." },
      { title: "Execution", description: "MetaAPI cloud SDK placing orders on MT5." },
      { title: "Monitor", description: "Background task polling price every 3 seconds." },
      {
        title: "State",
        description: "Processed signal IDs persisted so restarts never duplicate trades.",
      },
      { title: "Hosting", description: "Runs as a service on a Linux VPS with logs." },
    ],
    highlights: [
      "Live monitors update their TP list when a signal is edited after the trade opens.",
      "Duplicate-trade protection survives bot restarts.",
      "Every fix verified against raw logs and live tests before shipping.",
    ],
    outcome: [
      "Running on a demo MT5 account for live validation.",
      "Ready to switch to a live broker account.",
    ],
    techStack: ["Python", "Telethon", "MetaAPI", "MetaTrader 5", "asyncio", "Linux VPS"],
  },
  {
    slug: "real-estate-agent-lead-finder",
    name: "Real Estate Agent Lead Finder",
    tagline: "An AI agent on Telegram that pulls real estate agent contacts by city and sends back ready-to-use CSV files.",
    industry: "Real Estate Services",
    region: "United States",
    type: "AI agent + scraping",
    status: "Delivered",
    icon: "Building2",
    overview:
      "A business selling to real estate agents needed a simple way to get agent contact lists by area. We deployed an AI agent on a VPS that the client messages on Telegram; it runs the right scraper, cleans the data and sends back a CSV.",
    challenge:
      "Building agent lead lists city by city was slow, and the client wanted to request them from his phone.",
    solution: [
      {
        title: "Agent directory scrapers",
        description: "For Realtor.com and Zillow agent profiles.",
      },
      {
        title: "Google Maps realtor search",
        description: "By state, city or neighbourhood after the original MLS source closed off.",
      },
      {
        title: "Clean CSV output",
        description: "With names, agencies, phones and addresses, named by city and date.",
      },
      {
        title: "Telegram interface",
        description: "Ask in plain language, get the file back in chat.",
      },
    ],
    howItWorks: [
      "Telegram request",
      "AI agent picks skill",
      "Apify / Maps scraper",
      "Parse + clean",
      "CSV saved",
      "File sent on Telegram",
    ],
    architecture: [
      { title: "Agent", description: "Custom agent with skills, running as a system service." },
      { title: "Model", description: "Open-source LLM via OpenRouter." },
      { title: "Scrapers", description: "Apify actors for Realtor.com and Zillow agents." },
      { title: "Maps source", description: "Google Maps scraper for realtors by area." },
      {
        title: "Parsing",
        description: "Extracts nested phone fields that standard exports miss.",
      },
      { title: "Delivery", description: "CSV files sent natively through Telegram." },
    ],
    highlights: [
      "Skill instructions written so the agent never confuses agent directories with property listings.",
      "Recovered missing phone numbers by reprocessing data instead of paying for a re-scrape.",
      "Pivoted to Google Maps when MLS pages blocked server traffic, with client sign-off.",
    ],
    outcome: [
      "Delivered and walked through with the client on Telegram.",
      "Unlimited agent lists by area on demand.",
    ],
    techStack: ["OpenRouter", "Apify", "Google Maps scraper", "Python", "Telegram", "Linux VPS"],
  },
  {
    slug: "ai-assistant-healthcare-staffing",
    name: "AI Assistant for a Healthcare Staffing Agency",
    tagline: "A Norwegian-language AI assistant on Telegram that handles email and candidate enquiries for a staffing agency.",
    industry: "Healthcare Staffing",
    region: "Norway",
    type: "AI agent",
    status: "Live · maintenance",
    icon: "HeartPulse",
    overview:
      "A staffing agency that places healthcare personnel with municipalities needed help with a constant stream of email from clients and candidates. We installed and configured an AI assistant on a VPS, connected to Telegram, that writes in the manager's own Norwegian tone and follows the agency's routing rules.",
    challenge:
      "The manager spent hours answering repetitive candidate and client emails and routing people to the right link.",
    solution: [
      {
        title: "AI assistant setup",
        description: "On a VPS with Telegram as the interface.",
      },
      {
        title: "Business profile and tone",
        description:
          "Services, staff categories and short, warm Norwegian replies built into the assistant's configuration.",
      },
      {
        title: "Routing rules",
        description: "Opportunity emails get a meeting link; form enquiries get the candidate registration portal.",
      },
      {
        title: "Ongoing support",
        description: "For memory, gateway reliability and new features.",
      },
    ],
    howItWorks: [
      "Email / message in",
      "AI assistant",
      "Business rules",
      "Draft in Norwegian",
      "Telegram to manager",
      "Send or follow up",
    ],
    architecture: [
      { title: "Agent", description: "Detailed business profile configured into the assistant." },
      { title: "Interface", description: "Telegram bot for the manager." },
      {
        title: "Rules",
        description: "Subject and source based routing to meeting or sign-up links.",
      },
      {
        title: "Language",
        description: "Norwegian-first replies with examples of the manager's tone.",
      },
      { title: "Service", description: "Gateway run under systemd for automatic restarts." },
      { title: "Hosting", description: "Linux VPS." },
    ],
    highlights: [
      "Replies sound like the manager, in Norwegian, not like a bot.",
      "Clear routing rules cut back-and-forth with candidates.",
      "Fast install: ordered and delivered the same day.",
    ],
    outcome: [
      "5-star review: \"Amazing work and service!\"",
      "Ongoing maintenance and feature work.",
    ],
    techStack: ["LLM API", "Telegram Bot API", "systemd", "Linux VPS"],
  },
  {
    slug: "ai-operations-agent-fitness-coaching",
    name: "AI Operations Agent for a Fitness Coaching Business",
    tagline: "An always-on AI agent that monitors funnels, sites and projects and reports on WhatsApp only when something changes.",
    industry: "Fitness Coaching",
    region: "Denmark",
    type: "AI agent + maintenance",
    status: "Live · recurring",
    icon: "Dumbbell",
    overview:
      "A fitness coaching business runs several brands, funnels and projects at once. We set up and maintain an AI agent on a VPS that runs scheduled checks across them, reports on WhatsApp, and tracks projects in a structured way, plus a use-case guide for what to automate next.",
    challenge:
      "Scheduled jobs were sending the same updates again and again, some failed silently, and project updates kept repeating old summaries instead of moving work forward.",
    solution: [
      {
        title: "Agent setup and use-case guide",
        description: "Installation plus an 8-page guide covering six automations for the business.",
      },
      {
        title: "Scheduled monitors",
        description: "For funnels, websites, newsletters and reminders.",
      },
      {
        title: "Change-only alerts",
        description: "Jobs remember their last status and message only when something changes.",
      },
      {
        title: "Project tracking protocol",
        description: "With a task file the agent checks before every update.",
      },
    ],
    howItWorks: [
      "Scheduled job",
      "Run check",
      "Compare to last state",
      "Changed?",
      "WhatsApp alert",
      "Update project tracker",
    ],
    architecture: [
      { title: "Agent", description: "Automation runtime on a VPS with WhatsApp delivery." },
      {
        title: "Cron jobs",
        description: "Monitors for funnels, blogs, newsletters and reminders.",
      },
      { title: "State memory", description: "Per-job memory files for de-duplication." },
      {
        title: "Project tracker",
        description: "A living task file plus a reporting protocol.",
      },
      {
        title: "Repairs",
        description: "Plugin version fixes, config conflicts and doctor runs.",
      },
      { title: "Docs", description: "Use-case PDF for future automations." },
    ],
    highlights: [
      "Root-caused duplicate alerts to stateless isolated jobs and fixed them with persistent state.",
      "Recovered jobs that were failing silently after a partial update.",
      "Report format: new since last update, current task, waiting for approval, next task.",
    ],
    outcome: [
      "Repeat client across several orders, with 5-star reviews.",
      "Client feedback: \"Your work is perfect.\"",
    ],
    techStack: ["WhatsApp", "Cron", "LLM API", "Linux VPS"],
  },
]

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((study) => study.slug === slug)
}
