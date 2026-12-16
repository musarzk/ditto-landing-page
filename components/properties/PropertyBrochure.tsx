import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { PropertyBrochurePrintButton } from "@/components/properties/PropertyBrochurePrintButton";
import { getPaymentPlanCollection } from "@/data/payment-plans";
import {
  AVAILABILITY_LABELS,
  CATEGORY_LABELS,
  DEVELOPMENT_STATUS_LABELS,
  type AvailabilityStatus,
  type Property,
} from "@/lib/properties/property.types";
import {
  formatPropertyPrice,
  getPriceOptionLabel,
  getPropertyPriceOptions,
  getPropertyPricing,
} from "@/lib/utils";

const statusBadgeVariant: Record<
  AvailabilityStatus,
  "available" | "soldOut" | "comingSoon"
> = {
  AVAILABLE: "available",
  SOLD_OUT: "soldOut",
  COMING_SOON: "comingSoon",
};

export function PropertyBrochure({ property }: { property: Property }) {
  const coverImage = property.images[0];
  const priceOptions = getPropertyPriceOptions(property);
  const hasDiscount = priceOptions.some(
    (option) => getPropertyPricing(option.price, option.discount).hasDiscount
  );
  const paymentPlanCollection = getPaymentPlanCollection(
    property.slug,
    property.paymentPlans
  );

  return (
    <div className="bg-lightgrey/50 px-4 py-8 sm:px-6 lg:py-12">
      <div className="mx-auto mb-5 flex max-w-4xl items-center justify-between gap-4 print:hidden">
        <Link
          href={`/properties/${property.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to property
        </Link>
        <PropertyBrochurePrintButton />
      </div>

      <article className="property-brochure-page mx-auto max-w-4xl overflow-hidden rounded-2xl border border-lightgrey-border bg-white shadow-card print:max-w-none print:rounded-none print:border-0 print:shadow-none">
        {coverImage && (
          <div className="relative aspect-[2/1] w-full bg-navy-950">
            <Image
              src={coverImage.imageUrl}
              alt={coverImage.altText}
              fill
              sizes="(max-width: 768px) 100vw, 896px"
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="space-y-7 p-6 sm:p-10 print:p-0">
          <header className="border-b border-lightgrey-border pb-6">
            <div className="flex flex-wrap gap-2">
              <Badge variant={statusBadgeVariant[property.availabilityStatus]}>
                {AVAILABILITY_LABELS[property.availabilityStatus]}
              </Badge>
              <Badge variant="coolblue">
                {CATEGORY_LABELS[property.category]}
              </Badge>
              <Badge variant="neutral">
                {DEVELOPMENT_STATUS_LABELS[property.developmentStatus]}
              </Badge>
            </div>
            <h1 className="mt-4 font-heading text-3xl font-extrabold text-navy sm:text-4xl">
              {property.name}
            </h1>
            <p className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-charcoal-muted">
              <MapPin className="h-4 w-4 text-coolblue" aria-hidden="true" />
              {property.location}
            </p>
          </header>

          <section aria-labelledby="brochure-price-heading">
            <h2
              id="brochure-price-heading"
              className="text-xs font-bold uppercase tracking-wider text-charcoal-subtle"
            >
              {priceOptions.length > 1
                ? "Price options"
                : hasDiscount
                  ? "Promotional price"
                  : "Approved price"}
            </h2>
            {priceOptions.length > 0 ? (
              <div className="mt-2 space-y-3">
                {priceOptions.map((option, index) => {
                  const pricing = getPropertyPricing(
                    option.price,
                    option.discount
                  );
                  const label = getPriceOptionLabel(
                    option,
                    index,
                    priceOptions.length
                  );

                  return (
                    <div key={`${option.label ?? index}-${option.price}`}>
                      {label && (
                        <p className="text-sm font-semibold text-charcoal">
                          {label}
                        </p>
                      )}
                      {pricing.hasDiscount && (
                        <p className="mt-0.5 text-base text-charcoal-subtle line-through">
                          {formatPropertyPrice(
                            option.price,
                            property.currency
                          )}
                        </p>
                      )}
                      <p className="font-heading text-3xl font-extrabold text-navy">
                        {formatPropertyPrice(
                          pricing.displayPrice,
                          property.currency
                        )}
                      </p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="font-heading text-3xl font-extrabold text-navy">
                Contact for Price
              </p>
            )}
          </section>

          <section aria-labelledby="brochure-overview-heading">
            <h2
              id="brochure-overview-heading"
              className="font-heading text-xl font-bold text-navy"
            >
              Property overview
            </h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-charcoal-muted">
              {property.description}
            </p>
          </section>

          <section aria-labelledby="brochure-details-heading">
            <h2
              id="brochure-details-heading"
              className="font-heading text-xl font-bold text-navy"
            >
              Property details
            </h2>
            <dl className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                ["Property type", property.propertyType],
                ["Category", CATEGORY_LABELS[property.category]],
                ["Location", property.location],
                ["Development status", DEVELOPMENT_STATUS_LABELS[property.developmentStatus]],
                ["Availability", AVAILABILITY_LABELS[property.availabilityStatus]],
                ["Land size", property.landSize ?? "Information coming soon"],
                ["Floor area", property.floorArea ?? "Information coming soon"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-lg border border-lightgrey-border bg-lightgrey/50 p-3"
                >
                  <dt className="text-[10px] font-bold uppercase tracking-wide text-charcoal-subtle">
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-navy">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {property.features.length > 0 && (
            <section aria-labelledby="brochure-features-heading">
              <h2
                id="brochure-features-heading"
                className="font-heading text-xl font-bold text-navy"
              >
                Features
              </h2>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-charcoal">
                {property.features.map((feature) => (
                  <li key={feature} className="rounded-lg bg-lightgrey/50 p-3">
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {(property.paymentInfo || paymentPlanCollection) && (
            <section aria-labelledby="brochure-payment-heading">
              <h2
                id="brochure-payment-heading"
                className="font-heading text-xl font-bold text-navy"
              >
                Approved payment information
              </h2>
              {property.paymentInfo && (
                <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                  {property.paymentInfo}
                </p>
              )}
              {paymentPlanCollection && (
                <>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                    {paymentPlanCollection.description}
                  </p>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                  {paymentPlanCollection.plans.map((plan) => (
                    <li
                      key={plan.title}
                      className="rounded-lg border border-lightgrey-border p-4"
                    >
                      <p className="flex items-center justify-between gap-2 font-semibold text-navy">
                        {plan.title}
                        <Badge variant="coolblue">
                          Save {plan.savingsPercent}%
                        </Badge>
                      </p>
                      <p className="mt-2 text-sm text-charcoal-muted">
                        {plan.paymentMethod === "OUTRIGHT"
                          ? "Outright payment"
                          : `${plan.depositPercent}% deposit · ${plan.durationMonths} months`}
                      </p>
                      <ul className="mt-2 list-inside list-disc text-sm text-charcoal-muted">
                        {plan.conditions.map((condition) => (
                          <li key={condition}>{condition}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                  </ul>
                </>
              )}
            </section>
          )}

          <footer className="border-t border-lightgrey-border pt-5 text-xs leading-relaxed text-charcoal-muted">
            <p>
              This brochure summarizes currently published property
              information. Confirm price, availability, payment terms, and
              documentation with Ditto Group before making a decision.
            </p>
          </footer>
        </div>
      </article>
    </div>
  );
}
