import type {
  PaginatedPropertiesResult,
  Property,
  PropertySearchParams,
} from "@/lib/properties/property.types";

/**
 * Applies keyword search, multi-facet filters, sorting, and pagination
 * to an array of published Property records.
 * Mirrors the exact query semantics of the Prisma/PostgreSQL adapter so
 * local repository mode and production database mode stay 100% consistent.
 */
export function filterAndPaginateProperties(
  properties: readonly Property[],
  params: PropertySearchParams
): PaginatedPropertiesResult {
  const query = params.q?.trim().toLowerCase() ?? "";
  const category = params.category || "";
  const location = params.location?.trim().toLowerCase() ?? "";
  const propertyType = params.propertyType?.trim().toLowerCase() ?? "";
  const availability = params.availability || "";
  const minPrice = params.minPrice;
  const maxPrice = params.maxPrice;
  const sort = params.sort ?? "newest";
  const pageSize = Math.max(1, Math.min(24, params.pageSize ?? 9));

  const filtered = properties.filter((property) => {
    if (!property.published) return false;

    if (query) {
      const searchable = [
        property.name,
        property.projectName,
        property.location,
        property.description,
        property.shortDescription,
      ]
        .join(" ")
        .toLowerCase();

      if (!searchable.includes(query)) {
        return false;
      }
    }

    if (category && property.category !== category) {
      return false;
    }

    if (location && property.location.toLowerCase() !== location) {
      return false;
    }

    if (propertyType && property.propertyType.toLowerCase() !== propertyType) {
      return false;
    }

    if (availability && property.availabilityStatus !== availability) {
      return false;
    }

    if (minPrice !== undefined) {
      if (property.price === null || property.price < minPrice) {
        return false;
      }
    }

    if (maxPrice !== undefined) {
      if (property.price === null || property.price > maxPrice) {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "price_asc") {
      if (a.price === null && b.price === null) {
        return b.createdAt.localeCompare(a.createdAt);
      }
      if (a.price === null) return 1;
      if (b.price === null) return -1;
      return a.price - b.price;
    }

    if (sort === "price_desc") {
      if (a.price === null && b.price === null) {
        return b.createdAt.localeCompare(a.createdAt);
      }
      if (a.price === null) return 1;
      if (b.price === null) return -1;
      return b.price - a.price;
    }

    // Default: newest first
    return (
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  });

  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.max(1, Math.min(params.page ?? 1, totalPages));
  const start = (safePage - 1) * pageSize;
  const items = sorted.slice(start, start + pageSize);

  return {
    items,
    total,
    page: safePage,
    pageSize,
    totalPages,
  };
}

export function buildSearchQueryString(
  params: Partial<PropertySearchParams>
): string {
  const search = new URLSearchParams();

  if (params.q && params.q.trim()) search.set("q", params.q.trim());
  if (params.category) search.set("category", params.category);
  if (params.location && params.location.trim()) {
    search.set("location", params.location.trim());
  }
  if (params.propertyType && params.propertyType.trim()) {
    search.set("propertyType", params.propertyType.trim());
  }
  if (params.availability) search.set("availability", params.availability);
  if (params.minPrice !== undefined && !Number.isNaN(params.minPrice)) {
    search.set("minPrice", String(params.minPrice));
  }
  if (params.maxPrice !== undefined && !Number.isNaN(params.maxPrice)) {
    search.set("maxPrice", String(params.maxPrice));
  }
  if (params.sort && params.sort !== "newest") search.set("sort", params.sort);
  if (params.page && params.page > 1) search.set("page", String(params.page));

  return search.toString();
}
