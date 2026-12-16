/**
 * Per-city landing-page content for `/locations/[slug]`.
 *
 * Each entry is the full structured payload for one SEO-driven city
 * landing page — hero, market context, services, why-us, industries,
 * pricing, FAQs, and CTA. The page route at `app/locations/[slug]/page.tsx`
 * reads from this file via `getLocationBySlug` and `locationSlugs`.
 *
 * Editorial rules followed here:
 *  - No fabricated client numbers, NPS, or growth claims. Stats describe
 *    the *market*, not Earthclique itself.
 *  - Pricing mirrors `content/markets.ts` (the source of truth) so the
 *    landing pages and the on-home Markets section agree.
 *  - Voice + structure mirror `content/services-detail.ts` so the home,
 *    services, and locations all read like the same studio.
 */

export type LocationDetail = {
  slug: string;
  cityName: string;
  countryName: string;
  countryCode: string;
  flag: string;
  bucket: "india" | "global";
  lat: number;
  lng: number;

  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  secondaryKeywords: readonly string[];

  h1: string;
  heroLead: string;

  marketContextTitle: string;
  marketContext: string;
  marketStats: readonly { label: string; value: string }[];

  servicesTitle: string;
  services: readonly { title: string; desc: string }[];

  whyUsTitle: string;
  whyUsBullets: readonly string[];

  industries: readonly { label: string; desc: string }[];

  pricing: readonly { label: string; value: string }[];

  faqs: readonly { q: string; a: string }[];

  ctaTitle: string;
  ctaSub: string;
};

export const locationDetails: readonly LocationDetail[] = [
  // ─────────────────────────────────────────────────────────
  // 01 — Dehradun (HQ, Uttarakhand, India)
  // ─────────────────────────────────────────────────────────
  {
    slug: "dehradun",
    cityName: "Dehradun",
    countryName: "India",
    countryCode: "IN",
    flag: "🇮🇳",
    bucket: "india",
    lat: 30.32,
    lng: 78.03,

    seoTitle: "Web Development & SEO Agency in Dehradun | Earthclique",
    seoDescription:
      "Dehradun-based digital growth studio building Shopify, Next.js websites, SEO and performance marketing for brands across Uttarakhand, India and the world.",
    primaryKeyword: "web development company in dehradun",
    secondaryKeywords: [
      "seo agency dehradun",
      "digital marketing company dehradun uttarakhand",
      "shopify developer dehradun",
      "website design agency rajpur road",
      "performance marketing agency dehradun",
      "ai automation agency uttarakhand",
    ],

    h1: "Earthclique is Dehradun's digital growth studio — built for ambitious brands.",
    heroLead:
      "We're a Dehradun-headquartered team shipping Shopify and Next.js builds, content-led SEO, and performance marketing for resorts, D2C founders, exporters and service businesses across Uttarakhand — and for clients on four continents who fly in for offsites.",

    marketContextTitle: "Why Dehradun is a real digital market — not just a launchpad",
    marketContext:
      "Dehradun anchors a tourism + hospitality belt that runs from Mussoorie to Rishikesh and up to Auli; it's also the educational and administrative capital of Uttarakhand, with a young, English-fluent workforce and a growing base of D2C wellness, organic-food and adventure brands. Buyers here look local first when scope is small, then go global once they need craft they can't find next door — which is where most of our local work lives.",
    marketStats: [
      { label: "State capital", value: "Uttarakhand" },
      { label: "Primary verticals", value: "Hospitality · Wellness · Edu" },
      { label: "Studio HQ since", value: "Day one" },
    ],

    servicesTitle: "What we ship for Dehradun and Uttarakhand brands",
    services: [
      {
        title: "Resort & retreat websites that drive direct bookings",
        desc: "Editorial sites for Mussoorie, Rishikesh and Auli properties — Cloudbeds / Beds24 integrated, OTA-friendly without becoming OTA-dependent.",
      },
      {
        title: "D2C builds for Himalayan wellness brands",
        desc: "Shopify or headless stores for honey, oils, ayurveda, organic and adventure-gear brands shipping pan-India and exporting to GCC and the UK.",
      },
      {
        title: "Local-SEO for service businesses",
        desc: "Doctors, schools, builders, dealerships — schema, Google Business optimisation, and review velocity so you actually show up in the Dehradun map pack.",
      },
      {
        title: "Performance marketing on a tier-2 budget",
        desc: "Meta and Google Ads built for tourism seasonality — peak-season ROAS first, off-season brand-building second, never the other way round.",
      },
    ],

    whyUsTitle: "Why Dehradun founders work with us",
    whyUsBullets: [
      "Local meetings — we'll come to your office, your hotel lobby or our studio in Dehradun, no Zoom-first ceremony.",
      "Tier-1 craft at tier-2 pricing — the same standard we ship to Dubai and London clients, on rupee budgets.",
      "Tourism-aware seasonality planning baked into every site we build for a hospitality client.",
      "Hindi + English content and customer support flows out of the box.",
      "Servers in India for India-first sites — sub-second TTFB on JioFiber and Airtel.",
    ],

    industries: [
      {
        label: "Hospitality & resorts",
        desc: "Mussoorie, Rishikesh and Auli boutique properties moving off OTA-only distribution.",
      },
      {
        label: "Wellness & ayurveda",
        desc: "Himalayan organic, ayurveda and supplement D2C brands selling India + export.",
      },
      {
        label: "Education & coaching",
        desc: "Schools and coaching brands with admissions funnels and content engines.",
      },
      {
        label: "Service businesses",
        desc: "Doctors, dealerships, architects and builders that need to win local search.",
      },
    ],

    pricing: [
      { label: "Typical scope", value: "₹2–6L" },
      { label: "Timeline", value: "4–8 weeks" },
      { label: "Engagement", value: "Project or retainer" },
    ],

    faqs: [
      {
        q: "Where is the Earthclique office in Dehradun?",
        a: "We're based in Dehradun and meet clients in person across the city. We're happy to come to your office, hotel or shortlist a cafe — most discoveries start with a one-hour meeting before any proposal goes out.",
      },
      {
        q: "Do you only work with Dehradun clients?",
        a: "No — Dehradun is the studio HQ but most of our work ships to Mumbai, Delhi, Bangalore and overseas. Being headquartered here keeps our overheads honest, which is good news for every client.",
      },
      {
        q: "How do you price projects for Uttarakhand businesses?",
        a: "We price by scope, not by city. A small business site or local-SEO retainer typically starts at ₹2L; a serious D2C build or a hospitality flagship sits in the ₹4–6L range. We send a fixed quote after a discovery call.",
      },
      {
        q: "Can you help our Mussoorie or Rishikesh resort cut OTA commissions?",
        a: "Yes — that's a large part of our hospitality work. We build the direct-booking funnel (site, photography direction, channel manager integration, Meta + Google ads) so OTAs become acquisition, not your entire revenue source.",
      },
      {
        q: "Do you offer maintenance and SEO retainers after launch?",
        a: "Yes. Most clients move into a small monthly retainer for content, SEO, ads management or product/site updates. We're not the right fit for a one-and-done freelance flip — we want a long relationship.",
      },
    ],

    ctaTitle: "Let's build something out of Dehradun.",
    ctaSub:
      "Hospitality, D2C, exports, services — if you're based in Uttarakhand and ready to invest in your digital presence, we'd love a coffee.",
  },

  // ─────────────────────────────────────────────────────────
  // 02 — Bangalore (Karnataka, India)
  // ─────────────────────────────────────────────────────────
  {
    slug: "bangalore",
    cityName: "Bangalore",
    countryName: "India",
    countryCode: "IN",
    flag: "🇮🇳",
    bucket: "india",
    lat: 12.97,
    lng: 77.59,

    seoTitle: "Shopify & Next.js Development Agency in Bangalore | Earthclique",
    seoDescription:
      "Shopify Plus, Next.js and SEO partner for D2C founders and SaaS companies in Bangalore — conversion-first builds, performance marketing and AI agents.",
    primaryKeyword: "shopify development agency bangalore",
    secondaryKeywords: [
      "next.js development company bangalore",
      "d2c website design agency bangalore",
      "seo agency bangalore koramangala",
      "performance marketing agency bangalore",
      "shopify plus partner india",
      "saas website design bangalore",
    ],

    h1: "Bangalore's D2C and SaaS founders deserve more than a templated theme.",
    heroLead:
      "We partner with Bangalore-based D2C brands and SaaS companies on Shopify Plus migrations, custom Next.js builds, headless commerce, and growth marketing — the kind of work that compounds, not the kind that gets re-platformed in 18 months.",

    marketContextTitle: "Inside the Bangalore growth market",
    marketContext:
      "Bangalore concentrates more sophisticated D2C and SaaS buyers than anywhere else in India: founders who already understand Klaviyo cohorts, attribution decay and Shopify Plus pricing — so the brief is rarely \"make it look good,\" it's \"move my CAC by 20%.\" Competition is real; brands win here on craft, conversion fundamentals and content velocity, not on price.",
    marketStats: [
      { label: "Ecosystem", value: "D2C · SaaS · Fintech" },
      { label: "Common stack", value: "Shopify Plus / Next.js" },
      { label: "Buyer profile", value: "Sophisticated, data-led" },
    ],

    servicesTitle: "What we ship for Bangalore brands and SaaS",
    services: [
      {
        title: "Shopify Plus migrations and re-platforms",
        desc: "Out of basic Shopify, off WooCommerce, off Wix — into a Plus theme or Hydrogen stack designed for the next ₹100 Cr of revenue.",
      },
      {
        title: "Headless commerce on Next.js + Sanity",
        desc: "When Shopify's storefront limits your design or PIM needs, we build a headless front end with Sanity, Contentful or Hygraph powering content.",
      },
      {
        title: "SaaS marketing sites that rank and convert",
        desc: "Long-form programmatic SEO, segment-specific landing pages, integrations directory — built so your homepage doesn't carry every visitor.",
      },
      {
        title: "Klaviyo, Recharge and CDP wiring",
        desc: "Lifecycle flows, RFM segmentation, subscription mechanics and server-side events into a CDP — not the agency-classic spaghetti.",
      },
      {
        title: "Meta + Google performance marketing",
        desc: "Performance-first creatives, server-side CAPI, MMM-style budget allocation across Meta, Google and YouTube — built for Bangalore CAC realities.",
      },
    ],

    whyUsTitle: "Why Bangalore founders pick us over the obvious local agencies",
    whyUsBullets: [
      "Senior people on your account — not a sales person who hands off to a junior team after the deck.",
      "Engineering rigor — TypeScript everywhere, real Git workflow, CI/CD, no zip files emailed at 11pm.",
      "Honest measurement — GA4 + Meta CAPI + server-side conversions wired before launch, so attribution isn't broken in week one.",
      "Headless when you need it, Shopify Plus when you don't — we're not religious about either stack.",
      "Founder-direct communication — Slack, Linear or WhatsApp, your choice, no PM-as-firewall.",
    ],

    industries: [
      {
        label: "D2C scale-ups",
        desc: "Brands past ₹5 Cr ARR re-platforming for the next stage of growth.",
      },
      {
        label: "B2B SaaS",
        desc: "Seed-to-Series B SaaS replacing the founder-built marketing site.",
      },
      {
        label: "Fintech",
        desc: "Lending, neobank and wealth products needing trust-grade marketing sites.",
      },
      {
        label: "Health & wellness D2C",
        desc: "Supplements, beauty and fitness brands selling on Shopify + quick commerce.",
      },
    ],

    pricing: [
      { label: "Typical scope", value: "₹4–10L" },
      { label: "Timeline", value: "6–10 weeks" },
      { label: "Engagement", value: "Project + growth retainer" },
    ],

    faqs: [
      {
        q: "Do you work with Shopify Plus or only basic Shopify?",
        a: "Both. We've shipped from sub-₹50L/year stores on Shopify 2.0 themes through to Plus stores doing nine-figure revenue, and we'll honestly tell you when Plus is overkill for your current stage.",
      },
      {
        q: "Can you handle a re-platform without breaking SEO?",
        a: "Yes — re-platform SEO is one of the riskiest jobs in commerce and we treat it that way. Full URL audit, 301 mapping, canonical strategy, structured data parity check and a content freeze around launch are all standard.",
      },
      {
        q: "We're a SaaS — do you do programmatic SEO?",
        a: "Yes, and we do it without spammy doorway pages. We'll model out the integration / use-case / comparison surface area, pick the high-intent clusters, and build templates that scale to thousands of pages without diluting your domain.",
      },
      {
        q: "How quickly can you start?",
        a: "Discovery within the week, design kickoff usually within two weeks of signing. We deliberately keep the team small so we're not slot-booking projects three months out.",
      },
      {
        q: "Do you offer growth marketing as a retainer?",
        a: "Yes — Meta + Google ads, Klaviyo lifecycle, SEO content production. Most Bangalore clients start with a build and roll into a 6-12 month growth retainer.",
      },
    ],

    ctaTitle: "Build with Bangalore's most demanding founders' standards.",
    ctaSub:
      "If you're a D2C scale-up or a SaaS founder ready for a site that actually contributes to revenue, let's talk.",
  },

  // ─────────────────────────────────────────────────────────
  // 03 — Mumbai (Maharashtra, India)
  // ─────────────────────────────────────────────────────────
  {
    slug: "mumbai",
    cityName: "Mumbai",
    countryName: "India",
    countryCode: "IN",
    flag: "🇮🇳",
    bucket: "india",
    lat: 19.07,
    lng: 72.87,

    seoTitle: "D2C Website & Performance Marketing Agency in Mumbai",
    seoDescription:
      "Mumbai's brand-led D2C, fashion and lifestyle founders' partner for Shopify builds, Meta-first performance marketing, content SEO and Klaviyo lifecycle.",
    primaryKeyword: "d2c website design agency mumbai",
    secondaryKeywords: [
      "shopify development agency mumbai",
      "performance marketing agency mumbai bandra",
      "ecommerce website company mumbai",
      "klaviyo expert mumbai",
      "fashion brand website design india",
      "luxury d2c agency mumbai",
    ],

    h1: "Mumbai's brand-led D2C founders ship faster with us.",
    heroLead:
      "We build conversion-first Shopify and headless stores, performance-marketing engines and editorial brand sites for Mumbai's fashion, beauty, lifestyle and food D2C brands — the kind of work that turns paid traffic into repeat customers, not bounce metrics.",

    marketContextTitle: "Inside Mumbai's D2C market",
    marketContext:
      "Mumbai is India's brand capital — fashion, beauty, lifestyle, F&B and media all concentrate here. The buyers are sophisticated, the talent pool is deep, and the bar for editorial craft is the highest in the country. The competitive question isn't \"who builds Shopify\" — it's \"who builds Shopify with the brand sensibility this category demands and the performance discipline this CAC requires.\"",
    marketStats: [
      { label: "Ecosystem", value: "Fashion · Beauty · F&B · Media" },
      { label: "Common stack", value: "Shopify + Klaviyo + Meta" },
      { label: "Buyer profile", value: "Brand-first, performance-aware" },
    ],

    servicesTitle: "What we ship for Mumbai D2C brands",
    services: [
      {
        title: "Editorial Shopify stores for fashion and beauty",
        desc: "Stores that read like a magazine and convert like a funnel — bespoke product templates, storytelling sections, lookbooks and PDPs that argue for the price.",
      },
      {
        title: "Performance marketing on Meta + Google",
        desc: "Creative-led performance — UGC pipelines, static-vs-video testing, post-iOS14 attribution via server-side CAPI and offline conversions.",
      },
      {
        title: "Klaviyo and retention systems",
        desc: "Welcome, browse-abandon, cart, post-purchase, replenishment, winback — full lifecycle wired with RFM segmentation, not the Klaviyo defaults.",
      },
      {
        title: "Content SEO that builds defensibility",
        desc: "Editorial blogs, product guides, glossary clusters and PR-grade content — so you stop renting traffic from Meta and start owning organic.",
      },
      {
        title: "Brand sites for premium and luxury",
        desc: "If you're playing in the premium tier, your site needs editorial gravity. We design and build like a luxury label, not a templated theme.",
      },
    ],

    whyUsTitle: "Why Mumbai brands work with us",
    whyUsBullets: [
      "Real brand sensibility — we've shipped editorial commerce for D2C wellness, fashion-adjacent and hospitality brands, not just bare-template stores.",
      "Performance marketing that compounds — we'd rather build retention than burn budget chasing fresh CAC every month.",
      "Same-day Mumbai meetings when needed; remote-first delivery the rest of the time.",
      "Full Indian-rupee stack — Razorpay, Cashfree, Shiprocket, GST-compliant invoicing.",
      "Direct access to senior designers and developers — no agency-style PM wall.",
    ],

    industries: [
      {
        label: "Fashion & apparel",
        desc: "Womenswear, menswear, accessories and footwear D2C brands.",
      },
      {
        label: "Beauty & personal care",
        desc: "Skin, hair, makeup and fragrance brands needing editorial weight and lifecycle depth.",
      },
      {
        label: "F&B and HoReCa",
        desc: "Premium F&B D2C and direct-to-consumer alcohol-adjacent brands.",
      },
      {
        label: "Media & creator brands",
        desc: "Creator-led commerce, subscription boxes and digital products.",
      },
    ],

    pricing: [
      { label: "Typical scope", value: "₹4–10L" },
      { label: "Timeline", value: "5–9 weeks" },
      { label: "Engagement", value: "Build + retention retainer" },
    ],

    faqs: [
      {
        q: "Can we meet at your Mumbai office?",
        a: "We don't have a permanent Mumbai office, but we're in the city often and happy to meet at your office, a co-working space or a coffee meeting in Bandra or BKC. Most discovery calls start on Zoom and convert to in-person once we're shortlisted.",
      },
      {
        q: "Do you work with luxury and premium brands?",
        a: "Yes — premium positioning is one of our strongest categories. We've built editorial commerce for clients who needed the gravity of a luxury house, not a generic Shopify theme.",
      },
      {
        q: "What's your typical timeline for a Shopify or headless build?",
        a: "5–9 weeks from kickoff to launch for a Shopify build; 8–12 weeks for headless on Next.js + Sanity. We share a Linear board so you can watch the work in real time.",
      },
      {
        q: "Can you handle Meta and Google ads as well as the build?",
        a: "Yes. Most Mumbai clients start with a build and roll into a 6-12 month performance + retention retainer that covers Meta, Google, Klaviyo and content SEO under one team.",
      },
      {
        q: "How do you handle post-iOS14 attribution?",
        a: "Server-side CAPI for Meta, enhanced conversions for Google, server-side GA4, and an MMM-style budget review every quarter. We don't pretend the Meta dashboard tells the whole truth.",
      },
    ],

    ctaTitle: "Mumbai-grade craft. Performance-grade discipline.",
    ctaSub:
      "If you're a Mumbai D2C founder ready for a partner who treats brand and performance with equal seriousness, let's talk.",
  },

  // ─────────────────────────────────────────────────────────
  // 04 — Delhi NCR (India)
  // ─────────────────────────────────────────────────────────
  {
    slug: "delhi",
    cityName: "Delhi NCR",
    countryName: "India",
    countryCode: "IN",
    flag: "🇮🇳",
    bucket: "india",
    lat: 28.61,
    lng: 77.21,

    seoTitle: "Web Design & SEO Agency in Delhi NCR | Earthclique",
    seoDescription:
      "Earthclique partners with Delhi NCR enterprise, hospitality and D2C brands on Shopify, Next.js, SEO and performance marketing engineered for real growth.",
    primaryKeyword: "web design agency delhi ncr",
    secondaryKeywords: [
      "seo company delhi gurgaon",
      "shopify development noida",
      "ecommerce website design agency delhi",
      "performance marketing agency gurgaon",
      "hospitality website design delhi",
      "enterprise website company noida",
    ],

    h1: "Delhi NCR enterprise, hospitality and D2C — built to compete, built to last.",
    heroLead:
      "We work with Delhi, Gurgaon and Noida brands on Shopify and Next.js builds, enterprise marketing sites, content SEO and full-funnel performance marketing — same studio team you'd find on a London or Dubai engagement, on Delhi timezones.",

    marketContextTitle: "Inside the Delhi NCR market",
    marketContext:
      "Delhi NCR concentrates enterprise marketing buyers, premium hospitality, large D2C portfolios and a deep export-services base — different categories, but all sharing one trait: high competitive pressure and an expectation that the agency operates at corporate-decision speed. Buyers here pay for craft when they can verify it; templated work loses.",
    marketStats: [
      { label: "Ecosystem", value: "Enterprise · Hospitality · D2C" },
      { label: "Hubs", value: "Delhi · Gurgaon · Noida" },
      { label: "Buyer profile", value: "Decisive, brand-quality first" },
    ],

    servicesTitle: "What we ship for Delhi NCR brands",
    services: [
      {
        title: "Enterprise marketing sites on Next.js",
        desc: "Headless CMS, multi-region, multi-language — for large brands that have outgrown WordPress and need a real engineering stack behind the site.",
      },
      {
        title: "Hospitality & luxury hotel websites",
        desc: "Direct-booking funnels for Delhi-based luxury and boutique chains — Cloudbeds, SiteMinder, channel-manager integrated, photography directed end-to-end.",
      },
      {
        title: "Shopify and headless commerce",
        desc: "For Delhi D2C founders building beyond ₹50L/month and needing a site that scales to nine figures without re-platforming again.",
      },
      {
        title: "SEO and content engines",
        desc: "Programmatic SEO, content cluster strategy, internal linking and editorial production — built to compound, not the keyword-stuffing playbook.",
      },
      {
        title: "Performance marketing & lifecycle",
        desc: "Meta, Google, YouTube and email — full-funnel attribution with server-side CAPI, GA4 and CDP integration.",
      },
    ],

    whyUsTitle: "Why Delhi NCR brands work with us",
    whyUsBullets: [
      "Decisive, senior team — no churn through three account managers in a year.",
      "GST-compliant Indian-rupee invoicing, optional INR ↔ USD billing for global parents.",
      "Same-day in-person meetings in Delhi, Gurgaon or Noida when something needs a room, not a Zoom.",
      "Full-stack capability — design, dev, SEO, ads, lifecycle, AI — under one team, not five vendor handoffs.",
      "Confidentiality-first — NDA defaults, separate Slack workspaces, no overlap with competitor clients.",
    ],

    industries: [
      {
        label: "Premium hospitality",
        desc: "Luxury and boutique chains, palace hotels and Delhi-based hospitality groups.",
      },
      {
        label: "Enterprise & B2B",
        desc: "Large Indian businesses needing modern marketing sites with international gravity.",
      },
      {
        label: "Premium D2C",
        desc: "Luxury, jewellery, fashion, fragrance and home D2C brands.",
      },
      {
        label: "Real estate & lifestyle",
        desc: "Branded residential, hospitality-residential and wellness real-estate marketing.",
      },
    ],

    pricing: [
      { label: "Typical scope", value: "₹4–12L" },
      { label: "Timeline", value: "6–12 weeks" },
      { label: "Engagement", value: "Project + ongoing retainer" },
    ],

    faqs: [
      {
        q: "Do you handle enterprise-grade NDA and procurement processes?",
        a: "Yes — most of our Delhi NCR engagements start with an NDA, a vendor-empanelment form and a procurement-cycle conversation. We have GST registration, MSME status and the standard paperwork ready to go.",
      },
      {
        q: "Can you build in Delhi NCR languages other than English?",
        a: "Yes — we build bilingual Hindi/English sites natively and have shipped Punjabi, Bengali and Arabic builds for clients with diaspora-facing audiences.",
      },
      {
        q: "We're a luxury hotel — can you help cut OTA dependency?",
        a: "That's a core part of our hospitality work. We rebuild the direct-booking funnel, design the photography brief, set up Cloudbeds or SiteMinder, and run the meta + paid-search programme so OTAs become discovery, not your whole P&L.",
      },
      {
        q: "How do you bill — INR or USD?",
        a: "Indian clients are billed in INR with GST. We can also bill USD on request for clients with international parent entities or capital-raise reasons. Standard payment terms are 30%/40%/30%.",
      },
      {
        q: "Do you have a Delhi office?",
        a: "Our HQ is Dehradun and we're regularly in Delhi NCR for client meetings. We're happy to meet at your office in Delhi, Gurgaon or Noida — most discoveries become in-person engagements quickly.",
      },
    ],

    ctaTitle: "Delhi NCR-grade ambition. Studio-grade execution.",
    ctaSub:
      "Whether you're scaling a luxury hotel, an enterprise brand or a D2C portfolio, we'd like to talk.",
  },

  // ─────────────────────────────────────────────────────────
  // 05 — Coimbatore (Tamil Nadu, India)
  // ─────────────────────────────────────────────────────────
  {
    slug: "coimbatore",
    cityName: "Coimbatore",
    countryName: "India",
    countryCode: "IN",
    flag: "🇮🇳",
    bucket: "india",
    lat: 11.01,
    lng: 76.96,

    seoTitle: "B2B Export & Manufacturing Website Agency in Coimbatore",
    seoDescription:
      "Export-grade websites, SEO and RFQ funnels for Coimbatore manufacturers, textile mills and engineering exporters — buyer-grade content in English, German and more.",
    primaryKeyword: "b2b website design company coimbatore",
    secondaryKeywords: [
      "manufacturer website design coimbatore",
      "export company website design tamil nadu",
      "textile industry seo agency india",
      "engineering website company coimbatore",
      "rfq funnel website india",
      "iso certified website design coimbatore",
    ],

    h1: "Coimbatore manufacturers and exporters deserve sites international buyers actually trust.",
    heroLead:
      "We build buyer-grade B2B websites, multi-language SEO and quote-funnel systems for Coimbatore-based textile mills, pump and motor manufacturers, foundries and engineering exporters — the kind of sites that turn cold organic search into real RFQs from Europe and the Middle East.",

    marketContextTitle: "Inside the Coimbatore export market",
    marketContext:
      "Coimbatore is one of India's denser industrial belts — textiles, wet grinders, pumps, motors, foundries and engineering exports. Most factories here still rely on relationships, trade shows and a 2010-vintage website that scares away serious overseas buyers. The opportunity isn't more leads; it's better leads — and that requires a site that signals ISO-grade trust before a buyer's first email.",
    marketStats: [
      { label: "Industrial base", value: "Textiles · Pumps · Motors · Foundries" },
      { label: "Export markets", value: "EU · GCC · Africa · SEA" },
      { label: "Common gap", value: "Buyer-grade trust signals" },
    ],

    servicesTitle: "What we ship for Coimbatore manufacturers and exporters",
    services: [
      {
        title: "Buyer-grade B2B websites",
        desc: "ISO-friendly information architecture, product catalogue with specs and downloads, certification gallery, plant tour — built to convert German and Middle-Eastern buyers, not Indian retail.",
      },
      {
        title: "RFQ funnels that get answered in 2 hours",
        desc: "Quote-request forms wired into your sales WhatsApp and CRM, with auto-acknowledgement, technical-spec capture and follow-up sequences.",
      },
      {
        title: "Multi-region B2B SEO",
        desc: "Targeting \"product × country\" queries in English, with optional German, French and Arabic landing pages — the queries your overseas competitors are already ranking for.",
      },
      {
        title: "Trade-show + LinkedIn content engine",
        desc: "Pre and post-show content, sales-enablement collateral and a LinkedIn outreach engine for the BD team — built to compound, not one-off campaigns.",
      },
      {
        title: "ERP / WhatsApp / CRM integration",
        desc: "Tally, Zoho, HubSpot or your in-house ERP — connected so RFQs land where they get actioned, not in someone's inbox.",
      },
    ],

    whyUsTitle: "Why Coimbatore exporters work with us",
    whyUsBullets: [
      "We understand industrial B2B — not just D2C — and the difference between a brochure site and one that earns RFQs.",
      "ISO 9001 / 14001 / certifications gallery treated as a credibility asset, not a checkbox.",
      "Multi-language landing pages for EU and GCC buyers, deployed with hreflang correctly done.",
      "GST-compliant invoicing, MSME registration, comfortable with traditional Indian B2B procurement.",
      "Tamil + English content support, with native-speaker review for export-facing copy.",
    ],

    industries: [
      {
        label: "Textile mills & garments",
        desc: "Spinning, knitting, dyeing and garment exporters serving EU and US retail.",
      },
      {
        label: "Pumps, motors, engineering",
        desc: "Coimbatore's core engineering exports — domestic and submersible pumps, motors, components.",
      },
      {
        label: "Foundries & castings",
        desc: "Iron, steel and non-ferrous castings exporters serving auto, agri and infrastructure buyers.",
      },
      {
        label: "Wet grinders & appliances",
        desc: "Branded wet-grinder and small-appliance manufacturers expanding D2C and export.",
      },
    ],

    pricing: [
      { label: "Typical scope", value: "₹3–8L" },
      { label: "Timeline", value: "6–10 weeks" },
      { label: "Engagement", value: "Build + SEO retainer" },
    ],

    faqs: [
      {
        q: "We're an ISO-certified manufacturer — how do you handle compliance content?",
        a: "Certifications and quality content live on a dedicated section with downloadable PDFs, certification-body logos, audit summaries and a plant-tour module. We've shipped this exact pattern for exporters serving EU and GCC buyers.",
      },
      {
        q: "Can you build the site in multiple languages?",
        a: "Yes — English is the default, and we deploy German, French, Arabic or Spanish landing pages on the same domain with correctly-configured hreflang. Native-speaker review is included in scope.",
      },
      {
        q: "Will you connect the RFQ form to our ERP or WhatsApp?",
        a: "Yes — Tally, Zoho, HubSpot, Salesforce or a custom ERP. We also wire WhatsApp Business API or simple shared-inbox flows so the BD team gets the lead in seconds, not the next morning.",
      },
      {
        q: "How do you handle Coimbatore-specific procurement?",
        a: "We're comfortable with the traditional Indian B2B procurement cycle — printed quotes, GST invoices, MSME status, payment cycles. We're GST-registered and happy to bill on standard 30/40/30 or milestone-based terms.",
      },
      {
        q: "Can you handle a separate trade-show microsite?",
        a: "Yes. We build show-specific landing pages (ITME, ITMA, Hannover Messe etc.) with QR-coded forms and a follow-up content sequence pre-loaded for the BD team.",
      },
    ],

    ctaTitle: "Coimbatore exports deserve a site that does the BD legwork.",
    ctaSub:
      "If you're a manufacturer or exporter ready to win on craft and credibility, not just price, let's talk.",
  },

  // ─────────────────────────────────────────────────────────
  // 06 — Dubai (UAE)
  // ─────────────────────────────────────────────────────────
  {
    slug: "dubai",
    cityName: "Dubai",
    countryName: "UAE",
    countryCode: "AE",
    flag: "🇦🇪",
    bucket: "global",
    lat: 25.2,
    lng: 55.27,

    seoTitle: "Web Design, Shopify & D2C Agency in Dubai | Earthclique",
    seoDescription:
      "Bilingual EN/AR Shopify, Next.js and D2C builds, performance marketing and AI agents for Dubai retail, hospitality and D2C founders — Telr, Network Intl., AED ready.",
    primaryKeyword: "digital marketing agency in dubai",
    secondaryKeywords: [
      "shopify development company dubai",
      "ecommerce website design dubai",
      "bilingual arabic website design uae",
      "performance marketing agency dubai",
      "d2c website design dubai",
      "ai automation agency uae",
    ],

    h1: "Dubai D2C, retail and hospitality founders — bilingual builds, GCC-ready commerce.",
    heroLead:
      "We build bilingual EN/AR Shopify and Next.js stores, brand sites and performance-marketing engines for Dubai retail, D2C and hospitality founders — RTL support out of the box, Telr and Network International gateways, AED tracking and WhatsApp Business commerce flows wired from day one.",

    marketContextTitle: "Inside the Dubai D2C and retail market",
    marketContext:
      "Dubai concentrates GCC retail, hospitality and D2C in one tax-friendly metro: bilingual buyers, premium category expectations, a high paid-traffic norm, and one of the highest mobile-commerce shares in the world. Buyers here pay for craft and speed, but they will also leave a slow or English-only site in seconds — so the table stakes are: fast, bilingual, AED-priced, and gateway-integrated correctly.",
    marketStats: [
      { label: "Market context", value: "GCC retail + hospitality hub" },
      { label: "Languages", value: "Arabic + English (RTL)" },
      { label: "Common gateways", value: "Telr · Network Intl. · Stripe MENA" },
    ],

    servicesTitle: "What we ship for Dubai brands",
    services: [
      {
        title: "Bilingual EN/AR Shopify and headless stores",
        desc: "RTL-correct layout, Arabic typographic detail, AED + multi-currency, locale-aware content — not a Google-translate hack on top of an English theme.",
      },
      {
        title: "Hospitality and direct-booking sites",
        desc: "Dubai resorts, hotels and F&B groups — direct-booking funnels, Cloudbeds / SiteMinder integration, premium photography direction.",
      },
      {
        title: "GCC performance marketing",
        desc: "Meta, Google, Snapchat and TikTok ad engines tuned for AED, with creative localised for Khaleeji audiences — not lifted from your London campaign.",
      },
      {
        title: "WhatsApp Business commerce",
        desc: "WABA-verified catalogues, payment links, conversational checkout and customer-care flows — built around the way Dubai actually shops.",
      },
      {
        title: "AI agents for retail and hospitality",
        desc: "Bilingual concierge and customer-support agents on WhatsApp and web, trained on your catalogue, policies and brand voice.",
      },
    ],

    whyUsTitle: "Why Dubai founders work with us",
    whyUsBullets: [
      "Time-zone overlap — GST is +1:30 of GST, so we're online during your full working day, not catching up overnight.",
      "Bilingual EN/AR builds with RTL handled correctly at the design system level — not retro-fitted with CSS hacks.",
      "Live GCC gateway integrations — Telr, Network International, Stripe MENA, Tabby, Tamara and Cashew, depending on category and basket.",
      "Snapchat and TikTok creative pipelines, not just Meta — because Dubai's media mix isn't Mumbai's.",
      "USD or AED invoicing, simple cross-border contracting, and a studio used to working with mainland and free-zone entities.",
    ],

    industries: [
      {
        label: "Retail & D2C",
        desc: "Fashion, beauty, lifestyle and F&B brands serving UAE and GCC consumers.",
      },
      {
        label: "Hospitality",
        desc: "Hotels, resorts and F&B groups cutting OTA and aggregator dependency.",
      },
      {
        label: "Real estate & lifestyle",
        desc: "Off-plan, branded residences and lifestyle developers needing multilingual marketing sites.",
      },
      {
        label: "Premium services",
        desc: "Wellness, clinics, salons and concierge brands targeting premium UAE audiences.",
      },
    ],

    pricing: [
      { label: "Typical scope", value: "$8–25k" },
      { label: "Timeline", value: "5–9 weeks" },
      { label: "Working hours", value: "GST overlap, full day" },
    ],

    faqs: [
      {
        q: "Do you support Arabic and RTL layout properly?",
        a: "Yes — RTL is baked into the design system from day one, not patched at the end. Arabic typography (line height, justification, numerals), bidirectional handling for mixed content, and locale-aware media are all default.",
      },
      {
        q: "Which payment gateways can you integrate?",
        a: "We've shipped builds with Telr, Network International (NGenius), Stripe MENA, PayTabs, Tabby, Tamara and Cashew — and we'll pick the right one for your category, basket size and chargeback profile, not just the one the customer asked for.",
      },
      {
        q: "Can you handle Snapchat and TikTok ads, not just Meta?",
        a: "Yes — Snapchat Ads Manager and TikTok Ads Manager are part of our standard GCC paid-media stack. We build the creative pipeline for both, not just adapt Meta assets.",
      },
      {
        q: "Do you bill in AED, USD or INR?",
        a: "Mostly USD, AED on request. We're comfortable with mainland and free-zone entities, VAT-compliant invoicing where applicable, and standard 30/40/30 payment terms.",
      },
      {
        q: "How do timezones work for collaboration?",
        a: "India Standard Time is GST+1:30, so we cover your full working day on Slack, WhatsApp or email. Most Dubai clients meet us weekly on Zoom and quarterly in person — we travel.",
      },
    ],

    ctaTitle: "Dubai-grade execution. GCC-aware craft.",
    ctaSub:
      "Whether you're scaling a UAE D2C brand, opening a hospitality property or building a regional retail group, let's talk.",
  },

  // ─────────────────────────────────────────────────────────
  // 07 — London (UK)
  // ─────────────────────────────────────────────────────────
  {
    slug: "london",
    cityName: "London",
    countryName: "United Kingdom",
    countryCode: "GB",
    flag: "🇬🇧",
    bucket: "global",
    lat: 51.5,
    lng: -0.13,

    seoTitle: "Shopify & D2C Web Agency in London | Earthclique",
    seoDescription:
      "Shopify, headless Next.js and SEO partner for London diaspora D2C, hospitality and lifestyle brands — Klaviyo, Stripe UK, VAT-compliant, GMT collaboration.",
    primaryKeyword: "shopify development agency london",
    secondaryKeywords: [
      "d2c website design agency london",
      "klaviyo expert london uk",
      "diaspora brand website agency uk",
      "boutique hospitality website design london",
      "headless ecommerce agency london",
      "ai automation agency uk",
    ],

    h1: "London diaspora D2C, hospitality and lifestyle brands — built right, not just built.",
    heroLead:
      "We partner with London-based founders on Shopify and headless Next.js builds, content-led SEO, and full-funnel performance and lifecycle marketing — VAT-compliant, GBP-priced, and tuned for the UK consumer's expectations on speed, accessibility and aesthetic restraint.",

    marketContextTitle: "Inside the London D2C market",
    marketContext:
      "London buyers are some of the most discerning in commerce: high accessibility expectations, strong opinions on typography and tone, low tolerance for slow sites and patient about brand storytelling. The UK D2C bar is shaped by editorial heritage and a deep agency scene — to compete here, a build needs craft you can't buy templated.",
    marketStats: [
      { label: "Market context", value: "UK + diaspora D2C, hospitality" },
      { label: "Common stack", value: "Shopify · Klaviyo · Recharge" },
      { label: "Compliance", value: "VAT · GDPR · WCAG by default" },
    ],

    servicesTitle: "What we ship for London brands",
    services: [
      {
        title: "Editorial Shopify and headless builds",
        desc: "Premium D2C builds with the typographic and motion craft London buyers expect — fast, accessible, and tuned for UK conversion behaviour.",
      },
      {
        title: "Boutique hospitality websites",
        desc: "Direct-booking funnels for London restaurants, hotels and members' clubs — designed for OpenTable / SevenRooms integration and direct ADR uplift.",
      },
      {
        title: "Klaviyo and Recharge lifecycle",
        desc: "Welcome, browse, cart, post-purchase, subscription, replenishment and winback — the full GBP lifecycle wired around UK shopper rhythms.",
      },
      {
        title: "SEO and content systems",
        desc: "Editorial blog systems, glossary clusters, journal-style content engines and digital PR-grade pieces — built to compound, not to chase last week's algorithm.",
      },
      {
        title: "AI customer-care agents",
        desc: "GDPR-friendly AI agents on web and WhatsApp / email, handling order status, sizing, returns and concierge questions in a brand voice you'd approve.",
      },
    ],

    whyUsTitle: "Why London founders work with us",
    whyUsBullets: [
      "Time-zone overlap that actually works — IST is GMT+4:30 in winter, so our team covers your morning through early evening every day.",
      "VAT-compliant invoicing, GDPR-by-default cookie handling, WCAG 2.2 accessibility built in, not bolted on.",
      "Stripe UK, GoCardless, Shopify Payments, Klarna, Clearpay — UK gateway and BNPL stack integrated correctly.",
      "Klaviyo Master Class-level lifecycle, including UK-specific sending windows and frequency cap discipline.",
      "Same time-zone as our Dubai work, easy for founders splitting time between London and the GCC.",
    ],

    industries: [
      {
        label: "Diaspora D2C",
        desc: "South Asian, MENA and other diaspora brands serving the UK and exporting from the UK.",
      },
      {
        label: "Hospitality",
        desc: "Restaurants, boutique hotels, members' clubs and members-only experiences.",
      },
      {
        label: "Premium lifestyle & beauty",
        desc: "Beauty, fragrance, fashion and home D2C brands competing in a crowded UK market.",
      },
      {
        label: "Services & subscriptions",
        desc: "Subscription boxes, digital products and high-end services targeting UK consumers.",
      },
    ],

    pricing: [
      { label: "Typical scope", value: "£6–20k" },
      { label: "Timeline", value: "5–10 weeks" },
      { label: "Working hours", value: "GMT overlap, full day" },
    ],

    faqs: [
      {
        q: "Do you handle VAT-compliant invoicing for UK clients?",
        a: "Yes — we invoice in GBP with VAT line items as required, work with UK Ltd entities and overseas parent companies, and provide signed engagement letters for procurement and finance teams.",
      },
      {
        q: "Are you GDPR-compliant by default?",
        a: "Yes — GDPR-friendly cookie handling, consent-mode integration with GA4 / Meta, data processing agreements and a documented privacy posture are part of every UK build.",
      },
      {
        q: "Can you integrate Klarna, Clearpay and other UK BNPL?",
        a: "Yes — Klarna, Clearpay and Stripe-hosted BNPL are part of our standard UK gateway stack, with category-appropriate placement on PDPs, cart and checkout.",
      },
      {
        q: "How does the time difference work in practice?",
        a: "India is GMT+4:30 / +5:30 depending on season, which means we're online your full working morning and most of your afternoon. Most UK clients run a weekly Zoom and async daily on Slack or Linear.",
      },
      {
        q: "Are you Shopify Plus partners?",
        a: "We ship Shopify, Shopify Plus and headless Hydrogen builds. We're not religious about which tier — we recommend the right one for your revenue stage, team size and roadmap.",
      },
    ],

    ctaTitle: "London-grade craft. Studio-grade discipline.",
    ctaSub:
      "If you're a London D2C, hospitality or lifestyle founder looking for a partner who's done the work before, let's talk.",
  },

  // ─────────────────────────────────────────────────────────
  // 08 — New York (USA)
  // ─────────────────────────────────────────────────────────
  {
    slug: "new-york",
    cityName: "New York",
    countryName: "United States",
    countryCode: "US",
    flag: "🇺🇸",
    bucket: "global",
    lat: 40.71,
    lng: -74.0,

    seoTitle: "Shopify Plus & D2C Web Agency in New York | Earthclique",
    seoDescription:
      "Shopify Plus migrations, headless Next.js, Klaviyo lifecycle and US-grade performance marketing for New York and NRI-owned D2C brands. USD-priced, EST-overlap.",
    primaryKeyword: "shopify plus agency new york",
    secondaryKeywords: [
      "d2c website design agency nyc",
      "klaviyo expert new york",
      "headless commerce agency usa",
      "nri d2c brand website design",
      "shopify plus migration partner usa",
      "performance marketing agency new york",
    ],

    h1: "New York Shopify Plus brands and NRI-owned D2C — US-grade craft, founder-friendly speed.",
    heroLead:
      "We work with New York-based D2C founders, NRI-owned brands and lifestyle businesses on Shopify Plus migrations, headless Next.js + Hydrogen builds, Klaviyo lifecycle programmes, and post-iOS14 performance marketing — USD-priced, EST/PST overlap, and the same engineering rigor you'd expect from a top US agency.",

    marketContextTitle: "Inside the New York D2C market",
    marketContext:
      "New York is the most competitive D2C market on earth: paid CAC is high, attention is short, and customers expect Shopify Plus-grade speed and Klaviyo-grade lifecycle by default. Brands win here on retention, not acquisition — every site we build for NYC is engineered with LTV math, not AOV math, in mind from day one.",
    marketStats: [
      { label: "Market context", value: "US D2C + NRI-owned brands" },
      { label: "Common stack", value: "Shopify Plus · Klaviyo · Recharge" },
      { label: "Conversion bar", value: "LTV math, not AOV math" },
    ],

    servicesTitle: "What we ship for New York brands",
    services: [
      {
        title: "Shopify Plus migrations and re-platforms",
        desc: "Off basic Shopify, off Magento, off custom WordPress — into Plus with a re-platform playbook that doesn't tank organic traffic or break Klaviyo flows.",
      },
      {
        title: "Headless Next.js + Hydrogen builds",
        desc: "For brands where the Shopify storefront limits design, performance or PIM ambitions — headless builds with Sanity, Contentful or Shopify Hydrogen.",
      },
      {
        title: "Klaviyo, Recharge and Yotpo lifecycle",
        desc: "Welcome, browse, cart, post-purchase, subscription, replenishment, winback — the full US D2C lifecycle stack, wired with offline conversions back into Meta and Google.",
      },
      {
        title: "Post-iOS14 performance marketing",
        desc: "Server-side CAPI for Meta, enhanced conversions for Google, server-side GA4, and an MMM-style budget review every quarter — because the dashboard alone lies.",
      },
      {
        title: "AI agents and operational automation",
        desc: "Customer-care AI, returns assistants, order-status agents and internal ops automation — built on tooling you can actually maintain.",
      },
    ],

    whyUsTitle: "Why New York founders work with us",
    whyUsBullets: [
      "Senior, US-comfortable team — most of us have worked with North American brands before and understand the working norms.",
      "USD invoicing, US-friendly contracting, and IP terms that work for US incorporation, VC investors and acquihires.",
      "EST and PST overlap every day — IST is EST+9:30, so our afternoon is your morning kickoff.",
      "Server-side conversion tracking treated as launch-critical, not an afterthought — we're not pretending iOS14 didn't happen.",
      "Klaviyo and Recharge experience deep enough to skip the agency-fluff onboarding deck.",
    ],

    industries: [
      {
        label: "D2C scale-ups",
        desc: "Brands past $1M ARR ready for Plus and a real lifecycle programme.",
      },
      {
        label: "NRI-owned brands",
        desc: "Indian-founder-led brands operating in the US — apparel, beauty, F&B, wellness, home.",
      },
      {
        label: "Subscription & wellness",
        desc: "Subscription D2C, supplements and wellness brands needing Recharge depth and LTV discipline.",
      },
      {
        label: "Premium lifestyle & home",
        desc: "Premium home, beauty, fragrance and lifestyle D2C with editorial brand expectations.",
      },
    ],

    pricing: [
      { label: "Typical scope", value: "$15–40k" },
      { label: "Timeline", value: "8–14 weeks" },
      { label: "Working hours", value: "EST/PST overlap" },
    ],

    faqs: [
      {
        q: "Are you a Shopify Plus Partner?",
        a: "We ship Shopify Plus builds and migrations regularly and can engage either independently or through the Plus Partner programme depending on the client's preference.",
      },
      {
        q: "How do you handle US contracting and IP?",
        a: "USD-billed, US-comfortable contracts, IP assignment on payment, mutual NDAs as default, and SOC-2-friendly internal practices. Investors and acquirers reviewing the work-product history won't find surprises.",
      },
      {
        q: "Can you handle post-iOS14 attribution properly?",
        a: "Yes — server-side CAPI for Meta, enhanced conversions for Google, server-side GA4, offline event uploads from Shopify, and quarterly MMM-style budget review. We don't pretend Meta's dashboard is the source of truth.",
      },
      {
        q: "We're an NRI-founded brand — can you handle US + India in parallel?",
        a: "Yes — many of our US clients are Indian founders operating brands stateside. We're comfortable working with multi-entity setups, USD + INR billing splits and shared design systems across markets.",
      },
      {
        q: "Do you offer growth marketing as a retainer?",
        a: "Yes — Meta, Google, TikTok, Klaviyo and content SEO under a single retainer team. Most NYC clients start with a build and roll into a 6-12 month growth engagement.",
      },
    ],

    ctaTitle: "NYC-grade ambition. Studio-grade discipline.",
    ctaSub:
      "If you're a US founder ready for a partner who treats craft, conversion and retention with equal seriousness, let's talk.",
  },

  // ─────────────────────────────────────────────────────────
  // 09 — Singapore
  // ─────────────────────────────────────────────────────────
  {
    slug: "singapore",
    cityName: "Singapore",
    countryName: "Singapore",
    countryCode: "SG",
    flag: "🇸🇬",
    bucket: "global",
    lat: 1.35,
    lng: 103.82,

    seoTitle: "SaaS & Fintech Web Agency in Singapore | Earthclique",
    seoDescription:
      "Next.js, Shopify and AI-agent partner for Singapore SaaS, fintech and APAC D2C brands. Multi-currency, PDPA-compliant, SGT working overlap.",
    primaryKeyword: "web development agency singapore",
    secondaryKeywords: [
      "saas marketing website agency singapore",
      "fintech website design singapore",
      "next.js development company sg",
      "pdpa compliant website agency",
      "ai automation agency singapore",
      "apac d2c website design",
    ],

    h1: "Singapore SaaS, fintech and APAC brands — engineered marketing, not marketing engineering.",
    heroLead:
      "We partner with Singapore-based SaaS, fintech and APAC consumer founders on Next.js marketing sites, headless commerce builds, AI automation and full-funnel growth — PDPA-compliant, multi-currency by default, and tuned for the technical buyers Singapore attracts.",

    marketContextTitle: "Inside the Singapore SaaS and fintech market",
    marketContext:
      "Singapore is APAC's quiet centre of B2B SaaS, fintech and regulated consumer products — a market where buyers read your engineering blog before they read your pricing page, expect SOC 2 / ISO 27001 maturity, and pay for craft once they trust the team behind it. Most marketing sites in this category underperform because they're built by ad agencies, not engineering-fluent teams.",
    marketStats: [
      { label: "Ecosystem", value: "SaaS · Fintech · APAC consumer" },
      { label: "Common stack", value: "Next.js · Stripe · Segment" },
      { label: "Compliance", value: "PDPA · MAS · SOC 2-aware" },
    ],

    servicesTitle: "What we ship for Singapore brands",
    services: [
      {
        title: "SaaS marketing sites that rank",
        desc: "Next.js + Sanity / Contentful builds with programmatic SEO, integrations directories and product-tour pages — engineered for technical buyers, not marketing fluff.",
      },
      {
        title: "Fintech and regulated-product sites",
        desc: "MAS-aware copy posture, PDPA-default privacy, accessibility, multi-language Chinese / Bahasa / Tagalog support — trust-grade marketing for regulated buyers.",
      },
      {
        title: "Headless APAC commerce",
        desc: "Shopify Plus or headless Next.js + Stripe for APAC D2C, with multi-currency (SGD, USD, AUD, JPY, HKD) and locale-aware checkout.",
      },
      {
        title: "AI agents and ops automation",
        desc: "Bilingual AI agents on WhatsApp, Telegram and Slack — for sales, support and internal ops. We've built these for SaaS, fintech and consumer brands.",
      },
      {
        title: "Performance marketing across APAC",
        desc: "Meta, Google, LinkedIn (for B2B), TikTok and YouTube ads tuned for SGT and regional time zones, with PDPA-compliant tracking.",
      },
    ],

    whyUsTitle: "Why Singapore founders work with us",
    whyUsBullets: [
      "Engineering-fluent — we ship TypeScript marketing sites with the same discipline your engineering team applies to the product.",
      "PDPA-compliant lead capture, consent-mode tracking, and clear data-processing posture by default.",
      "Multi-currency commerce wired correctly — SGD, USD, AUD, JPY, HKD with locale-aware checkout.",
      "Working-hours overlap — IST is SGT-2:30, so we're online your full morning and most of your afternoon every day.",
      "Comfortable with Singapore Pte Ltd, US C-corp and India private-limited entity structures — common in APAC SaaS.",
    ],

    industries: [
      {
        label: "B2B SaaS",
        desc: "Seed-to-Series C SaaS brands needing real marketing sites and content programmes.",
      },
      {
        label: "Fintech",
        desc: "Lending, payments, wealth and neobank products needing trust-grade marketing.",
      },
      {
        label: "APAC D2C",
        desc: "Beauty, F&B and wellness D2C brands operating across Singapore, Malaysia, Indonesia and Australia.",
      },
      {
        label: "AI and ops products",
        desc: "AI-native and dev-tooling brands needing engineering-first marketing.",
      },
    ],

    pricing: [
      { label: "Typical scope", value: "$10–30k" },
      { label: "Timeline", value: "6–12 weeks" },
      { label: "Working hours", value: "SGT overlap, full day" },
    ],

    faqs: [
      {
        q: "Do you handle PDPA-compliant lead capture and tracking?",
        a: "Yes — consent-mode-first analytics, PDPA-compliant cookie handling, documented data-processing posture and integrations with CRMs (HubSpot, Salesforce) that respect consent state.",
      },
      {
        q: "Can you build multi-currency APAC commerce?",
        a: "Yes — Shopify Plus or headless Next.js with Stripe APAC, supporting SGD, USD, AUD, JPY, HKD and MYR with locale-aware checkout and tax handling.",
      },
      {
        q: "We're an early-stage SaaS — do you do programmatic SEO?",
        a: "Yes — modelled around integration / use-case / comparison surfaces, with templates that scale to thousands of pages without diluting your domain. We share the strategy doc before writing a single line of code.",
      },
      {
        q: "How does the time difference work?",
        a: "IST is SGT-2:30, so we're online your full morning and through to about 4 PM SGT every day. Most Singapore clients run a weekly Zoom and async daily on Slack or Linear.",
      },
      {
        q: "Do you bill in SGD, USD or INR?",
        a: "USD by default; SGD on request. We're comfortable with Singapore Pte Ltd, US C-corp and India entity structures — invoicing and contracts can be split across multiple entities if needed.",
      },
    ],

    ctaTitle: "Engineering-fluent marketing. APAC-ready execution.",
    ctaSub:
      "If you're a Singapore SaaS, fintech or APAC consumer founder ready for a partner who reads your engineering blog first, let's talk.",
  },
] as const;

export const locationSlugs = locationDetails.map((l) => l.slug);

export function getLocationBySlug(slug: string): LocationDetail | undefined {
  return locationDetails.find((l) => l.slug === slug);
}
