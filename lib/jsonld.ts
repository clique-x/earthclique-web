import { SITE_CONFIG } from "@/lib/seo";

type FAQ = { q: string; a: string };

const AREA_SERVED = [
  { "@type": "Country", name: "India" },
  { "@type": "Country", name: "United Arab Emirates" },
  { "@type": "Country", name: "United Kingdom" },
  { "@type": "Country", name: "United States" },
] as const;

export function serviceJsonLd(opts: {
  name: string;
  description: string;
  slug: string;
  serviceType: string;
}) {
  const url = `${SITE_CONFIG.url}/services/${opts.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType,
    url,
    areaServed: AREA_SERVED,
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  };
}

export function faqPageJsonLd(faqs: readonly FAQ[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
}

export function breadcrumbJsonLd(
  crumbs: readonly { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_CONFIG.url}${c.path}`,
    })),
  };
}

/**
 * Location-page Service schema — narrower `areaServed` than the global
 * Service schema: tied to a specific city (with lat/lng) so Google
 * understands this page is the canonical "we serve <city>" entry.
 * Combine with `breadcrumbJsonLd` and `faqPageJsonLd` for the full
 * structured-data set on every location landing page.
 */
export function localServiceJsonLd(opts: {
  cityName: string;
  countryName: string;
  countryCode: string;
  lat: number;
  lng: number;
  slug: string;
  h1: string;
  description: string;
}) {
  const url = `${SITE_CONFIG.url}/locations/${opts.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.h1,
    description: opts.description,
    serviceType: "Digital growth studio",
    url,
    areaServed: {
      "@type": "City",
      name: opts.cityName,
      containedInPlace: {
        "@type": "Country",
        name: opts.countryName,
        identifier: opts.countryCode,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: opts.lat,
        longitude: opts.lng,
      },
    },
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  };
}
