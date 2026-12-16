export type ServiceDetail = {
  slug: string;
  num: string;
  icon: string;
  industryTag: string;

  // SEO
  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  secondaryKeywords: readonly string[];

  // Hero
  h1: string;
  heroLead: string;

  // Built for
  builtFor: readonly {
    label: string;
    desc: string;
  }[];

  // Deliverables
  deliverablesTitle: string;
  deliverables: readonly {
    title: string;
    desc: string;
  }[];

  // Process (4 steps)
  processSteps: readonly {
    num: string;
    title: string;
    desc: string;
  }[];

  // Why us
  proofPoints: readonly string[];

  // Related work (slugs from content/work.ts)
  relatedWorkSlugs: readonly string[];

  // FAQs
  faqs: readonly {
    q: string;
    a: string;
  }[];

  // CTA
  ctaTitle: string;
  ctaSub: string;
};

export const serviceDetails: readonly ServiceDetail[] = [
  // ─────────────────────────────────────────────────────────
  // 01 — Web Development
  // ─────────────────────────────────────────────────────────
  {
    slug: "web-development",
    num: "01",
    icon: "Layout",
    industryTag: "Websites · Ecommerce · Headless",

    seoTitle: "Ecommerce Website Development Company in India | Shopify & Custom",
    seoDescription:
      "Conversion-first ecommerce website development for D2C brands, boutique hotels and B2B exporters. Shopify, Next.js and headless builds — India, UAE, UK, US.",
    primaryKeyword: "ecommerce website development company in india",
    secondaryKeywords: [
      "shopify development agency india",
      "custom website development for d2c brands",
      "next.js development company india",
      "headless ecommerce developers",
      "website development for boutique hotels",
      "website design agency dehradun uttarakhand",
    ],

    h1: "Ecommerce websites built to convert, not just look pretty.",
    heroLead:
      "We build conversion-first ecommerce stores, brand sites and booking experiences on Shopify, Next.js and headless stacks — for D2C founders, boutique hotels and B2B exporters across India, UAE, UK and the US.",

    builtFor: [
      {
        label: "D2C founders scaling beyond ₹50L/month",
        desc: "You've outgrown the theme. You need a store that loads fast, ranks, and converts the traffic your ads are paying for.",
      },
      {
        label: "Boutique hotels & resorts wanting direct bookings",
        desc: "Cut OTA commissions. We build sites that turn organic and meta-ad traffic into direct enquiries.",
      },
      {
        label: "B2B & export businesses tired of cookie-cutter sites",
        desc: "ISO-certified manufacturers, exporters and wholesalers who need a site that earns trust with international buyers.",
      },
    ],

    deliverablesTitle: "What you actually get",
    deliverables: [
      {
        title: "Conversion-first design",
        desc: "Built from a wireframe that prioritises product clarity, social proof and a frictionless add-to-cart or enquiry flow.",
      },
      {
        title: "Sub-2s load times",
        desc: "Core Web Vitals in the green from day one — image pipeline, edge caching, lazy hydration, no unused JS.",
      },
      {
        title: "Shopify or headless, your call",
        desc: "Shopify 2.0 themes when you want speed-to-launch. Next.js + Shopify Hydrogen or Sanity when you need full control.",
      },
      {
        title: "Built-in analytics & pixels",
        desc: "GA4, Meta Pixel, GTM and server-side conversion tracking wired from launch — no waiting on a marketing team.",
      },
      {
        title: "SEO foundation that ranks",
        desc: "Schema markup, sitemap, canonical strategy, internal linking and OG/Twitter cards — set up before you write a single blog post.",
      },
      {
        title: "WhatsApp & booking integrations",
        desc: "WhatsApp commerce, Cloudbeds, Beds24, Razorpay, Stripe, Cashfree — wired natively, not duct-taped.",
      },
    ],

    processSteps: [
      {
        num: "01",
        title: "Audit & strategy",
        desc: "We map your funnel, audit your current site (if any) and define the few decisions that will move conversion the most.",
      },
      {
        num: "02",
        title: "Design & prototype",
        desc: "Wireframes → high-fidelity design → clickable Figma prototype you can test with real customers before we write code.",
      },
      {
        num: "03",
        title: "Build & QA",
        desc: "Clean, typed code. Cross-device QA. Real-content staging environment. You see the site as it's built, weekly.",
      },
      {
        num: "04",
        title: "Launch & optimise",
        desc: "Migration with zero SEO loss, post-launch CRO sprint, and 30 days of bug-fix support included.",
      },
    ],

    proofPoints: [
      "Built for 50,000+ households (Zivayu — D2C Ayurveda)",
      "Direct-booking funnels live on multiple boutique resorts",
      "Quote-in-2-hours B2B export funnels for ISO-certified manufacturers",
    ],

    relatedWorkSlugs: ["zivayu", "the-lush-pods", "swastik"],

    faqs: [
      {
        q: "How much does ecommerce website development cost in India?",
        a: "For a conversion-first Shopify build with custom design, expect ₹1.5L–₹4L. A headless Next.js + Shopify or Sanity build typically starts at ₹6L. We quote against a fixed scope after a free 30-minute strategy call — no surprise change orders.",
      },
      {
        q: "Shopify or custom (Next.js / headless) — which should I choose?",
        a: "Shopify if you want to launch in 4–6 weeks and don't need deep customisation. Headless (Next.js + Shopify Hydrogen, or Sanity + custom backend) if you have unique merchandising logic, multi-market pricing, or want full control over performance and SEO. We help you decide on the strategy call.",
      },
      {
        q: "Do you work with brands outside India?",
        a: "Yes. Most of our work is for India-based D2C and hospitality brands, but we regularly build for clients in the UAE, UK, US and Australia. We work in INR, USD or AED and handle international payment gateways, multi-currency and tax compliance.",
      },
      {
        q: "How long does a typical build take?",
        a: "A Shopify build is usually 4–6 weeks from kickoff. A custom Next.js build with multi-market support is 8–14 weeks. We do not over-promise — we publish a week-by-week plan during scoping.",
      },
      {
        q: "Will my site rank on Google after launch?",
        a: "We ship the SEO foundation — schema, canonical strategy, sitemap, internal linking, fast Core Web Vitals — so the site is ready to rank. Ranking itself comes from content and backlinks over 3–6 months, which our SEO team handles separately.",
      },
      {
        q: "Do you provide support after launch?",
        a: "Every build includes 30 days of bug-fix support. After that, we offer monthly retainers (₹25,000+) for ongoing CRO, A/B testing, content updates and feature work — or you can take the codebase to any developer.",
      },
    ],

    ctaTitle: "Ready to scope your build?",
    ctaSub: "Book a 30-minute strategy call. We'll show you the gap between your current site and the version that actually converts.",
  },

  // ─────────────────────────────────────────────────────────
  // 02 — SEO & Content
  // ─────────────────────────────────────────────────────────
  {
    slug: "seo",
    num: "02",
    icon: "Search",
    industryTag: "SEO · Content · Authority",

    seoTitle: "SEO Agency for D2C Brands & Hotels in India | Earthclique",
    seoDescription:
      "Ecommerce and hospitality SEO that brings buyers, not bots. Technical SEO, content engines and link building for D2C, boutique hotels and B2B in India, UAE, UK, US.",
    primaryKeyword: "seo agency for d2c brands india",
    secondaryKeywords: [
      "ecommerce seo services india",
      "seo for hotels and resorts",
      "shopify seo audit",
      "content marketing for d2c brands",
      "technical seo agency india",
      "seo company in uttarakhand",
    ],

    h1: "SEO that brings customers, not just clicks.",
    heroLead:
      "Technical SEO, content engines and authority-building for D2C brands, boutique hotels and B2B exporters who want compounding organic traffic — not a rented spot on Google Ads.",

    builtFor: [
      {
        label: "D2C brands stuck on paid ads",
        desc: "Your ad CAC is climbing. You need organic search to start covering 30–50% of revenue so the business is no longer Meta-dependent.",
      },
      {
        label: "Hotels paying 18–25% OTA commission",
        desc: "Booking.com and MMT take a quarter of every reservation. We rank you for high-intent stay searches so direct bookings start to dominate.",
      },
      {
        label: "B2B exporters competing with established suppliers",
        desc: "International buyers Google their suppliers. We rank you for the product + country queries that actually generate RFQs.",
      },
    ],

    deliverablesTitle: "What ships every month",
    deliverables: [
      {
        title: "Technical audit & fixes",
        desc: "Core Web Vitals, crawlability, indexation, schema, hreflang, canonicals — fixed and monitored, not just listed in a PDF.",
      },
      {
        title: "Keyword strategy with intent mapping",
        desc: "We map every keyword to a stage (research, comparison, decision) and prioritise the ones that bring buyers — not just traffic.",
      },
      {
        title: "Content engine (4–8 articles/month)",
        desc: "Researched, edited and published. Written by humans, with subject-matter input from you. No AI slop.",
      },
      {
        title: "On-page SEO for every URL",
        desc: "Title tags, meta descriptions, header hierarchy, internal linking, image alt — done at scale across your existing pages.",
      },
      {
        title: "Link building (digital PR + outreach)",
        desc: "Editorial backlinks from real publications in your niche. No PBNs, no link farms, no shortcuts that get you penalised.",
      },
      {
        title: "Monthly reporting that's actually readable",
        desc: "Rankings, traffic, conversions and revenue attribution in one Looker dashboard. Plus a 15-minute Loom from us explaining what changed and why.",
      },
    ],

    processSteps: [
      {
        num: "01",
        title: "Audit & opportunity map",
        desc: "Technical audit + competitor gap analysis. Output: the 50 keywords that will move revenue fastest, ranked by effort.",
      },
      {
        num: "02",
        title: "Quick-win sprint (month 1)",
        desc: "Fix indexation and on-page issues, claim featured snippets you're nearly ranking for, and ship 4 pillar pages.",
      },
      {
        num: "03",
        title: "Content + link engine (month 2+)",
        desc: "Weekly publishing cadence. Monthly outreach campaign. Quarterly content refresh on existing top pages.",
      },
      {
        num: "04",
        title: "Compound & report",
        desc: "Traffic typically inflects between months 4–7. We report weekly, meet monthly, and re-strategise quarterly.",
      },
    ],

    proofPoints: [
      "Hotel content + SEO engines ranking for high-intent stay searches",
      "D2C content driving wellness category keywords",
      "B2B export sites converting organic into RFQ enquiries",
    ],

    relatedWorkSlugs: ["tri-mounts", "zivayu", "swastik"],

    faqs: [
      {
        q: "How much does SEO cost in India?",
        a: "Our retainers start at ₹40,000/month for early-stage brands and ₹80,000–₹1.5L/month for D2C and hospitality clients who want a full content + link-building engine. We don't sell one-off audits — SEO compounds with sustained execution.",
      },
      {
        q: "How long until I see results?",
        a: "Technical fixes and on-page changes show movement within 4–8 weeks. New content typically starts ranking in 3–4 months. Significant revenue impact usually lands between months 5 and 9. Anyone promising results in 30 days is lying.",
      },
      {
        q: "Do you do SEO for Shopify stores?",
        a: "Yes — Shopify is one of our specialisations. We handle the platform's specific quirks: canonical conflicts on collection filters, JSON-LD for products and reviews, blog → product internal linking, and image optimisation through Shopify's CDN.",
      },
      {
        q: "Do you write the content yourself or just publish what I write?",
        a: "We write it. Our writers are humans who research, interview your team for subject-matter depth, and edit for tone. We do not generate articles with ChatGPT — Google's helpful-content updates penalise that approach.",
      },
      {
        q: "Can you help us rank in international markets (UAE, UK, US)?",
        a: "Yes. We work with brands targeting India + GCC + UK + US regularly. Multi-region SEO requires hreflang implementation, separate keyword research per market, and locally-relevant content — all of which we handle.",
      },
      {
        q: "What if my site doesn't have technical SEO foundations yet?",
        a: "We start with a technical sprint in month 1 — schema markup, sitemap, canonical strategy, internal linking, Core Web Vitals. If your site is on a platform that fundamentally can't be optimised (some old CMS), we'll tell you that too.",
      },
    ],

    ctaTitle: "Tell us your top organic keyword.",
    ctaSub: "We'll do a free 60-second teardown of your ranking, your top three competitors, and the fastest path to overtake them.",
  },

  // ─────────────────────────────────────────────────────────
  // 03 — Performance Marketing
  // ─────────────────────────────────────────────────────────
  {
    slug: "performance-marketing",
    num: "03",
    icon: "Target",
    industryTag: "Google Ads · Meta Ads · Tracking",

    seoTitle: "Google & Meta Ads Agency for Ecommerce in India | Performance Marketing",
    seoDescription:
      "Google Ads, Meta Ads and full-funnel performance marketing for D2C brands and boutique hotels. Proper tracking, server-side events, ROAS-led optimisation. India, UAE, UK, US.",
    primaryKeyword: "google ads agency for ecommerce in india",
    secondaryKeywords: [
      "meta ads agency for d2c brands",
      "performance marketing agency for hotels",
      "shopify ads agency india",
      "facebook ads for ecommerce",
      "google ads management for hotels",
    ],

    h1: "Performance ads where every rupee is tracked, measured and optimised.",
    heroLead:
      "Google Ads, Meta Ads, YouTube and full-funnel performance marketing — built on a tracking foundation that survives iOS, cookie deprecation and GA4's quirks. For D2C, hospitality and B2B brands across India, UAE, UK and the US.",

    builtFor: [
      {
        label: "D2C brands spending ₹3L+/month on ads",
        desc: "ROAS is sliding. Frequency is climbing. You need someone who actually understands incrementality, not a dashboard reader.",
      },
      {
        label: "Boutique hotels chasing direct bookings",
        desc: "Meta + Google for hotels is its own discipline. Date-windowed targeting, dynamic creative, OTA-rate parity — we do this every day.",
      },
      {
        label: "Founders who don't trust the agency dashboard",
        desc: "Most agencies show you platform-reported ROAS. We rebuild attribution server-side so you see what actually drove revenue.",
      },
    ],

    deliverablesTitle: "What we run end-to-end",
    deliverables: [
      {
        title: "Tracking that actually works",
        desc: "GA4 + GTM Server-Side + Meta CAPI + offline conversions. Properly de-duplicated. Tested with debug mode before we spend a rupee.",
      },
      {
        title: "Google Ads (Search, Shopping, PMax, YouTube)",
        desc: "Search for intent. Shopping for ecommerce. PMax tuned with proper exclusions. YouTube for top-funnel where it pays.",
      },
      {
        title: "Meta Ads (FB + Instagram + Reels)",
        desc: "ASC for prospecting, structured retargeting, creative-first testing — we work with your in-house creator or our network.",
      },
      {
        title: "Creative strategy & briefs",
        desc: "Your editor produces, our team briefs. Hook-led ad concepts based on what's actually working in your category this month.",
      },
      {
        title: "Landing pages that match the ad",
        desc: "Ad → page mismatch is the silent ROAS killer. We rebuild landing pages aligned to creative, audience and intent.",
      },
      {
        title: "Weekly read-outs in plain English",
        desc: "What worked, what didn't, what we're testing next, and what we need from you. No 40-slide decks.",
      },
    ],

    processSteps: [
      {
        num: "01",
        title: "Account & tracking audit",
        desc: "Inherit your existing accounts, fix the tracking that's almost certainly broken, build a clean baseline.",
      },
      {
        num: "02",
        title: "Funnel mapping & budget plan",
        desc: "Map prospecting, retargeting, brand defence and incrementality test budgets. Agree on the leading metrics we'll be judged on.",
      },
      {
        num: "03",
        title: "Launch & test",
        desc: "Ship the new structure in week 2. First creative round in week 3. Begin incrementality test in week 4.",
      },
      {
        num: "04",
        title: "Iterate weekly",
        desc: "Every Monday: kill underperformers, scale winners, brief next creative round. Monthly strategic review with you.",
      },
    ],

    proofPoints: [
      "Full Meta Pixel + GTM funnels live on multiple hospitality clients",
      "Server-side conversion tracking standard on every D2C build",
      "ROAS-led campaigns operating across India + UAE markets",
    ],

    relatedWorkSlugs: ["the-lush-pods", "zivayu"],

    faqs: [
      {
        q: "What's your minimum ad spend?",
        a: "We're most effective when monthly ad spend is at least ₹2L (India) or USD 5,000 (international). Below that, the data is too thin to optimise meaningfully and our retainer eats too much of the budget.",
      },
      {
        q: "How are management fees structured?",
        a: "Flat retainer based on ad spend complexity, not a % of spend. ₹40,000–₹80,000/month for most D2C and hospitality clients. We don't take % fees because they incentivise burning your budget.",
      },
      {
        q: "Do you do creative production?",
        a: "We do the strategy, briefs and copy. For static and motion creative, we either work with your in-house designer/editor or plug into our network of D2C creators. We can quote production separately if you don't have a team.",
      },
      {
        q: "Will you fix our broken Meta Pixel and GA4 setup?",
        a: "Yes — every onboarding starts with a 1–2 week tracking audit. We rebuild server-side conversions, CAPI for Meta, offline conversions for Google, and proper attribution windows. Tracking is half the battle.",
      },
      {
        q: "Can you target buyers in UAE, UK or US for an India-based brand?",
        a: "Yes. We run multi-region campaigns regularly — most often India + UAE + UK for D2C, and India + global for B2B export. Each market gets its own audience, creative localisation and currency tracking.",
      },
      {
        q: "How fast can you take over our current account?",
        a: "Within 5–7 business days after access is granted. We do not delete your existing campaigns — we run new structure in parallel, prove it works, then phase out the old setup.",
      },
    ],

    ctaTitle: "Send us your ad account.",
    ctaSub: "Free 30-minute audit. We'll show you the three biggest leaks in your current setup — even if you don't hire us.",
  },

  // ─────────────────────────────────────────────────────────
  // 04 — App Development
  // ─────────────────────────────────────────────────────────
  {
    slug: "app-development",
    num: "04",
    icon: "Smartphone",
    industryTag: "Flutter · React Native · Native",

    seoTitle: "Flutter & React Native App Development Company in India",
    seoDescription:
      "Mobile and web apps for D2C brands, hospitality, fintech and wellness — built in Flutter, React Native or native. India, UAE, UK, US clients welcome.",
    primaryKeyword: "flutter app development company india",
    secondaryKeywords: [
      "react native development services",
      "mobile app development for startups india",
      "shopify mobile app development",
      "wellness app development",
      "hospitality app development",
      "app development agency dehradun",
    ],

    h1: "Mobile apps designed around the user, not the brief.",
    heroLead:
      "Flutter, React Native and native iOS/Android apps for D2C brands, wellness companies, boutique hospitality and early-stage startups — built to ship fast, scale gracefully, and not break when feature requests pile up.",

    builtFor: [
      {
        label: "D2C brands launching a native shopping experience",
        desc: "Your customers want push notifications, faster checkout and loyalty in one tap. We build apps that lift LTV without cannibalising your web store.",
      },
      {
        label: "Wellness, fitness & hospitality founders",
        desc: "Booking flows, content libraries, on-device offline mode, native notifications, in-app payments — done properly.",
      },
      {
        label: "Seed-stage founders with a sharp idea",
        desc: "You need a credible MVP in 8–12 weeks, not 12 months. Tight scope, tight code, tight feedback loops.",
      },
    ],

    deliverablesTitle: "What we ship",
    deliverables: [
      {
        title: "Cross-platform (Flutter or React Native)",
        desc: "One codebase for iOS + Android. Native performance for 95% of use cases. Saves 40% on build cost and most of the maintenance overhead.",
      },
      {
        title: "Native iOS / Android when it's the right call",
        desc: "If you need ARKit, advanced notifications, or platform-specific UX, we go native. We'll tell you when it's worth it.",
      },
      {
        title: "Backend & APIs",
        desc: "Node + Fastify, Postgres or Firebase, authentication, push notifications, analytics — wired into a clean, typed API your future team can extend.",
      },
      {
        title: "Offline-first architecture",
        desc: "Local-first state, sync queues, conflict resolution. Your app works on the train, on a mountain, in a basement. (We learned this building for Uttarakhand resorts.)",
      },
      {
        title: "App Store & Play Store submission",
        desc: "Screenshots, store listings, privacy disclosures, review responses — we handle the publishing process end-to-end.",
      },
      {
        title: "Analytics + crash + A/B from day one",
        desc: "Mixpanel/Amplitude, Sentry, Firebase Remote Config. You'll know what users do, where they crash, and how the next feature performed.",
      },
    ],

    processSteps: [
      {
        num: "01",
        title: "Discovery & MVP scope",
        desc: "We pressure-test the idea, define the smallest viable scope that proves the thesis, and write a real spec.",
      },
      {
        num: "02",
        title: "Design & prototype",
        desc: "User flows → wireframes → high-fidelity Figma → clickable prototype tested with 5 real users before we write a line of code.",
      },
      {
        num: "03",
        title: "Build in 2-week sprints",
        desc: "Weekly demo, fortnightly release to TestFlight/Play Internal. You see and use the app as it's built.",
      },
      {
        num: "04",
        title: "Launch & post-launch sprint",
        desc: "Store submission, analytics setup, 30-day stabilisation sprint to fix the bugs only real users find.",
      },
    ],

    proofPoints: [
      "Offline-first Flutter apps shipping in production",
      "Riverpod + Hive + go_router stack used across multiple projects",
      "Production builds running on iOS, Android and web from one codebase",
    ],

    relatedWorkSlugs: ["zivayu", "the-lush-pods"],

    faqs: [
      {
        q: "How much does mobile app development cost in India?",
        a: "An MVP scoped to one core flow typically costs ₹4L–₹10L. A full-featured production app (auth, payments, push, admin panel) ranges ₹10L–₹25L. We quote fixed-scope after a free scoping call.",
      },
      {
        q: "Flutter, React Native or native — which should I pick?",
        a: "Flutter for most consumer apps in 2026 — best UI fidelity, smallest team needed, mature ecosystem. React Native if you have an existing JS/React team. Native iOS/Android if you need deep platform integrations (ARKit, advanced notifications, system-level features). We'll recommend based on your actual requirements.",
      },
      {
        q: "How long does an MVP take?",
        a: "8–12 weeks from kickoff for a focused MVP. 14–20 weeks for a full v1 with payments, admin panel and analytics. We publish a weekly roadmap during scoping so there are no surprises.",
      },
      {
        q: "Will the app work offline?",
        a: "Yes — we default to offline-first architecture. Your app should work without signal. This matters more than people realise (especially for hospitality apps used in remote locations).",
      },
      {
        q: "Do you handle App Store and Play Store submission?",
        a: "Yes. Submission, store listing optimisation, screenshot design, privacy disclosures, review response — all handled. Approval timelines vary (Apple: 1–7 days, Google: 1–3 days).",
      },
      {
        q: "What happens after launch?",
        a: "30 days of bug-fix support included. After that, retainers for ongoing feature development start at ₹60,000/month. You also own the codebase and can take it to any developer.",
      },
    ],

    ctaTitle: "Have an app idea?",
    ctaSub: "Book a 30-minute scoping call. We'll tell you the smallest version of your idea that's worth building first.",
  },

  // ─────────────────────────────────────────────────────────
  // 05 — AI Agents
  // ─────────────────────────────────────────────────────────
  {
    slug: "ai-agents",
    num: "05",
    icon: "Bot",
    industryTag: "AI Agents · WhatsApp · Support Automation",

    seoTitle: "WhatsApp AI Chatbot & Custom AI Agents for Ecommerce | India",
    seoDescription:
      "Custom AI agents and WhatsApp chatbots for D2C, hospitality and B2B — handle support, qualify leads and follow up 24/7. Built and deployed for India, UAE, UK and US brands.",
    primaryKeyword: "whatsapp ai chatbot for ecommerce india",
    secondaryKeywords: [
      "ai customer support agent for d2c",
      "custom ai agent development india",
      "ai sales assistant for shopify",
      "whatsapp business api chatbot",
      "ai lead qualification agent",
    ],

    h1: "AI agents that close, qualify and support — without going off-script.",
    heroLead:
      "Custom AI agents for WhatsApp, web chat and email — built for D2C, hospitality and B2B. They handle support, qualify leads, recover carts and book stays around the clock, in your brand voice, with safety rails that off-the-shelf chatbots can't match.",

    builtFor: [
      {
        label: "D2C brands drowning in support tickets",
        desc: "60% of your tickets are the same five questions. We deploy an agent that handles them in your voice — and escalates anything it shouldn't touch.",
      },
      {
        label: "Hotels & resorts answering WhatsApp at midnight",
        desc: "An AI agent that handles booking enquiries, package questions and date availability while you sleep — then hands the warm lead to your front desk.",
      },
      {
        label: "B2B sales teams losing leads to slow follow-up",
        desc: "Agents that qualify, schedule, and warm-nurture inbound leads in the 5-minute window where they're 9× more likely to convert.",
      },
    ],

    deliverablesTitle: "What we build",
    deliverables: [
      {
        title: "WhatsApp Business API integration",
        desc: "Approved templates, official Meta-cloud API, two-way messaging — no third-party reseller fees, no greylisted numbers.",
      },
      {
        title: "Custom-trained agent in your voice",
        desc: "Fine-tuned on your product catalogue, brand voice, past support tickets and policies. It sounds like you, not ChatGPT.",
      },
      {
        title: "Tool use & system access",
        desc: "The agent can check inventory, look up orders, query availability, book slots, push to your CRM — actual actions, not just chat.",
      },
      {
        title: "Safety guardrails",
        desc: "Hallucination prevention, scope enforcement, sensitive-topic escalation, profanity handling. Critical for any customer-facing agent.",
      },
      {
        title: "Human handoff that works",
        desc: "Clean handoff to your team with full conversation context, sentiment scoring and urgency flag. No customer ever repeats themselves.",
      },
      {
        title: "Analytics & continuous improvement",
        desc: "Every conversation reviewed. Weekly accuracy reports. Monthly retraining on what the agent got wrong.",
      },
    ],

    processSteps: [
      {
        num: "01",
        title: "Audit & scope",
        desc: "Review your existing support tickets, sales conversations, FAQs. Identify the 20% of intents that cover 80% of volume.",
      },
      {
        num: "02",
        title: "Build & train",
        desc: "Build the agent on your stack (OpenAI, Anthropic or Llama hosted), wire in tools, write the guardrails, train on your data.",
      },
      {
        num: "03",
        title: "Shadow mode",
        desc: "Agent runs in shadow — generates responses but doesn't send. You review for 1–2 weeks until confidence is high enough to go live.",
      },
      {
        num: "04",
        title: "Launch & iterate",
        desc: "Go live to a controlled segment first. Expand as accuracy proves out. Weekly review of conversations. Monthly retraining.",
      },
    ],

    proofPoints: [
      "WhatsApp commerce stacks live for D2C brands",
      "Lead-qualifier agents handling inbound enquiries 24/7",
      "Production agents using GPT-4, Claude and locally-hosted Llama variants",
    ],

    relatedWorkSlugs: ["zivayu", "the-lush-pods"],

    faqs: [
      {
        q: "How is this different from a ChatGPT widget on my site?",
        a: "An off-the-shelf widget answers from the public internet. Our agents answer from YOUR knowledge — your catalogue, your policies, your past tickets — and can take actions (check inventory, look up orders, book slots). They're trained on your voice and have guardrails so they don't hallucinate.",
      },
      {
        q: "Can the agent take actions, not just answer questions?",
        a: "Yes — tool use is the most under-rated capability. Our agents check inventory, look up order status, query room availability, create tickets, schedule calls and write to your CRM. They do work, not just talk.",
      },
      {
        q: "What about hallucinations?",
        a: "We use retrieval-augmented generation (RAG) so the agent answers from your verified knowledge, not the LLM's training data. Combined with strict scope enforcement and confidence thresholds, hallucinations drop to a fraction of off-the-shelf solutions.",
      },
      {
        q: "Which LLM do you use?",
        a: "Depends on the use case. GPT-4o or Claude Sonnet for most customer-facing agents (quality matters more than cost). Llama 3 or Mixtral self-hosted when data sovereignty or per-message cost is critical. We'll recommend on the scoping call.",
      },
      {
        q: "How much does a custom AI agent cost?",
        a: "Build: ₹2L–₹6L for a WhatsApp or web agent. Monthly running cost: ₹15,000–₹60,000 depending on volume (LLM API costs + our retainer for monitoring and retraining). At 1,000+ tickets/month, the math against support hires gets very favourable.",
      },
      {
        q: "Will my customers know they're talking to AI?",
        a: "We always recommend disclosure — both for trust and to stay compliant with emerging EU/UAE/Indian regulation. The agent introduces itself as an AI assistant and can hand off to a human at any point.",
      },
    ],

    ctaTitle: "Tell us your top 5 support questions.",
    ctaSub: "We'll show you a 2-minute Loom of an AI agent answering them in your brand voice — before you commit to anything.",
  },
] as const;

export function getServiceDetailBySlug(slug: string): ServiceDetail | undefined {
  return serviceDetails.find((s) => s.slug === slug);
}

export const serviceDetailSlugs: readonly string[] = serviceDetails.map(
  (s) => s.slug
);
