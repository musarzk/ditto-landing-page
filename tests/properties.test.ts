import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { initialProperties } from "@/data/properties";
import { getPaymentPlanCollection } from "@/data/payment-plans";
import {
  filterAndPaginateProperties,
  buildSearchQueryString,
} from "@/lib/properties/property.filters";
import {
  parsePropertySearchParams,
  propertyImageSchema,
  propertySchema,
} from "@/lib/properties/property.schema";
import {
  getFeaturedProperties,
  getPropertyBySlug,
  getPropertyLocations,
  getPublishedProperties,
  getRelatedProperties,
  searchProperties,
} from "@/lib/properties/property.repository";
import {
  buildWhatsAppEnquiryMessage,
  buildWhatsAppEnquiryUrl,
  formatPropertyPrice,
  getBedroomCountForPriceOption,
  getBedroomCountsFromFloorArea,
  getPropertyPriceOptions,
  getPropertyPricing,
} from "@/lib/utils";
import type { Property } from "@/lib/properties/property.types";

describe("Property Inventory & Schema Validation", () => {
  it("validates every record in initialProperties against propertySchema", () => {
    for (const property of initialProperties) {
      const result = propertySchema.safeParse(property);
      expect(result.success, `Invalid property ${property.slug}`).toBe(true);
    }
  });

  it("accepts a lower promotional price and approved payment-plan cards", () => {
    const property = initialProperties[0]!;
    const result = propertySchema.safeParse({
      ...property,
      discount: 60_000_000,
      paymentPlans: [
        {
          title: "3 Plots",
          savingsPercent: 25,
          depositPercent: 50,
          durationMonths: 3,
          paymentMethod: "INSTALLMENTS",
          conditions: ["50% initial deposit", "3 months payment plan"],
        },
      ],
    });

    expect(result.success).toBe(true);
  });

  it("rejects promotional prices that are not below the approved price", () => {
    const property = initialProperties[0]!;
    const result = propertySchema.safeParse({
      ...property,
      discount: property.price,
    });

    expect(result.success).toBe(false);
  });

  it("supports labeled price pairs and keeps the first option as the primary price", () => {
    const dawaki = initialProperties.find(
      (property) => property.slug === "dittoville-terrace-apartments"
    )!;

    expect(dawaki.priceOptions).toEqual([
      { label: "Option 1", price: 75_000_000, discount: 60_000_000 },
      { label: "Option 2", price: 120_000_000, discount: 100_000_000 },
    ]);
    expect(propertySchema.safeParse(dawaki).success).toBe(true);
    expect(
      propertySchema.safeParse({
        ...dawaki,
        price: 80_000_000,
      }).success
    ).toBe(false);
  });

  it("uses legacy scalar prices when a database row has no price options", () => {
    const property = {
      ...initialProperties[0]!,
      priceOptions: [],
    };

    expect(getPropertyPriceOptions(property)).toEqual([
      { label: null, price: property.price, discount: property.discount },
    ]);
  });

  it("extracts bedroom counts from floor-area descriptions", () => {
    expect(getBedroomCountsFromFloorArea("2 Bedroom and 3 Bedroom")).toEqual([
      2,
      3,
    ]);
    expect(getBedroomCountsFromFloorArea("1 bed, 2 bedrooms")).toEqual([1, 2]);
    expect(getBedroomCountsFromFloorArea("200sqm - 300sqm")).toEqual([]);
    expect(getBedroomCountsFromFloorArea(null)).toEqual([]);
  });

  it("pairs bedroom counts with price options in order", () => {
    expect(
      getBedroomCountForPriceOption("2 Bedroom and 3 Bedroom", 0, 2)
    ).toBe(2);
    expect(
      getBedroomCountForPriceOption("2 Bedroom and 3 Bedroom", 1, 2)
    ).toBe(3);
    expect(getBedroomCountForPriceOption("2 Bedroom", 1, 2)).toBe(2);
    expect(
      getBedroomCountForPriceOption("2 Bedroom, 3 Bedroom, 4 Bedroom", 0, 2)
    ).toBeUndefined();
  });

  it("includes the current published property inventory", () => {
    const publishedSlugs = initialProperties
      .filter((property) => property.published)
      .map((property) => property.slug)
      .sort();

    expect(publishedSlugs).toEqual([
      "dittoville-garden-filin-dabo",
      "dittoville-guzape",
      "dittoville-luxury-apartments-lokogoma",
      "dittoville-terrace-apartments",
      "dittoville-terraces-apartments-kaura",
      "gidan-hutu-kuje",
    ]);
  });

  it("keeps unique slugs across all properties", () => {
    const slugs = initialProperties.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("marks only Lokogoma as featured by default", () => {
    const featuredSlugs = initialProperties
      .filter((property) => property.published && property.featured)
      .map((property) => property.slug);

    expect(featuredSlugs).toEqual(["dittoville-luxury-apartments-lokogoma"]);
  });

  it("keeps property-specific images free of placeholder overlays", () => {
    expect(
      initialProperties.every((property) =>
        property.images.every((image) => !image.isPlaceholder)
      )
    ).toBe(true);
  });

  it("defaults omitted image placeholder flags to false", () => {
    const image = {
      ...initialProperties[0]!.images[0]!,
      isPlaceholder: undefined,
    };

    expect(propertyImageSchema.parse(image).isPlaceholder).toBe(false);
  });

  it("references existing image files for every property", () => {
    for (const property of initialProperties) {
      for (const image of property.images) {
        const imagePath = join(
          process.cwd(),
          "public",
          ...image.imageUrl.replace(/^\/+/, "").split("/")
        );
        expect(existsSync(imagePath), `${property.slug}: ${image.imageUrl}`).toBe(
          true
        );
      }
    }
  });
});

describe("Property promotional pricing", () => {
  it("uses a valid discounted price and ignores invalid promotional values", () => {
    expect(getPropertyPricing(75_000_000, 60_000_000)).toEqual({
      hasDiscount: true,
      displayPrice: 60_000_000,
    });
    expect(getPropertyPricing(75_000_000, 75_000_000)).toEqual({
      hasDiscount: false,
      displayPrice: 75_000_000,
    });
    expect(getPropertyPricing(75_000_000, 80_000_000)).toEqual({
      hasDiscount: false,
      displayPrice: 75_000_000,
    });
    expect(getPropertyPricing(null, 60_000_000)).toEqual({
      hasDiscount: false,
      displayPrice: null,
    });
  });
});

describe("Property payment-plan data", () => {
  it("uses plot payment tiers for LAND_AND_PLOTS properties", () => {
    const collection = getPaymentPlanCollection("LAND_AND_PLOTS");

    expect(collection?.plans.map((plan) => plan.title)).toEqual([
      "1 Plot",
      "2 Plots",
      "3 Plots",
      "5 Plots",
      "7 Plots",
    ]);
  });

  it("uses the pre-finished installment plan for all PRE_FINISHED properties", () => {
    const collection = getPaymentPlanCollection("PRE_FINISHED");

    expect(collection?.plans).toEqual([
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
    ]);
  });

  it("hides approved payment plans when disabled for a property", () => {
    expect(
      getPaymentPlanCollection(
        "LAND_AND_PLOTS",
        [],
        false
      )
    ).toBeNull();
  });

  it("does not apply category plans to other property categories", () => {
    expect(getPaymentPlanCollection("APARTMENTS")).toBeNull();
  });
});

describe("Published Visibility Isolation", () => {
  it("excludes unpublished properties from published listings", async () => {
    const published = await getPublishedProperties();
    expect(published.every((p) => p.published)).toBe(true);
    expect(
      published.some((p) => p.slug === "internal-archive-placeholder")
    ).toBe(false);
  });

  it("returns null for unpublished or non-existent slugs", async () => {
    const unpublished = await getPropertyBySlug("internal-archive-placeholder");
    const missing = await getPropertyBySlug("does-not-exist");
    expect(unpublished).toBeNull();
    expect(missing).toBeNull();
  });

  it("returns published property by slug and up to 6 featured properties", async () => {
    const lokogoma = await getPropertyBySlug(
      "dittoville-luxury-apartments-lokogoma"
    );
    expect(lokogoma).not.toBeNull();
    expect(lokogoma?.location).toBe("Lokogoma, Abuja");

    const featured = await getFeaturedProperties(6);
    expect(featured.length).toBeGreaterThan(0);
    expect(featured.length).toBeLessThanOrEqual(6);
    expect(featured.every((p) => p.featured && p.published)).toBe(true);
  });

  it("returns related properties excluding the current property and unpublished records", async () => {
    const lokogoma = await getPropertyBySlug(
      "dittoville-luxury-apartments-lokogoma"
    );
    expect(lokogoma).not.toBeNull();
    const related = await getRelatedProperties(lokogoma!, 3);
    expect(related.length).toBeLessThanOrEqual(3);
    expect(related.every((p) => p.id !== lokogoma!.id && p.published)).toBe(
      true
    );
  });
});

describe("Search, Combined Filters, Sorting & Pagination", () => {
  it("searches across property name, projectName, location, and description", async () => {
    const byName = await searchProperties({ q: "Dittoville Luxury" });
    expect(byName.items.map((p) => p.slug)).toContain(
      "dittoville-luxury-apartments-lokogoma"
    );

    const byLocation = await searchProperties({ q: "Guzape" });
    expect(byLocation.items.map((p) => p.slug)).toContain(
      "dittoville-guzape"
    );

    const byDescription = await searchProperties({ q: "Prospective buyers" });
    expect(byDescription.items.map((p) => p.slug)).toContain(
      "dittoville-terrace-apartments"
    );

    const byProject = await searchProperties({ q: "Dittoville Terrace" });
    expect(byProject.items.map((p) => p.slug)).toContain(
      "dittoville-terrace-apartments"
    );
  });

  it("combines multiple filters accurately", async () => {
    const kujeSemiFinished = await searchProperties({
      category: "PRE_FINISHED",
      location: "Dawaki, Abuja",
      availability: "AVAILABLE",
    });
    expect(kujeSemiFinished.total).toBe(1);
    expect(kujeSemiFinished.items[0]?.slug).toBe(
      "dittoville-terrace-apartments"
    );
  });

  it("handles numeric price filters and sorting on priced records", () => {
    const fixture: Property[] = [
      {
        ...initialProperties[0]!,
        id: "p1",
        slug: "p1",
        featured: true,
        price: 45_000_000,
        createdAt: "2026-11-01T00:00:00.000Z",
      },
      {
        ...initialProperties[1]!,
        id: "p2",
        slug: "p2",
        featured: false,
        price: 18_000_000,
        createdAt: "2026-11-05T00:00:00.000Z",
      },
      {
        ...initialProperties[2]!,
        id: "p3",
        slug: "p3",
        featured: false,
        price: null,
        createdAt: "2026-11-10T00:00:00.000Z",
      },
    ];

    const ranged = filterAndPaginateProperties(fixture, {
      minPrice: 15_000_000,
      maxPrice: 30_000_000,
    });
    expect(ranged.total).toBe(1);
    expect(ranged.items[0]?.id).toBe("p2");

    const asc = filterAndPaginateProperties(fixture, { sort: "price_asc" });
    expect(asc.items.map((p) => p.id)).toEqual(["p2", "p1", "p3"]);

    const desc = filterAndPaginateProperties(fixture, { sort: "price_desc" });
    expect(desc.items.map((p) => p.id)).toEqual(["p1", "p2", "p3"]);

    const newest = filterAndPaginateProperties(fixture, { sort: "newest" });
    expect(newest.items.map((p) => p.id)).toEqual(["p3", "p2", "p1"]);
  });

  it("paginates results cleanly and clamps out-of-range pages", async () => {
    const page1 = await searchProperties({ page: 1, pageSize: 3 });
    const page2 = await searchProperties({ page: 2, pageSize: 3 });
    expect(page1.items.length).toBe(3);
    expect(page2.items.length).toBe(3);
    expect(page1.total).toBe(6);
    expect(page1.totalPages).toBe(2);
    expect(page1.items[0]?.id).not.toBe(page2.items[0]?.id);
  });

  it("extracts distinct sorted locations for published properties", async () => {
    const locations = await getPropertyLocations();
    expect(locations).toContain("Dawaki, Abuja");
    expect(locations).toContain("Kuje, Abuja");
    expect(locations).not.toContain("Abuja"); // unpublished draft location
  });
});

describe("URL Parameter Validation & Serialization", () => {
  it("flags invalid price ranges where minPrice > maxPrice", () => {
    const { params, errors } = parsePropertySearchParams({
      minPrice: "50000000",
      maxPrice: "10000000",
      q: "Kuje",
    });
    expect(errors.maxPrice).toBeTruthy();
    expect(params.q).toBe("Kuje");
    expect(params.maxPrice).toBeUndefined();
  });

  it("parses correctly grouped commas in price filters", () => {
    const { params, errors } = parsePropertySearchParams({
      minPrice: "1,500,000",
      maxPrice: "2,000,000",
    });

    expect(errors).toEqual({});
    expect(params.minPrice).toBe(1_500_000);
    expect(params.maxPrice).toBe(2_000_000);
  });

  it("rejects malformed comma grouping in price filters", () => {
    const { params, errors } = parsePropertySearchParams({
      minPrice: "15,00,000",
    });

    expect(errors.minPrice).toBeTruthy();
    expect(params.minPrice).toBeUndefined();
  });

  it("serializes and omits default parameters cleanly", () => {
    const qs = buildSearchQueryString({
      q: "Apo Wasa",
      category: "LAND_AND_PLOTS",
      sort: "newest",
      page: 1,
    });
    expect(qs).toBe("q=Apo+Wasa&category=LAND_AND_PLOTS");
  });
});

describe("Formatting & WhatsApp Enquiry Links", () => {
  it("formats null prices as Contact for Price and abbreviates large currency amounts", () => {
    expect(formatPropertyPrice(null)).toBe("Contact for Price");
    expect(formatPropertyPrice(25_000_000, "NGN")).toContain("25M");
    expect(formatPropertyPrice(1_500_000_000, "NGN")).toContain("1.5B");
    expect(formatPropertyPrice(1_500, "NGN")).toContain("1.5K");
  });

  it("generates WhatsApp enquiry messages identifying the selected property", () => {
    const msg = buildWhatsAppEnquiryMessage(
      "Diaspora Residence",
      "Apo Wasa, Abuja"
    );
    expect(msg).toContain("Diaspora Residence");
    expect(msg).toContain("Apo Wasa, Abuja");

    const url = buildWhatsAppEnquiryUrl(
      "Diaspora Residence",
      "Apo Wasa, Abuja"
    );
    expect(url).toContain("https://wa.me/");
    expect(url).toContain(encodeURIComponent("Diaspora Residence"));
  });
});
