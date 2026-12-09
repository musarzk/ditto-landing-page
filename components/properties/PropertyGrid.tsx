import { PropertyCard } from "@/components/properties/PropertyCard";
import { PropertyCardReveal } from "@/components/properties/PropertyCardReveal";
import type { Property } from "@/lib/properties/property.types";

export function PropertyGrid({ properties }: { properties: Property[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {properties.map((property, index) => (
        <PropertyCardReveal key={property.id} delay={Math.min(index % 3, 2) * 90}>
          <PropertyCard property={property} />
        </PropertyCardReveal>
      ))}
    </div>
  );
}
