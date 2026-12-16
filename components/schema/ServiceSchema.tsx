import { SITE_CONFIG } from "@/lib/seo";

type ServiceSchemaProps = {
  name: string;
  description: string;
  serviceType?: string;
  areaServed?: string[];
  url?: string;
  image?: string;
};

export default function ServiceSchema({
  name,
  description,
  serviceType,
  areaServed = ["IN", "Worldwide"],
  url,
  image,
}: ServiceSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    ...(serviceType ? { serviceType } : {}),
    ...(url ? { url } : {}),
    ...(image ? { image } : {}),
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    areaServed: areaServed.map((region) => ({
      "@type": "Place",
      name: region,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
