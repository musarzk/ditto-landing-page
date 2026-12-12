import { CheckCircle2, ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { PropertyPaymentPlanCollection } from "@/lib/properties/property.types";

export function PropertyPaymentPlans({
  collection,
}: {
  collection: PropertyPaymentPlanCollection;
}) {
  return (
    <details className="group mt-5 overflow-hidden rounded-lg border border-lightgrey-border bg-white">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-semibold text-navy marker:hidden [&::-webkit-details-marker]:hidden">
        <span>
          View {collection.plans.length} {collection.heading.toLowerCase()}
        </span>
        <ChevronDown
          className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="border-t border-lightgrey-border p-4">
        <ul className="grid gap-3 sm:grid-cols-2">
          {collection.plans.map((plan) => (
            <li
              key={plan.title}
              className="rounded-lg border border-lightgrey-border bg-lightgrey/40 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-heading font-bold text-navy">
                  {plan.title}
                </h3>
                <Badge variant="coolblue">Save {plan.savingsPercent}%</Badge>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold text-charcoal-muted">
                {plan.depositPercent !== null && (
                  <span className="rounded-full bg-white px-2.5 py-1">
                    {plan.depositPercent}% deposit
                  </span>
                )}
                <span className="rounded-full bg-white px-2.5 py-1">
                  {plan.paymentMethod === "OUTRIGHT"
                    ? "Outright payment"
                    : `${plan.durationMonths} months`}
                </span>
              </div>
              <ul className="mt-3 space-y-2">
                {plan.conditions.map((condition) => (
                  <li
                    key={condition}
                    className="flex items-start gap-2 text-sm leading-relaxed text-charcoal"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-coolblue"
                      aria-hidden="true"
                    />
                    <span>{condition}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}
