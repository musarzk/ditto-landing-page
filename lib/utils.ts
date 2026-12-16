import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { siteConfig } from "@/lib/config/site";
import type { Property, PropertyPriceOption } from "@/lib/properties/property.types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPropertyPrice(
  price: number | null | undefined,
  currency: string = "NGN"
): string {
  if (price === null || price === undefined || Number.isNaN(price)) {
    return "Contact for Price";
  }

  try {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
      notation: "compact",
      compactDisplay: "short",
      maximumFractionDigits: 1,
    }).format(price);
  } catch {
    return `${currency} ${price.toLocaleString("en-NG")}`;
  }
}

export function getPropertyPricing(
  price: number | null,
  discount: number | null
) {
  const hasDiscount =
    price !== null && discount !== null && discount > 0 && discount < price;

  return {
    hasDiscount,
    displayPrice: hasDiscount ? discount : price,
  };
}

export function getPropertyPriceOptions(
  property: Pick<Property, "priceOptions" | "price" | "discount">
): PropertyPriceOption[] {
  if (property.priceOptions.length > 0) {
    return property.priceOptions;
  }

  if (property.price === null) {
    return [];
  }

  return [
    {
      label: null,
      price: property.price,
      discount: property.discount,
    },
  ];
}

export function getBedroomCountsFromFloorArea(
  floorArea: string | null
): number[] {
  if (!floorArea) return [];

  return Array.from(
    floorArea.matchAll(/\b(\d+)\s*(?:bed(?:room)?s?)\b/gi),
    (match) => Number(match[1])
  );
}

export function getBedroomCountForPriceOption(
  floorArea: string | null,
  optionIndex: number,
  optionCount: number
): number | undefined {
  const bedroomCounts = getBedroomCountsFromFloorArea(floorArea);
  if (bedroomCounts.length === 1) return bedroomCounts[0];
  if (bedroomCounts.length === optionCount) return bedroomCounts[optionIndex];
  return undefined;
}

export function getPriceOptionLabel(
  option: PropertyPriceOption,
  index: number,
  count: number
): string | null {
  return option.label ?? (count > 1 ? `Option ${index + 1}` : null);
}

export function sanitizePhoneForLink(phone: string): string {
  return phone.replace(/[^\d+]/g, "");
}

export function sanitizeWhatsAppDigits(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function buildWhatsAppEnquiryMessage(
  propertyName?: string,
  location?: string
): string {
  if (propertyName && location) {
    return `Hello Ditto Group, I am interested in learning more about ${propertyName} located at ${location}. Kindly provide more information.`;
  }
  if (propertyName) {
    return `Hello Ditto Group, I am interested in learning more about ${propertyName}. Kindly provide more information.`;
  }
  return "Hello Ditto Group, I would like to enquire about your available properties and developments. Kindly provide more information.";
}

export function buildWhatsAppEnquiryUrl(
  propertyName?: string,
  location?: string
): string {
  const message = buildWhatsAppEnquiryMessage(propertyName, location);
  const digits = sanitizeWhatsAppDigits(siteConfig.contact.whatsappNumber);
  const encoded = encodeURIComponent(message);
  return digits
    ? `https://wa.me/${digits}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}

export function buildTelUrl(): string | null {
  const phone = sanitizePhoneForLink(siteConfig.contact.phoneNumber);
  return phone ? `tel:${phone}` : null;
}
