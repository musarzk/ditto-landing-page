export type PropertyCategory =
  | "LAND_AND_PLOTS"
  | "HOUSES"
  | "PRE_FINISHED"
  | "APARTMENTS"
  | "TERRACES"
  | "DEVELOPMENTS";

export type AvailabilityStatus = "AVAILABLE" | "SOLD_OUT" | "COMING_SOON";

export type DevelopmentStatus =
  | "SERVICED_PLOTS"
  | "ONGOING"
  | "UPCOMING"
  | "COMPLETED"
  | "LONG_TERM_INVESTMENT"
  | "PENDING_VERIFICATION";

export type PropertySortOption = "newest" | "price_asc" | "price_desc";

export interface PropertyImage {
  id: string;
  propertyId: string;
  imageUrl: string;
  altText: string;
  displayOrder: number;
  isPlaceholder?: boolean;
}

export interface PropertyPriceOption {
  label: string | null;
  price: number;
  /** Final promotional price, not a discount amount. */
  discount: number | null;
}

export interface PropertyPaymentPlan {
  title: string;
  savingsPercent: number;
  depositPercent: number | null;
  durationMonths: number | null;
  paymentMethod: "INSTALLMENTS" | "OUTRIGHT";
  conditions: string[];
}

export interface PropertyPaymentPlanCollection {
  heading: string;
  description: string;
  plans: PropertyPaymentPlan[];
}

export interface Property {
  id: string;
  name: string;
  slug: string;
  projectName: string;
  shortDescription: string;
  description: string;
  category: PropertyCategory;
  propertyType: string;
  location: string;
  /** Mirrors the first price option for existing filters and sorting. */
  price: number | null;
  /** Final promotional price, not a discount percentage. */
  discount: number | null;
  priceOptions: PropertyPriceOption[];
  currency: string;
  landSize: string | null;
  floorArea: string | null;
  availabilityStatus: AvailabilityStatus;
  developmentStatus: DevelopmentStatus;
  features: string[];
  paymentInfo: string | null;
  paymentPlansAvailable: boolean;
  paymentPlans: PropertyPaymentPlan[];
  images: PropertyImage[];
  featured: boolean;
  published: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PropertySearchParams {
  q?: string;
  category?: PropertyCategory | "";
  location?: string;
  propertyType?: string;
  availability?: AvailabilityStatus | "";
  minPrice?: number;
  maxPrice?: number;
  sort?: PropertySortOption;
  page?: number;
  pageSize?: number;
}

export interface PaginatedPropertiesResult {
  items: Property[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export const CATEGORY_LABELS: Record<PropertyCategory, string> = {
  LAND_AND_PLOTS: "Land & Plots",
  HOUSES: "Houses",
  PRE_FINISHED: "Pre-Finished",
  APARTMENTS: "Apartments",
  TERRACES: "Terraces",
  DEVELOPMENTS: "Property Developments",
};

export const AVAILABILITY_LABELS: Record<AvailabilityStatus, string> = {
  AVAILABLE: "Available",
  SOLD_OUT: "Sold Out",
  COMING_SOON: "Coming Soon",
};

export const DEVELOPMENT_STATUS_LABELS: Record<DevelopmentStatus, string> = {
  SERVICED_PLOTS: "Land / Plot Development",
  ONGOING: "Ongoing Development",
  UPCOMING: "Upcoming Development",
  COMPLETED: "Completed Development",
  LONG_TERM_INVESTMENT: "Long-Term Investment",
  PENDING_VERIFICATION: "Information Coming Soon",
};
