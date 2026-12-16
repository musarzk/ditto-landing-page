import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  CreditCard,
  Download,
  Layers,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PropertyGallery } from "@/components/properties/PropertyGallery";
import { PropertyPaymentPlans } from "@/components/properties/PropertyPaymentPlans";
import { getPaymentPlanCollection } from "@/data/payment-plans";
import { getPropertyBrochurePath } from "@/data/property-brochures";
import { siteConfig } from "@/lib/config/site";
import {
  buildTelUrl,
  buildWhatsAppEnquiryUrl,
  formatPropertyPrice,
  getBedroomCountForPriceOption,
  getPriceOptionLabel,
  getPropertyPriceOptions,
  getPropertyPricing,
} from "@/lib/utils";
import {
  AVAILABILITY_LABELS,
  CATEGORY_LABELS,
  DEVELOPMENT_STATUS_LABELS,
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

export function PropertyDetails({ property }: { property: Property }) {
  const whatsappUrl = buildWhatsAppEnquiryUrl(property.name, property.location);
  const telUrl = buildTelUrl();
  const priceOptions = getPropertyPriceOptions(property);
  const hasDiscount = priceOptions.some(
    (option) => getPropertyPricing(option.price, option.discount).hasDiscount
  );
  const brochurePdfPath = getPropertyBrochurePath(property.slug);
  const printableBrochurePath = `/properties/${property.slug}/brochure`;
  const paymentPlanCollection = getPaymentPlanCollection(
    property.category,
    property.paymentPlans,
    property.paymentPlansAvailable
  );

  const specs = [
    {
      label: "Property Name",
      value: property.name,
      icon: Building2,
    },
    {
      label: "Category",
      value: CATEGORY_LABELS[property.category],
      icon: Layers,
    },
    {
      label: "Property Type",
      value: property.propertyType,
      icon: Building2,
    },
    {
      label: "Location",
      value: property.location,
      icon: MapPin,
    },
    {
      label: "Plot / Land Size",
      value: property.landSize ?? "Information Coming Soon",
      icon: Maximize2,
    },
    {
      label: "Floor Area",
      value: property.floorArea ?? "Information Coming Soon",
      icon: Maximize2,
    },
    {
      label: "Development Status",
      value: DEVELOPMENT_STATUS_LABELS[property.developmentStatus],
      icon: ShieldCheck,
    },
    {
      label: "Availability",
      value: AVAILABILITY_LABELS[property.availabilityStatus],
      icon: CheckCircle2,
    },
  ];

  return (
    <article className="bg-white pb-24 lg:pb-16">
      <div className="container py-8 md:py-12">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Properties", href: "/properties" },
            {
              label: CATEGORY_LABELS[property.category],
              href: `/properties?category=${property.category}`,
            },
            { label: property.name },
          ]}
        />

        {/* Header */}
        <header className="mb-8 flex flex-col justify-between gap-6 border-b border-lightgrey-border pb-8 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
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

            <h1 className="font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-[2.5rem]">
              {property.name}
            </h1>

            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal-muted">
              <MapPin className="h-4 w-4 text-coolblue" aria-hidden="true" />
              {property.location}
            </p>
          </div>

          <div className="rounded-xl border border-lightgrey-border bg-lightgrey px-5 py-4 text-center lg:min-w-[260px]">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-charcoal-subtle">
              {priceOptions.length > 1
                ? "Price options"
                : hasDiscount
                  ? "Promotional Price"
                  : "Approved Price"}
            </span>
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
                  const bedroomCount = getBedroomCountForPriceOption(
                    property.floorArea,
                    index,
                    priceOptions.length
                  );

                  return (
                    <div key={`${option.label ?? index}-${option.price}`}>
                      {(label || bedroomCount !== undefined) && (
                        <div className="flex items-center justify-center gap-2">
                          {label && (
                            <span className="text-xs font-semibold text-charcoal-muted">
                              {label}
                            </span>
                          )}
                          {bedroomCount !== undefined && (
                            <Badge
                              variant="coolblue"
                              className="px-2 py-0.5 text-xs leading-4"
                            >
                              {bedroomCount}{" "}
                              {bedroomCount === 1 ? "bed" : "beds"}
                            </Badge>
                          )}
                        </div>
                      )}
                      {pricing.hasDiscount && (
                        <p className="mt-0.5 text-sm font-medium text-charcoal-subtle line-through">
                          {formatPropertyPrice(
                            option.price,
                            property.currency
                          )}
                        </p>
                      )}
                      <p className="font-heading text-2xl font-extrabold text-navy">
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
              <p className="mt-1 font-heading text-2xl font-extrabold text-navy">
                Contact for Price
              </p>
            )}
            {hasDiscount && (
              <Badge variant="neutral" className="mt-2">
                Promotional offer
              </Badge>
            )}
            {brochurePdfPath ? (
              <div className="mt-3 flex flex-col gap-2">
                <a
                  href={brochurePdfPath}
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-navy bg-white px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download PDF Brochure
                </a>
                <Link
                  href={printableBrochurePath}
                  className="text-center text-xs font-semibold text-navy underline underline-offset-2"
                >
                  View printable version
                </Link>
              </div>
            ) : (
              <Link
                href={printableBrochurePath}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-md border border-navy bg-white px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Get Brochure PDF
              </Link>
            )}
          </div>
        </header>

        {/* Main 2-column content */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left column: Gallery, Overview, Specs, Features, Payment */}
          <div className="space-y-10 lg:col-span-8">
            <PropertyGallery
              propertyName={property.name}
              images={property.images}
            />

            {/* Overview */}
            <section aria-labelledby="overview-heading">
              <h2
                id="overview-heading"
                className="font-heading text-2xl font-bold text-navy"
              >
                Property Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
                {property.description}
              </p>
            </section>

            {/* Specifications */}
            <section aria-labelledby="specs-heading">
              <h2
                id="specs-heading"
                className="font-heading text-2xl font-bold text-navy"
              >
                Property Specifications
              </h2>
              <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {specs.map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={spec.label}
                      className="flex items-start gap-3 rounded-xl border border-lightgrey-border bg-lightgrey/50 p-4"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-coolblue shadow-xs">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-subtle">
                          {spec.label}
                        </dt>
                        <dd className="mt-0.5 text-sm font-semibold text-navy">
                          {spec.value}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </section>

            {/* Features */}
            <section aria-labelledby="features-heading">
              <h2
                id="features-heading"
                className="font-heading text-2xl font-bold text-navy"
              >
                Verified Features &amp; Details
              </h2>
              {property.features.length > 0 ? (
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {property.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2.5 rounded-lg border border-lightgrey-border bg-white px-4 py-3 text-sm text-charcoal"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-coolblue"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-4 rounded-xl border border-lightgrey-border bg-lightgrey/50 p-5 text-sm leading-relaxed text-charcoal-muted">
                  Verified feature specifications and documentation schedules
                  for <span className="font-semibold text-navy">{property.name}</span>{" "}
                  are available directly from Ditto Group upon enquiry.
                </div>
              )}
            </section>

            {/* Payment plan availability */}
            {property.paymentPlansAvailable && (
              <section aria-labelledby="payment-heading">
                <div className="rounded-xl border border-lightgrey-border bg-coolblue-soft/40 p-6">
                  <div className="flex items-start gap-3">
                    <CreditCard
                      className="mt-0.5 h-5 w-5 shrink-0 text-coolblue"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <h2
                        id="payment-heading"
                        className="font-heading text-lg font-bold text-navy"
                      >
                        Approved payment plan
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-charcoal-muted">
                        {property.paymentInfo ??
                          paymentPlanCollection?.description ??
                          "Payment plans are available for this property. Contact Ditto Group for approved options and terms."}
                      </p>
                    </div>
                  </div>
                  {paymentPlanCollection && (
                    <PropertyPaymentPlans collection={paymentPlanCollection} />
                  )}
                </div>
              </section>
            )}
          </div>

          {/* Right column: Enquiry CTA Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-2xl border border-lightgrey-border bg-white p-5 shadow-panel">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-coolblue">
                Direct Property Enquiry
              </span>
              <h2 className="mt-2 font-heading text-xl font-bold text-navy">
                Enquire about {property.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                Speak with the Ditto Group advisory team for verified pricing,
                current unit availability, and documentation details.
              </p>

              <div className="mt-4 space-y-3">
                <Link
                  href={`/contact?property=${encodeURIComponent(property.slug)}`}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-navy px-5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-900 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coolblue focus-visible:ring-offset-2"
                >
                  Send Enquiry
                </Link>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire about ${property.name} on WhatsApp`}
                    className="inline-flex h-12 w-full items-center justify-center gap-1.5 rounded-md bg-[#128C7E] px-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#0e7267] sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp
                  </a>

                  {telUrl ? (
                    <a
                      href={telUrl}
                      aria-label={`Call ${siteConfig.contact.phoneNumber}`}
                      className="inline-flex h-12 w-full items-center justify-center gap-1.5 rounded-md border border-navy bg-white px-2 text-xs font-semibold text-navy transition-colors hover:bg-navy hover:text-white sm:text-sm"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call
                    </a>
                  ) : (
                    <Link
                      href="/#contact"
                      className="inline-flex h-12 w-full items-center justify-center gap-1.5 rounded-md border border-lightgrey-border bg-lightgrey px-2 text-xs font-semibold text-navy transition-colors hover:border-navy sm:text-sm"
                    >
                      <Phone className="h-4 w-4 text-coolblue" aria-hidden="true" />
                      Phone details
                    </Link>
                  )}
                </div>
              </div>

              <div className="mt-6 space-y-2 border-t border-lightgrey-border pt-5 text-xs text-charcoal-muted">
                <p>
                  <span className="font-semibold text-navy">Location:</span>{" "}
                  {property.location}
                </p>
                <p>
                  <span className="font-semibold text-navy">Status:</span>{" "}
                  {AVAILABILITY_LABELS[property.availabilityStatus]}
                </p>
                <p>
                  <span className="font-semibold text-navy">Office:</span>{" "}
                  {siteConfig.contact.officeAddress}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Non-obstructive Mobile Sticky Enquiry Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-lightgrey-border bg-white/95 px-4 py-3 shadow-panel backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-lg items-center gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-[#128C7E] px-4 text-xs font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp Enquiry
          </a>
          {telUrl ? (
            <a
              href={telUrl}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md border border-navy bg-white px-4 text-xs font-semibold text-navy"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call
            </a>
          ) : (
            <Link
              href="/#contact"
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md border border-lightgrey-border bg-lightgrey px-4 text-xs font-semibold text-navy"
            >
              <Phone className="h-4 w-4 text-coolblue" aria-hidden="true" />
              Contact
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
