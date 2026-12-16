import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/seo";
import { serviceDetailSlugs } from "@/content/services-detail";
import { locationSlugs } from "@/content/locations";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const root: MetadataRoute.Sitemap = [
    {
      url: SITE_CONFIG.url,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1.0,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = serviceDetailSlugs.map(
    (slug) => ({
      url: `${SITE_CONFIG.url}/services/${slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    })
  );

  const locationRoutes: MetadataRoute.Sitemap = locationSlugs.map((slug) => ({
    url: `${SITE_CONFIG.url}/locations/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...root, ...serviceRoutes, ...locationRoutes];
}
