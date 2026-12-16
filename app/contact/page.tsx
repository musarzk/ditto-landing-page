import type { Metadata } from "next";
import { LeadEnquiryForm } from "@/components/leads/LeadEnquiryForm";
import { campaignData } from "@/lib/leads/campaign.data";
import { getPublishedProperties } from "@/lib/properties/property.repository";

export const metadata: Metadata = {
  title: "Contact Ditto Group",
  description: "Send an enquiry to the Ditto Group property team.",
  robots: { index: true, follow: true },
};

type SearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined): string | undefined {
  return typeof value === "string" ? value.slice(0, 160) : undefined;
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const [params, properties] = await Promise.all([
    searchParams,
    getPublishedProperties(),
  ]);
  const propertyOptions = properties.map((property) => ({
    value: property.slug,
    label: `${property.name} — ${property.location}`,
  }));
  const requestedProperty = firstValue(params.property);
  const defaultPropertySlug = propertyOptions.some(
    (property) => property.value === requestedProperty
  )
    ? requestedProperty
    : undefined;

  return (
    <section className="container py-6 md:py-10">
      <div className="mx-auto max-w-xl">
        <header className="mx-auto mb-5 max-w-xl text-center md:mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-coolblue">
            Contact Ditto Group
          </p>
          <h1 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">
            Tell us what you are looking for.
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-charcoal-muted sm:text-base">
            Share your details and our team will follow up about the property
            you are interested in.
          </p>
        </header>

        <div className="rounded-2xl border border-lightgrey-border bg-white p-3 shadow-sm sm:p-4 md:p-5">
          <LeadEnquiryForm
            properties={propertyOptions}
            attribution={{
              propertySlug: defaultPropertySlug,
              referralCode: firstValue(params.ref) || firstValue(params.referralCode),
              utmSource: firstValue(params.utm_source),
              utmMedium: firstValue(params.utm_medium),
              utmCampaign: firstValue(params.utm_campaign),
              campaignCode: campaignData.code,
            }}
          />
        </div>
      </div>
    </section>
  );
}
