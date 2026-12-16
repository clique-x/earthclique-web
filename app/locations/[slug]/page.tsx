import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getLocationBySlug,
  locationSlugs,
} from "@/content/locations";
import { getMetadata } from "@/lib/seo";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  localServiceJsonLd,
} from "@/lib/jsonld";
import LocationHero from "@/components/locations/Hero";
import MarketContext from "@/components/locations/MarketContext";
import ServicesGrid from "@/components/locations/ServicesGrid";
import Industries from "@/components/locations/Industries";
import WhyUs from "@/components/locations/WhyUs";
import FAQ from "@/components/services/detail/FAQ";
import CTA from "@/components/services/detail/CTA";

type RouteParams = { slug: string };

export async function generateStaticParams(): Promise<RouteParams[]> {
  return locationSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) return getMetadata({ noIndex: true });

  return {
    ...getMetadata({
      title: loc.seoTitle,
      description: loc.seoDescription,
      path: `/locations/${slug}`,
    }),
    keywords: [loc.primaryKeyword, ...loc.secondaryKeywords],
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) notFound();

  const jsonLdBlocks = [
    localServiceJsonLd({
      cityName: loc.cityName,
      countryName: loc.countryName,
      countryCode: loc.countryCode,
      lat: loc.lat,
      lng: loc.lng,
      slug: loc.slug,
      h1: loc.h1,
      description: loc.seoDescription,
    }),
    faqPageJsonLd(loc.faqs),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Locations", path: "/#markets" },
      { name: loc.cityName, path: `/locations/${loc.slug}` },
    ]),
  ];

  return (
    <>
      {jsonLdBlocks.map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}

      <LocationHero
        cityName={loc.cityName}
        countryName={loc.countryName}
        flag={loc.flag}
        h1={loc.h1}
        heroLead={loc.heroLead}
      />

      <MarketContext
        title={loc.marketContextTitle}
        body={loc.marketContext}
        stats={loc.marketStats}
      />

      <ServicesGrid title={loc.servicesTitle} items={loc.services} />

      <WhyUs
        title={loc.whyUsTitle}
        bullets={loc.whyUsBullets}
        pricing={loc.pricing}
      />

      <Industries items={loc.industries} />

      <FAQ items={loc.faqs} />

      <CTA title={loc.ctaTitle} sub={loc.ctaSub} />
    </>
  );
}
