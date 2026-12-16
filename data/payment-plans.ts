import type {
  PropertyPaymentPlan,
  PropertyPaymentPlanCollection,
} from "@/lib/properties/property.types";

export const paymentPlansByPropertySlug: Record<
  string,
  PropertyPaymentPlanCollection
> = {
  "dittoville-terrace-apartments": {
    heading: "Payment Plans",
    description: "Choose a flexible payment plan that works for you.",
    plans: [
      {
        title: "2 Plots",
        savingsPercent: 15,
        depositPercent: 50,
        durationMonths: 3,
        paymentMethod: "INSTALLMENTS",
        conditions: [
          "Minimum purchase to qualify for SIP",
          "50% initial deposit",
          "3 months payment plan",
        ],
      },
      {
        title: "3 Plots",
        savingsPercent: 25,
        depositPercent: 50,
        durationMonths: 3,
        paymentMethod: "INSTALLMENTS",
        conditions: [
          "Greater discount for more plots",
          "50% initial deposit",
          "3 months payment plan",
        ],
      },
      {
        title: "5 Plots",
        savingsPercent: 35,
        depositPercent: 50,
        durationMonths: 3,
        paymentMethod: "INSTALLMENTS",
        conditions: [
          "Even bigger discount for 5 plots",
          "50% initial deposit",
          "3 months payment plan",
        ],
      },
      {
        title: "7 Plots",
        savingsPercent: 50,
        depositPercent: null,
        durationMonths: null,
        paymentMethod: "OUTRIGHT",
        conditions: [
          "Maximum discount for 7 plots",
          "Outright payment required",
          "Priority allocation",
        ],
      },
    ],
  },
  "dittoville-apartments": {
    heading: "Payment Plans",
    description: "Choose a flexible payment plan that works for you.",
    plans: [
      {
        title: "2 pre finished",
        savingsPercent: 15,
        depositPercent: 30,
        durationMonths: 6,
        paymentMethod: "INSTALLMENTS",
        conditions: [
          "Minimum purchase to qualify for SIP",
          "30% initial deposit",
          "6 months payment plan",
        ],
      },
    ],
  },
};

export function getPaymentPlanCollection(
  propertySlug: string,
  fallbackPlans: PropertyPaymentPlan[] = []
): PropertyPaymentPlanCollection | null {
  const configuredPlans = paymentPlansByPropertySlug[propertySlug];
  if (configuredPlans) return configuredPlans;
  if (fallbackPlans.length === 0) return null;

  return {
    heading: "Approved Payment Plans",
    description: "Review the approved payment options for this property.",
    plans: fallbackPlans,
  };
}
