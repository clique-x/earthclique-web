import { SITE_CONFIG } from "@/lib/seo";

type BreadcrumbItem = {
  name: string;
  /** Absolute URL or path relative to SITE_CONFIG.url */
  url: string;
};

type BreadcrumbSchemaProps = {
  items: BreadcrumbItem[];
};

function absolutize(url: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  const base = SITE_CONFIG.url.replace(/\/$/, "");
  const path = url.startsWith("/") ? url : `/${url}`;
  return `${base}${path}`;
}

export default function BreadcrumbSchema({ items }: BreadcrumbSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absolutize(item.url),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
