import { notFound } from "next/navigation";
import { PropertyBrochure } from "@/components/properties/PropertyBrochure";
import { getPropertyBySlug } from "@/lib/properties/property.repository";

export const dynamic = "force-dynamic";

export default async function PropertyBrochurePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  return <PropertyBrochure property={property} />;
}
