import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Maximize2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { formatPropertyPrice, getPropertyPricing } from "@/lib/utils";
import {
  AVAILABILITY_LABELS,
  CATEGORY_LABELS,
  type AvailabilityStatus,
  type Property,
} from "@/lib/properties/property.types";

const statusBadgeVariant: Record<
  AvailabilityStatus,
  "available" | "soldOut" | "comingSoon"
> = {
  AVAILABLE: "available",
  SOLD_OUT: "soldOut",
  COMING_SOON: "comingSoon",
};

export function PropertyCard({ property }: { property: Property }) {
  const coverImage = property.images[0];
  const sizeDisplay =
    property.landSize || property.floorArea || "Size on enquiry";
  const { hasDiscount, displayPrice } = getPropertyPricing(
    property.price,
    property.discount
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-lightgrey-border bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <Link
        href={`/properties/${property.slug}`}
        className="relative block aspect-[16/9] w-full overflow-hidden bg-navy-900"
      >
        {coverImage && (
          <Image
            src={coverImage.imageUrl}
            alt={coverImage.altText}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
        <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-2">
          <Badge variant={statusBadgeVariant[property.availabilityStatus]}>
            {AVAILABILITY_LABELS[property.availabilityStatus]}
          </Badge>
          {hasDiscount && <Badge variant="neutral">Promo price</Badge>}
        </div>
        {coverImage?.isPlaceholder && (
          <div className="absolute inset-x-0 bottom-0 bg-navy-950 px-4 py-2.5">
            <p className="line-clamp-2 font-heading text-sm font-bold leading-tight text-white sm:text-base">
              {property.name}
            </p>
            <p className="mt-1 line-clamp-1 text-[11px] font-medium leading-snug text-white/90">
              {property.location} · {property.propertyType}
            </p>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col px-4 py-3">
        <div className="flex items-center justify-between gap-2 text-[15px] font-semibold uppercase tracking-[0.12em] text-charcoal-subtle">
          <span className="text-coolblue text-base font-semibold uppercase tracking-[0.12em]">
            {CATEGORY_LABELS[property.category]}
          </span>
          <span className="inline-flex text-red text-[12px] items-center gap-1 truncate">
            <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
            {property.location}
          </span>
        </div>

        <h3 className="mt-2 font-heading text-base font-bold leading-snug text-navy transition-colors group-hover:text-blue">
          <Link href={`/properties/${property.slug}`}>{property.name}</Link>
        </h3>

        <p className="mt-1 line-clamp-2 text-base leading-5 text-charcoal">
          {property.shortDescription}
        </p>

        <div className="mt-auto pt-3">
          <div className="flex items-baseline justify-between gap-2 border-t border-lightgrey-border pt-3">
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-charcoal-subtle">
                Price
              </span>
              {hasDiscount && (
                <span className="block text-xs font-medium text-charcoal-subtle line-through">
                  {formatPropertyPrice(property.price, property.currency)}
                </span>
              )}
              <span className="font-heading text-base text-[30px] font-extrabold text-navy-dark">
                {formatPropertyPrice(
                  displayPrice,
                  property.currency
                )}
              </span>
            </div>

            <div className="text-right">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-charcoal">
                Plot / Size
              </span>
              <span className="inline-flex items-center gap-1 text-s font-medium text-charcoal">
                <Maximize2 className="h-3 w-3 text-coolblue" aria-hidden="true" />
                {sizeDisplay}
              </span>
            </div>
          </div>

          <Link
            href={`/properties/${property.slug}`}
            className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-lightgrey-border bg-lightgrey/60 px-3 py-2 text-xs font-semibold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
          >
            View Details
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
