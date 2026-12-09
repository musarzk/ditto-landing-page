import type { Metadata } from "next";
import { PropertyExplorer } from "@/components/properties/PropertyExplorer";
import { parsePropertySearchParams } from "@/lib/properties/property.schema";
import {
  getPropertyLocations,
  getPropertyTypes,
  searchProperties,
} from "@/lib/properties/property.repository";
import { siteConfig } from "@/lib/config/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Property Developments",
  description:
    "Browse Ditto Group's residential and mixed property developments across Abuja.",
  alternates: {
    canonical: `${siteConfig.baseUrl}/developments`,
  },
};

export default async function DevelopmentsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const rawParams = await searchParams;
  const { params, errors } = parsePropertySearchParams({
    ...rawParams,
    category: "DEVELOPMENTS",
  });

  const [result, locations, propertyTypes] = await Promise.all([
    searchProperties(params),
    getPropertyLocations(),
    getPropertyTypes(),
  ]);

  return (
    <PropertyExplorer
      basePath="/developments"
      heading="Property Developments"
      subheading="Explore Ditto Group residential developments across Idu, Airport Road, and Airport Road / Lugbe."
      result={result}
      currentParams={params}
      validationErrors={errors}
      locations={locations}
      propertyTypes={propertyTypes}
      lockedCategory="DEVELOPMENTS"
    />
  );
}
