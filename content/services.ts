export type Service = {
  num: string;
  icon: string;
  title: string;
  description: string;
  href: string;
  isProduct?: boolean;
};

export const services: readonly Service[] = [
  {
    num: "01",
    icon: "Layout",
    title: "Websites & Development",
    description:
      "Fast, custom, conversion-first sites and stores — built to load quick, rank well, and turn visitors into enquiries.",
    href: "/services/web-development",
  },
  {
    num: "02",
    icon: "Search",
    title: "SEO & Content",
    description:
      "Content engines and technical SEO that win high-intent searches and bring in leads already looking to buy.",
    href: "/services/seo",
  },
  {
    num: "03",
    icon: "Target",
    title: "Performance Marketing",
    description:
      "Google & Meta campaigns with proper tracking and pixels — every rupee and dollar measured and optimised.",
    href: "/services/performance-marketing",
  },
  {
    num: "04",
    icon: "Smartphone",
    title: "App Development",
    description:
      "Mobile and web apps designed around real user behaviour — clean, scalable, built to keep people coming back.",
    href: "/services/app-development",
  },
  {
    num: "05",
    icon: "Bot",
    title: "AI Agents",
    description:
      "Custom AI agents that handle support, qualification and follow-ups around the clock — so leads never go cold.",
    href: "/services/ai-agents",
  },
  {
    num: "06",
    icon: "Workflow",
    title: "Nexus AI",
    description:
      "Our marketing-automation engine — capture, nurture and convert leads on autopilot across WhatsApp, email and web.",
    href: "/#nexus-ai",
    isProduct: true,
  },
] as const;
