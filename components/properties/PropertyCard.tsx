import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Maximize2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import {
  formatPropertyPrice,
  getBedroomCountForPriceOption,
  getPriceOptionLabel,
  getPropertyPriceOptions,
  getPropertyPricing,
} from "@/lib/utils";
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

interface PropertyCardProps {
  property: Property;
  featuredLayout?: boolean;
}

export function PropertyCard({
  property,
  featuredLayout = false,
}: PropertyCardProps) {
  const coverImage = property.images[0];
  const sizeDisplay =
    property.landSize || property.floorArea || "Size on enquiry";
  const priceOptions = getPropertyPriceOptions(property);
  const hasDiscount = priceOptions.some(
    (option) => getPropertyPricing(option.price, option.discount).hasDiscount
  );

  if (featuredLayout && property.featured) {
    return (
      <article className="group grid h-full overflow-hidden rounded-xl border border-coolblue/25 bg-white shadow-[0_6px_18px_-8px_rgba(31,94,184,0.20)] transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover md:grid-cols-2">
        <div className="flex min-h-full flex-col bg-[#356b9a] text-white">
          <Link
            href={`/properties/${property.slug}`}
            aria-label={`View ${property.name}`}
            className="relative block aspect-[16/9] w-full overflow-hidden bg-navy-900 md:min-h-[240px] md:flex-1 md:aspect-auto"
          >
            {coverImage && (
              <Image
                src={coverImage.imageUrl}
                alt={coverImage.altText}
                fill
                loading="eager"
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            )}
            {coverImage?.isPlaceholder && (
              <div className="absolute inset-x-0 bottom-0 bg-navy-950/85 px-4 py-2.5">
                <p className="line-clamp-1 font-heading text-sm font-bold text-white">
                  {property.name}
                </p>
                <p className="mt-1 line-clamp-1 text-[11px] font-medium text-white/90">
                  {property.location} · {property.propertyType}
                </p>
              </div>
            )}
            <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-2">
              <Badge variant="featured">Featured</Badge>
              <Badge variant={statusBadgeVariant[property.availabilityStatus]}>
                {AVAILABILITY_LABELS[property.availabilityStatus]}
              </Badge>
              {property.paymentPlansAvailable && (
                <Badge variant="outline">Payment plan available</Badge>
              )}
              {hasDiscount && <Badge variant="neutral">Promo price</Badge>}
            </div>
          </Link>

          <div className="mt-auto border-t border-white/30 px-5 py-4 sm:px-7">
            <span className="block text-xs font-semibold uppercase tracking-wider text-white/80">
              Price
            </span>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
              <div className="min-w-0 flex-1 space-y-2">
                {priceOptions.length > 0 ? (
                  priceOptions.map((option, index) => {
                    const pricing = getPropertyPricing(
                      option.price,
                      option.discount
                    );
                    const label = getPriceOptionLabel(
                      option,
                      index,
                      priceOptions.length
                    );
                    const bedroomCount = getBedroomCountForPriceOption(
                      property.floorArea,
                      index,
                      priceOptions.length
                    );

                    return (
                      <div key={`${option.label ?? index}-${option.price}`}>
                        {label && (
                          <span className="block text-xs font-semibold text-white/80">
                            {label}
                          </span>
                        )}
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2">
                            {pricing.hasDiscount && (
                              <span className="text-sm font-medium text-white/75 line-through">
                                {formatPropertyPrice(
                                  option.price,
                                  property.currency
                                )}
                              </span>
                            )}
                            <span className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
                              {formatPropertyPrice(
                                pricing.displayPrice,
                                property.currency
                              )}
                            </span>
                          </div>
                          {bedroomCount !== undefined && (
                            <span className="shrink-0 text-sm font-semibold text-white/85">
                              {bedroomCount}{" "}
                              {bedroomCount === 1 ? "bed" : "beds"}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <span className="font-heading text-2xl font-extrabold text-white">
                    Contact for Price
                  </span>
                )}
              </div>
              <div className="text-right">
                <span className="block text-xs font-semibold uppercase tracking-wider text-white/80">
                  Plot / Size
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  {sizeDisplay}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col p-5 sm:p-7 lg:p-8">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-coolblue">
            {property.projectName}
          </span>
          <h3 className="mt-2 font-heading text-2xl font-extrabold leading-tight text-blue sm:text-3xl">
            {property.name}
          </h3>

          <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-bold text-charcoal">Location</dt>
              <dd className="mt-0.5 text-charcoal-muted">{property.location}</dd>
            </div>
            <div>
              <dt className="font-bold text-charcoal">Property type</dt>
              <dd className="mt-0.5 text-charcoal-muted">{property.propertyType}</dd>
            </div>
            <div>
              <dt className="font-bold text-charcoal">Category</dt>
              <dd className="mt-0.5 text-charcoal-muted">
                {CATEGORY_LABELS[property.category]}
              </dd>
            </div>
            <div>
              <dt className="font-bold text-charcoal">Availability</dt>
              <dd className="mt-0.5 text-charcoal-muted">
                {AVAILABILITY_LABELS[property.availabilityStatus]}
              </dd>
            </div>
          </dl>

          <p className="mt-5 line-clamp-4 text-sm leading-relaxed text-charcoal-muted">
            {property.description}
          </p>

          <Link
            href={`/properties/${property.slug}`}
            className="mt-auto inline-flex items-center justify-center gap-1.5 self-start rounded-md border border-lightgrey-border bg-lightgrey/60 px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white sm:mt-6"
          >
            View Details
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    );
  }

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
          {property.paymentPlansAvailable && (
            <Badge variant="outline">Payment plan available</Badge>
          )}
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
        <div className="flex items-center justify-between gap-2">
          <span className="shrink-0 whitespace-nowrap text-xs font-semibold uppercase tracking-wide text-coolblue">
            {CATEGORY_LABELS[property.category]}
          </span>
          <span className="inline-flex min-w-0 flex-1 items-center justify-end gap-1 truncate text-[12px] text-red">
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
          <div className="flex items-start gap-2 border-t border-lightgrey-border pt-3">
            <div className="min-w-0 flex-1">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-charcoal-subtle">
                {priceOptions.length > 1 ? "Price options" : "Price"}
              </span>
              <div className="mt-1 space-y-2">
                {priceOptions.length > 0 ? (
                  priceOptions.map((option, index) => {
                    const pricing = getPropertyPricing(
                      option.price,
                      option.discount
                    );
                    const label = getPriceOptionLabel(
                      option,
                      index,
                      priceOptions.length
                    );
                    const bedroomCount = getBedroomCountForPriceOption(
                      property.floorArea,
                      index,
                      priceOptions.length
                    );

                    return (
                      <div key={`${option.label ?? index}-${option.price}`}>
                        {label && (
                          <span className="block text-[10px] font-semibold text-charcoal-subtle">
                            {label}
                          </span>
                        )}
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5">
                            {pricing.hasDiscount && (
                              <span className="text-[10px] font-medium text-charcoal-subtle line-through">
                                {formatPropertyPrice(
                                  option.price,
                                  property.currency
                                )}
                              </span>
                            )}
                            <span className="font-heading text-[15px] font-extrabold leading-tight text-navy-dark">
                              {formatPropertyPrice(
                                pricing.displayPrice,
                                property.currency
                              )}
                            </span>
                          </div>
                          {bedroomCount !== undefined && (
                            <span className="shrink-0 text-sm font-semibold text-charcoal-muted">
                              {bedroomCount}{" "}
                              {bedroomCount === 1 ? "bed" : "beds"}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <span className="font-heading text-[15px] font-extrabold leading-tight text-navy-dark">
                    Contact for Price
                  </span>
                )}
              </div>
            </div>

            <div className="w-[46%] min-w-0 text-right">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-charcoal">
                Plot / Size
              </span>
              <span className="flex w-full min-w-0 items-center justify-end gap-1 whitespace-nowrap text-[10px] font-medium leading-tight text-charcoal">
                <Maximize2 className="h-3 w-3 shrink-0 text-coolblue" aria-hidden="true" />
                <span className="min-w-0 truncate">{sizeDisplay}</span>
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
