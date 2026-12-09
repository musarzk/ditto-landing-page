import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PropertyDetails } from "@/components/properties/PropertyDetails";
import { RelatedProperties } from "@/components/properties/RelatedProperties";
import {
  getPropertyBySlug,
  getRelatedProperties,
} from "@/lib/properties/property.repository";
import { siteConfig } from "@/lib/config/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const title =
    property.seoTitle || `${property.name} — ${property.location}`;
  const description = property.seoDescription || property.shortDescription;
  const canonicalUrl = `${siteConfig.baseUrl}/properties/${property.slug}`;
  const primaryImage = property.images[0];

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title,
      description,
      siteName: siteConfig.name,
      images: primaryImage
        ? [
            {
              url: primaryImage.imageUrl,
              alt: primaryImage.altText,
            },
          ]
        : undefined,
    },
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const related = await getRelatedProperties(property, 3);

  return (
    <>
      <PropertyDetails property={property} />
      <RelatedProperties properties={related} />
    </>
  );
}
