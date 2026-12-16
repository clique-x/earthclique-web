export type MarketSegment = {
  id: string;
  label: string;
  /** Short focus blurb (60-90 chars) */
  blurb: string;
  /** Three quick stats — short labels, concrete values */
  stats: ReadonlyArray<{ label: string; value: string }>;
  /** Bullets — what we ship specifically for this segment */
  bullets: ReadonlyArray<string>;
  /** Featured work — slug from /work or /services to link to */
  featured?: {
    label: string;
    href: string;
  };
};

export type Market = {
  id: "india" | "global";
  flag: string;
  title: string;
  description: string;
  /** Animated count-up badge at the top of the card */
  activeCount: number;
  activeLabel: string;
  segments: ReadonlyArray<MarketSegment>;
};

export const markets: readonly Market[] = [
  // ─────────────────────────────────────────────────────────────────
  {
    id: "india",
    flag: "For Indian brands",
    title: "Growth that respects the rupee.",
    description:
      "Efficient, mobile-first builds that help ambitious Indian businesses out-market competitors without burning budget.",
    activeCount: 12,
    activeLabel: "Active India projects",
    segments: [
      {
        id: "d2c",
        label: "D2C",
        blurb:
          "Conversion-first Shopify or headless stores with WhatsApp commerce and COD-friendly flows.",
        stats: [
          { label: "Typical scope", value: "₹3–8L" },
          { label: "Timeline", value: "4–8 wk" },
          { label: "Focus", value: "CRO + retention" },
        ],
        bullets: [
          "WhatsApp commerce + COD checkout flows",
          "GA4 + Meta CAPI server-side tracking from day one",
          "Editorial brand storytelling, not template aesthetics",
        ],
        featured: {
          label: "Zivayu — D2C wellness, 50k+ households",
          href: "/#work",
        },
      },
      {
        id: "hospitality",
        label: "Hospitality",
        blurb:
          "Boutique resort & retreat sites that turn organic and meta-ad traffic into direct bookings, killing OTA commissions.",
        stats: [
          { label: "Typical scope", value: "₹2–5L" },
          { label: "Timeline", value: "4–6 wk" },
          { label: "Focus", value: "Direct booking" },
        ],
        bullets: [
          "Direct-booking funnels with Cloudbeds / Beds24",
          "Meta Pixel + GTM tracking, content-SEO engine",
          "Property-grade photography & motion direction",
        ],
        featured: {
          label: "The Lush Pods — Manali boutique resort",
          href: "/#work",
        },
      },
      {
        id: "b2b",
        label: "B2B Export",
        blurb:
          "ISO-grade B2B sites that earn trust with international buyers and convert organic into RFQ enquiries.",
        stats: [
          { label: "Typical scope", value: "₹3–7L" },
          { label: "Timeline", value: "6–10 wk" },
          { label: "Focus", value: "Lead funnel" },
        ],
        bullets: [
          "Quote-in-2-hours RFQ funnel + WhatsApp escalation",
          "Multi-region SEO targeting product × country queries",
          "Compliance, certifications & buyer-grade product pages",
        ],
        featured: {
          label: "Swastik Metal Industries — ISO-certified exporter",
          href: "/#work",
        },
      },
      {
        id: "wellness",
        label: "Wellness",
        blurb:
          "Ayurveda, fitness & wellness brands needing the editorial gravity of a luxury label, not a typical D2C theme.",
        stats: [
          { label: "Typical scope", value: "₹4–10L" },
          { label: "Timeline", value: "6–10 wk" },
          { label: "Focus", value: "Brand depth" },
        ],
        bullets: [
          "Doshic / quiz-based product discovery",
          "Subscription + WhatsApp consult flows",
          "Editorial content engine for SEO authority",
        ],
        featured: {
          label: "Zivayu — Ayurvedic editorial commerce",
          href: "/#work",
        },
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  {
    id: "global",
    flag: "For global brands",
    title: "Premium craft, real expertise.",
    description:
      "Not a cheap offshore shop — a product-led studio with its own AI platform, delivering work that competes with agencies anywhere.",
    activeCount: 6,
    activeLabel: "Active global projects",
    segments: [
      {
        id: "uae",
        label: "UAE 🇦🇪",
        blurb:
          "GCC retail, D2C & hospitality clients — Arabic + English builds, AED tracking and locally-compliant flows.",
        stats: [
          { label: "Typical scope", value: "$8–25k" },
          { label: "Timeline", value: "5–9 wk" },
          { label: "Working hrs", value: "GST overlap" },
        ],
        bullets: [
          "Bilingual EN/AR builds, RTL support out of the box",
          "GCC payment gateways (Telr, Network Intl., Stripe MENA)",
          "WhatsApp Business API + Snapchat/Meta media",
        ],
        featured: {
          label: "Performance Marketing — GCC playbook",
          href: "/services/performance-marketing",
        },
      },
      {
        id: "uk",
        label: "UK 🇬🇧",
        blurb:
          "Diaspora-owned D2C, hospitality & service brands — GMT collaboration, GBP commerce, UK ad ecosystem.",
        stats: [
          { label: "Typical scope", value: "£6–20k" },
          { label: "Timeline", value: "5–10 wk" },
          { label: "Working hrs", value: "GMT overlap" },
        ],
        bullets: [
          "GBP gateways (Stripe UK, GoCardless, Shopify Payments)",
          "VAT-compliant invoicing & UK Ltd onboarding",
          "Klaviyo + Recharge / subscription flows",
        ],
        featured: {
          label: "SEO — Hospitality vertical",
          href: "/services/seo",
        },
      },
      {
        id: "usa",
        label: "USA 🇺🇸",
        blurb:
          "Shopify Plus, NRI-owned D2C and US-based SaaS — PST/EST overlap, USD tracking, US-grade conversion craft.",
        stats: [
          { label: "Typical scope", value: "$15–40k" },
          { label: "Timeline", value: "8–14 wk" },
          { label: "Working hrs", value: "EST/PST overlap" },
        ],
        bullets: [
          "Shopify Plus migrations & Klaviyo lifecycle",
          "Server-side CAPI + offline conversions for iOS-blind era",
          "US incorporation-friendly contracting and IP terms",
        ],
        featured: {
          label: "Web Development — Headless stack",
          href: "/services/web-development",
        },
      },
      {
        id: "sin",
        label: "Singapore 🇸🇬",
        blurb:
          "APAC fintech & SaaS — SGD/USD tracking, GMT+8 overlap, regional compliance and multi-currency by default.",
        stats: [
          { label: "Typical scope", value: "$10–30k" },
          { label: "Timeline", value: "6–12 wk" },
          { label: "Working hrs", value: "SGT overlap" },
        ],
        bullets: [
          "Multi-currency commerce + Stripe Asia gateway",
          "PDPA-compliant lead capture & CRM integration",
          "AI agent flows on WhatsApp + Telegram",
        ],
        featured: {
          label: "AI Agents — SaaS support automation",
          href: "/services/ai-agents",
        },
      },
    ],
  },
] as const;
