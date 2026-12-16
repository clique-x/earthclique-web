import { SITE_CONFIG } from "@/lib/seo";

type ArticleSchemaProps = {
  headline: string;
  description?: string;
  image: string | string[];
  datePublished: string;
  dateModified?: string;
  authorName?: string;
  authorUrl?: string;
  url: string;
};

export default function ArticleSchema({
  headline,
  description,
  image,
  datePublished,
  dateModified,
  authorName = SITE_CONFIG.name,
  authorUrl = SITE_CONFIG.url,
  url,
}: ArticleSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    ...(description ? { description } : {}),
    image: Array.isArray(image) ? image : [image],
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: {
      "@type": "Organization",
      name: authorName,
      url: authorUrl,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.url}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
