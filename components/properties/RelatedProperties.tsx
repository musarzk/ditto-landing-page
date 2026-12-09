import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PropertyGrid } from "@/components/properties/PropertyGrid";
import type { Property } from "@/lib/properties/property.types";

export function RelatedProperties({
  properties,
}: {
  properties: Property[];
}) {
  if (properties.length === 0) return null;

  return (
    <section className="border-t border-lightgrey-border bg-lightgrey py-14 md:py-20">
      <div className="container">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-coolblue">
              More Opportunities
            </span>
            <h2 className="mt-1.5 font-heading text-2xl font-bold text-navy sm:text-3xl">
              Related Properties
            </h2>
          </div>
          <Link
            href="/properties"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-coolblue hover:text-navy"
          >
            Explore all properties
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <PropertyGrid properties={properties} />
      </div>
    </section>
  );
}
