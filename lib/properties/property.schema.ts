import { z } from "zod";

export const propertyCategorySchema = z.enum([
  "LAND_AND_PLOTS",
  "HOUSES",
  "PRE_FINISHED",
  "APARTMENTS",
  "TERRACES",
  "DEVELOPMENTS",
]);

export const availabilityStatusSchema = z.enum([
  "AVAILABLE",
  "SOLD_OUT",
  "COMING_SOON",
]);

export const developmentStatusSchema = z.enum([
  "SERVICED_PLOTS",
  "ONGOING",
  "UPCOMING",
  "COMPLETED",
  "LONG_TERM_INVESTMENT",
  "PENDING_VERIFICATION",
]);

export const propertySortSchema = z.enum(["newest", "price_asc", "price_desc"]);

const priceInputPattern = /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/;

export function parsePriceInput(value: unknown): number | undefined {
  if (value === undefined || value === null) return undefined;

  const input = String(value).trim();
  if (!input) return undefined;
  if (!priceInputPattern.test(input)) return Number.NaN;

  const price = Number(input.replace(/,/g, ""));
  return Number.isFinite(price) ? price : Number.NaN;
}

export const propertyImageSchema = z.object({
  id: z.string().min(1),
  propertyId: z.string().min(1),
  imageUrl: z.string().min(1),
  altText: z.string().min(1),
  displayOrder: z.number().int().nonnegative(),
  isPlaceholder: z.boolean().default(false),
});

export const propertyPriceOptionSchema = z
  .object({
    label: z.string().trim().min(1).nullable(),
    price: z.number().nonnegative(),
    discount: z.number().positive().nullable(),
  })
  .superRefine((option, ctx) => {
    if (option.discount !== null && option.discount >= option.price) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["discount"],
        message: "Promotional price must be lower than the listed price",
      });
    }
  });

export const propertyPriceOptionsSchema = z.array(propertyPriceOptionSchema);

const propertyPaymentPlanSchema = z.object({
  title: z.string().trim().min(1),
  savingsPercent: z.number().positive().max(100),
  depositPercent: z.number().positive().max(100).nullable(),
  durationMonths: z.number().int().positive().nullable(),
  paymentMethod: z.enum(["INSTALLMENTS", "OUTRIGHT"]),
  conditions: z.array(z.string().trim().min(1)),
});

export const propertySchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, or hyphens"),
  projectName: z.string().min(1),
  shortDescription: z.string().min(1),
  description: z.string().min(1),
  category: propertyCategorySchema,
  propertyType: z.string().min(1),
  location: z.string().min(1),
  price: z.number().nonnegative().nullable(),
  discount: z.number().positive().nullable(),
  priceOptions: propertyPriceOptionsSchema,
  currency: z.string().min(3).max(5).default("NGN"),
  landSize: z.string().nullable(),
  floorArea: z.string().nullable(),
  availabilityStatus: availabilityStatusSchema,
  developmentStatus: developmentStatusSchema,
  features: z.array(z.string()),
  paymentInfo: z.string().nullable(),
  paymentPlansAvailable: z.boolean(),
  paymentPlans: z.array(propertyPaymentPlanSchema),
  images: z.array(propertyImageSchema).min(1),
  featured: z.boolean(),
  published: z.boolean(),
  seoTitle: z.string().nullable(),
  seoDescription: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
}).superRefine((property, ctx) => {
  if (
    property.discount !== null &&
    (property.price === null || property.discount >= property.price)
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["discount"],
      message: "Discounted price must be lower than the approved price",
    });
  }

  const primaryPriceOption = property.priceOptions[0];
  if (
    primaryPriceOption &&
    (property.price !== primaryPriceOption.price ||
      property.discount !== primaryPriceOption.discount)
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["priceOptions", 0],
      message: "The first price option must match the property's primary price",
    });
  }
});

const optionalPriceField = z.preprocess((val) => {
  return parsePriceInput(val);
}, z.number().nonnegative("Price must be zero or greater").optional());

export const propertySearchInputSchema = z
  .object({
    q: z
      .string()
      .trim()
      .max(120, "Search query is too long")
      .optional()
      .default(""),
    category: z.union([propertyCategorySchema, z.literal("")]).optional().default(""),
    location: z.string().trim().max(100).optional().default(""),
    propertyType: z.string().trim().max(100).optional().default(""),
    availability: z
      .union([availabilityStatusSchema, z.literal("")])
      .optional()
      .default(""),
    minPrice: optionalPriceField,
    maxPrice: optionalPriceField,
    sort: propertySortSchema.optional().default("newest"),
    page: z.coerce.number().int().min(1).optional().default(1),
    pageSize: z.coerce.number().int().min(1).max(24).optional().default(9),
  })
  .superRefine((data, ctx) => {
    if (
      data.minPrice !== undefined &&
      data.maxPrice !== undefined &&
      data.minPrice > data.maxPrice
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["maxPrice"],
        message: "Maximum price must be greater than or equal to minimum price",
      });
    }
  });

export type ValidatedPropertySearch = z.infer<typeof propertySearchInputSchema>;

/**
 * Safely parses raw URL searchParams (or form inputs) into validated search parameters.
 * Invalid values gracefully fall back to safe defaults while surfacing field errors if needed.
 */
export function parsePropertySearchParams(
  raw: Record<string, string | string[] | undefined>
): {
  params: ValidatedPropertySearch;
  errors: Record<string, string>;
} {
  const first = (key: string): string | undefined => {
    const value = raw[key];
    return Array.isArray(value) ? value[0] : value;
  };

  const candidate = {
    q: first("q") ?? "",
    category: first("category") ?? "",
    location: first("location") ?? "",
    propertyType: first("propertyType") ?? "",
    availability: first("availability") ?? "",
    minPrice: first("minPrice"),
    maxPrice: first("maxPrice"),
    sort: first("sort") ?? "newest",
    page: first("page") ?? "1",
    pageSize: first("pageSize") ?? "9",
  };

  const parsed = propertySearchInputSchema.safeParse(candidate);
  if (parsed.success) {
    return { params: parsed.data, errors: {} };
  }

  const errors: Record<string, string> = {};
  for (const issue of parsed.error.issues) {
    const field = String(issue.path[0] ?? "form");
    if (!errors[field]) {
      errors[field] = issue.message;
    }
  }

  // Build safe fallback while preserving valid individual fields
  const fallback = propertySearchInputSchema.parse({
    q: typeof candidate.q === "string" ? candidate.q.slice(0, 120) : "",
    category: propertyCategorySchema.safeParse(candidate.category).success
      ? candidate.category
      : "",
    location: typeof candidate.location === "string" ? candidate.location : "",
    propertyType:
      typeof candidate.propertyType === "string" ? candidate.propertyType : "",
    availability: availabilityStatusSchema.safeParse(candidate.availability).success
      ? candidate.availability
      : "",
    minPrice:
      !errors.minPrice && candidate.minPrice !== undefined
        ? candidate.minPrice
        : undefined,
    maxPrice:
      !errors.maxPrice && !errors.minPrice && candidate.maxPrice !== undefined
        ? candidate.maxPrice
        : undefined,
    sort: propertySortSchema.safeParse(candidate.sort).success
      ? candidate.sort
      : "newest",
    page: 1,
    pageSize: 9,
  });

  return { params: fallback, errors };
}
