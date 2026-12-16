import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getServiceDetailBySlug,
  serviceDetailSlugs,
} from "@/content/services-detail";
import { getMetadata } from "@/lib/seo";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
} from "@/lib/jsonld";
import Hero from "@/components/services/detail/Hero";
import BuiltFor from "@/components/services/detail/BuiltFor";
import Deliverables from "@/components/services/detail/Deliverables";
import Process from "@/components/services/detail/Process";
import RelatedWork from "@/components/services/detail/RelatedWork";
import FAQ from "@/components/services/detail/FAQ";
import CTA from "@/components/services/detail/CTA";

type RouteParams = { slug: string };

export async function generateStaticParams(): Promise<RouteParams[]> {
  return serviceDetailSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = getServiceDetailBySlug(slug);
  if (!detail) return getMetadata({ noIndex: true });

  return {
    ...getMetadata({
      title: detail.seoTitle,
      description: detail.seoDescription,
      path: `/services/${slug}`,
    }),
    keywords: [detail.primaryKeyword, ...detail.secondaryKeywords],
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { slug } = await params;
  const detail = getServiceDetailBySlug(slug);
  if (!detail) notFound();

  const jsonLdBlocks = [
    serviceJsonLd({
      name: detail.h1,
      description: detail.seoDescription,
      slug: detail.slug,
      serviceType: detail.industryTag,
    }),
    faqPageJsonLd(detail.faqs),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/#services" },
      { name: detail.industryTag, path: `/services/${detail.slug}` },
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

      <Hero
        num={detail.num}
        industryTag={detail.industryTag}
        h1={detail.h1}
        heroLead={detail.heroLead}
      />

      <BuiltFor items={detail.builtFor} />

      <Deliverables
        title={detail.deliverablesTitle}
        items={detail.deliverables}
      />

      <Process steps={detail.processSteps} />

      <RelatedWork slugs={detail.relatedWorkSlugs} />

      <FAQ items={detail.faqs} />

      <CTA title={detail.ctaTitle} sub={detail.ctaSub} />
    </>
  );
}
