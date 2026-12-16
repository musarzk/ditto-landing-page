import type {
  PropertyCategory,
  PropertyPaymentPlan,
  PropertyPaymentPlanCollection,
} from "@/lib/properties/property.types";

const paymentPlansByCategory: Partial<
  Record<PropertyCategory, PropertyPaymentPlanCollection>
> = {
  LAND_AND_PLOTS: {
    heading: "Payment Plans",
    description: "Choose a flexible payment plan that works for you.",
    plans: [
      {
        title: "1 Plot",
        savingsPercent: 10,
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
  PRE_FINISHED: {
    heading: "Payment Plans",
    description: "Choose a flexible payment plan that works for you.",
    plans: [
      {
        title: "1 pre finished",
        savingsPercent: 5,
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
  category: PropertyCategory,
  fallbackPlans: PropertyPaymentPlan[] = [],
  paymentPlansAvailable = true
): PropertyPaymentPlanCollection | null {
  if (!paymentPlansAvailable) return null;
  const configuredPlans = paymentPlansByCategory[category];
  if (configuredPlans) return configuredPlans;
  if (fallbackPlans.length === 0) return null;

  return {
    heading: "Approved Payment Plans",
    description: "Review the approved payment options for this property.",
    plans: fallbackPlans,
  };
}
