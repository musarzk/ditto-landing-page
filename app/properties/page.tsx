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
  title: "Explore Properties",
  description:
    "Browse, search, and filter verified land plots, houses, apartments, terraces, and residential developments by Ditto Group.",
  alternates: {
    canonical: `${siteConfig.baseUrl}/properties`,
  },
};

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const rawParams = await searchParams;
  const { params, errors } = parsePropertySearchParams(rawParams);

  const [result, locations, propertyTypes] = await Promise.all([
    searchProperties(params),
    getPropertyLocations(),
    getPropertyTypes(),
  ]);

  return (
    <PropertyExplorer
      basePath="/properties"
      heading="Explore Properties"
      subheading="Search published Ditto Group land plots, homes, apartments, terraces, and Prefinished Developments using verified portfolio filters."
      result={result}
      currentParams={params}
      validationErrors={errors}
      locations={locations}
      propertyTypes={propertyTypes}
    />
  );
}
