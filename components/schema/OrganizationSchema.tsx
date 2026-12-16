import { SITE_CONFIG } from "@/lib/seo";

type OrganizationSchemaProps = {
  sameAs?: string[];
  logo?: string;
  contactEmail?: string;
};

export default function OrganizationSchema({
  sameAs = [
    // TODO: add real social profile URLs
    "https://www.linkedin.com/company/earthclique",
    "https://twitter.com/earthclique",
    "https://www.instagram.com/earthclique",
  ],
  logo = `${SITE_CONFIG.url}/logo.png`,
  contactEmail = "hello@earthclique.com",
}: OrganizationSchemaProps = {}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo,
    description: SITE_CONFIG.description,
    sameAs,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: contactEmail,
      areaServed: ["IN", "Worldwide"],
      availableLanguage: ["English", "Hindi"],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
