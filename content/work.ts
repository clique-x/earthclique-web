export type ProjectCategory = "ecom" | "hospitality" | "b2b";

export type Project = {
  slug: string;
  title: string;
  url: string;
  category: ProjectCategory;
  industryTag: string;
  services: string[];
  result: string;
  cover: string;
  heroTall: string;
  heroTallHeight: number;
  detail: string;
  mobile: string;
  mobileHeight: number;
  scrollDuration?: number;
  mobileScrollDuration?: number;
  featured?: boolean;
};

export const work: readonly Project[] = [
  {
    slug: "zivayu",
    title: "Zivayu",
    url: "https://zivayu.com",
    category: "ecom",
    industryTag: "Wellness · D2C",
    services: ["E-commerce Dev", "Brand", "SEO", "CRO", "WhatsApp"],
    result:
      "Conversion-first Ayurvedic D2C store with a rewards system, doshic consultations, and WhatsApp commerce — **built for 50,000+ households**.",
    cover: "/work/zivayu.jpg",
    heroTall: "/work/zivayu-hero.jpg",
    heroTallHeight: 10435,
    detail: "/work/zivayu-detail.jpg",
    mobile: "/work/zivayu-mobile.jpg",
    mobileHeight: 8794,
    scrollDuration: 28,
    mobileScrollDuration: 26,
    featured: true,
  },
  {
    slug: "the-lush-pods",
    title: "The Lush Pods",
    url: "https://thelushpods.com",
    category: "hospitality",
    industryTag: "Boutique Resort · Manali",
    services: ["Web Design", "Booking", "Pixel + GTM"],
    result:
      "Boutique forest-resort site with a **direct-booking experience** plus full Meta Pixel and Google Tag Manager funnel tracking.",
    cover: "/work/lush-pods.jpg",
    heroTall: "/work/lush-pods-hero.jpg",
    heroTallHeight: 8310,
    detail: "/work/lush-pods-detail.jpg",
    mobile: "/work/lush-pods-mobile.jpg",
    mobileHeight: 10209,
    scrollDuration: 24,
    mobileScrollDuration: 28,
  },
  {
    slug: "tri-mounts",
    title: "Tri-Mounts",
    url: "https://hoteltrimounts.com",
    category: "hospitality",
    industryTag: "Boutique Stay · Tirthan Valley",
    services: ["SEO", "Content", "Web Design"],
    result:
      "Boutique Tirthan retreat powered by a **content + SEO engine** — ranking for high-intent searches and converting organic into direct enquiries.",
    cover: "/work/tri-mounts.jpg",
    heroTall: "/work/tri-mounts-hero.jpg",
    heroTallHeight: 8298,
    detail: "/work/tri-mounts-detail.jpg",
    mobile: "/work/tri-mounts-mobile.jpg",
    mobileHeight: 12983,
    scrollDuration: 26,
    mobileScrollDuration: 30,
  },
  {
    slug: "swastik",
    title: "Swastik Metal Industries",
    url: "https://swastikmetalindustries.com",
    category: "b2b",
    industryTag: "B2B · Industrial · Export",
    services: ["Custom Dev", "B2B Lead Gen", "Export"],
    result:
      "Custom B2B site for an ISO-certified metal supplier with a **quote-in-2-hours lead funnel** serving pan-India and exporting worldwide.",
    cover: "/work/swastik.jpg",
    heroTall: "/work/swastik-hero.jpg",
    heroTallHeight: 11044,
    detail: "/work/swastik-detail.jpg",
    mobile: "/work/swastik-mobile.jpg",
    mobileHeight: 18120,
    scrollDuration: 30,
    mobileScrollDuration: 34,
  },
] as const;

export type WorkFilter = "all" | ProjectCategory;

export const FILTERS: ReadonlyArray<{ label: string; value: WorkFilter }> = [
  { label: "All work", value: "all" },
  { label: "E-commerce", value: "ecom" },
  { label: "Hospitality", value: "hospitality" },
  { label: "B2B / Industrial", value: "b2b" },
];
