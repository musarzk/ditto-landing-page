import { PropertyCard } from "@/components/properties/PropertyCard";
import { PropertyCardReveal } from "@/components/properties/PropertyCardReveal";
import type { Property } from "@/lib/properties/property.types";

interface PropertyGridProps {
  properties: Property[];
  featuredLayout?: boolean;
}

export function PropertyGrid({
  properties,
  featuredLayout = false,
}: PropertyGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {properties.map((property, index) => {
        const isFeaturedCard = featuredLayout && property.featured;
        const card = (
          <PropertyCard property={property} featuredLayout={featuredLayout} />
        );

        if (isFeaturedCard) {
          return (
            <div
              key={property.id}
              className="h-full md:col-span-2 lg:col-span-3"
            >
              {card}
            </div>
          );
        }

        return (
          <PropertyCardReveal
            key={property.id}
            delay={Math.min(index % 3, 2) * 90}
          >
            {card}
          </PropertyCardReveal>
        );
      })}
    </div>
  );
}
