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
  title: "Land & Plots",
  description:
    "Explore verified land and residential plot opportunities across Abuja with Ditto Group.",
  alternates: {
    canonical: `${siteConfig.baseUrl}/land`,
  },
};

export default async function LandPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const rawParams = await searchParams;
  const { params, errors } = parsePropertySearchParams({
    ...rawParams,
    category: "LAND_AND_PLOTS",
  });

  const [result, locations, propertyTypes] = await Promise.all([
    searchProperties(params),
    getPropertyLocations(),
    getPropertyTypes(),
  ]);

  return (
    <PropertyExplorer
      basePath="/land"
      heading="Land & Plots"
      subheading="Discover land ownership and residential plot opportunities across Apo Wasa, Kuje, and key growth corridors in Abuja."
      result={result}
      currentParams={params}
      validationErrors={errors}
      locations={locations}
      propertyTypes={propertyTypes}
      lockedCategory="LAND_AND_PLOTS"
    />
  );
}
