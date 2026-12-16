export type ApproachItem = {
  num: string;
  title: string;
  description: string;
};

export const approach: readonly ApproachItem[] = [
  {
    num: "01",
    title: "Discover",
    description:
      "We dig into your market, audience and competitors to find where the real growth is hiding.",
  },
  {
    num: "02",
    title: "Build",
    description:
      "We design and develop a fast, beautiful site or app engineered to convert from day one.",
  },
  {
    num: "03",
    title: "Automate",
    description:
      "We plug in Nexus AI and smart agents so leads are captured and nurtured automatically.",
  },
  {
    num: "04",
    title: "Scale",
    description:
      "We run SEO and paid media, measure everything, and double down on what brings revenue.",
  },
] as const;
