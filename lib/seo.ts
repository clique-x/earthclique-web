import type { Metadata } from "next";

export const SITE_CONFIG = {
  name: "Earthclique Technologies",
  description:
    "Digital growth studio building websites, SEO, performance marketing, app development and AI automation for ambitious brands across India and worldwide.",
  url: "https://earthclique.com",
  ogImage: "/og-default.png",
  locale: "en_IN",
} as const;

type GetMetadataOptions = {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
};

function joinUrl(base: string, path: string): string {
  if (!path || path === "/") return base;
  const trimmedBase = base.replace(/\/$/, "");
  const trimmedPath = path.startsWith("/") ? path : `/${path}`;
  return `${trimmedBase}${trimmedPath}`;
}

export function getMetadata(opts: GetMetadataOptions = {}): Metadata {
  const path = opts.path ?? "/";
  const isRoot = path === "/";
  const title = opts.title
    ? `${opts.title} — Earthclique`
    : SITE_CONFIG.name;
  const description = opts.description ?? SITE_CONFIG.description;
  const canonicalUrl = joinUrl(SITE_CONFIG.url, path);
  const ogImage = opts.ogImage ?? SITE_CONFIG.ogImage;

  return {
    metadataBase: new URL(SITE_CONFIG.url),
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en-IN": canonicalUrl,
        en: canonicalUrl,
      },
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title,
      description,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: opts.noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    icons: {
      icon: "/favicon.ico",
    },
    applicationName: SITE_CONFIG.name,
    authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.name,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    ...(isRoot ? {} : {}),
  };
}
