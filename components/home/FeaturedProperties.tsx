import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PropertyGrid } from "@/components/properties/PropertyGrid";
import type { Property } from "@/lib/properties/property.types";

export function FeaturedProperties({
  properties,
}: {
  properties: Property[];
}) {
  const featuredProperties = properties.filter((property) => property.featured);
  const otherProperties = properties.filter((property) => !property.featured);

  return (
    <section className="pb-16 pt-8 md:pb-20 md:pt-10">
      <div className="container">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-coolblue">
              Curated Portfolio
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Featured Properties
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-charcoal-muted">
              Explore selected land plots and residential developments across
              key Abuja corridors.
            </p>
          </div>

          <Link
            href="/properties"
            className="inline-flex items-center gap-1.5 border-b border-navy/30 pb-1 text-10m font-semibold text-navy transition-colors hover:border-coolblue hover:text-coolblue"
          >
            View all properties
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {featuredProperties.length > 0 ? (
          <PropertyGrid properties={featuredProperties} featuredLayout />
        ) : (
          <p className="rounded-xl border border-lightgrey-border bg-lightgrey p-8 text-center text-7m text-charcoal-muted">
            Featured properties will be displayed here once published.
          </p>
        )}

        {otherProperties.length > 0 && (
          <div className="mt-10">
            <h3 className="mb-5 font-heading text-xl font-bold text-navy sm:text-2xl">
              More Properties
            </h3>
            <PropertyGrid properties={otherProperties} />
          </div>
        )}
      </div>
    </section>
  );
}
