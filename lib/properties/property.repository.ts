import { initialProperties } from "@/data/properties";
import { filterAndPaginateProperties } from "@/lib/properties/property.filters";
import { prismaPropertyAdapter } from "@/lib/properties/prisma.adapter";
import type {
  PaginatedPropertiesResult,
  Property,
  PropertySearchParams,
} from "@/lib/properties/property.types";

/**
 * Determines whether a live PostgreSQL database connection string is configured.
 * When DATABASE_URL is absent, the repository cleanly uses the verified local
 * TypeScript inventory without attempting a fake database connection.
 */
export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim());
}

const localRepository = {
  async getAllProperties(): Promise<Property[]> {
    return [...initialProperties].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  async getPublishedProperties(): Promise<Property[]> {
    return initialProperties
      .filter((p) => p.published)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  },

  async getFeaturedProperties(limit = 6): Promise<Property[]> {
    return initialProperties
      .filter((p) => p.published && p.featured)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      .slice(0, limit);
  },

  async getPropertyBySlug(slug: string): Promise<Property | null> {
    const match = initialProperties.find(
      (p) => p.slug === slug && p.published
    );
    return match ?? null;
  },

  async searchProperties(
    params: PropertySearchParams
  ): Promise<PaginatedPropertiesResult> {
    return filterAndPaginateProperties(initialProperties, params);
  },

  async getRelatedProperties(
    property: Property,
    limit = 3
  ): Promise<Property[]> {
    return initialProperties
      .filter((p) => p.published && p.id !== property.id)
      .sort((a, b) => {
        const scoreA =
          (a.category === property.category ? 2 : 0) +
          (a.location === property.location ? 1 : 0);
        const scoreB =
          (b.category === property.category ? 2 : 0) +
          (b.location === property.location ? 1 : 0);
        if (scoreB !== scoreA) return scoreB - scoreA;
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      })
      .slice(0, limit);
  },

  async getPropertyLocations(): Promise<string[]> {
    const set = new Set(
      initialProperties.filter((p) => p.published).map((p) => p.location)
    );
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  },

  async getPropertyTypes(): Promise<string[]> {
    const set = new Set(
      initialProperties.filter((p) => p.published).map((p) => p.propertyType)
    );
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  },
};

function getAdapter() {
  return isDatabaseConfigured() ? prismaPropertyAdapter : localRepository;
}

export async function getAllProperties(): Promise<Property[]> {
  try {
    return await getAdapter().getAllProperties();
  } catch (error) {
    console.error("[property.repository] Failed to fetch all properties:", error);
    throw new Error("Unable to load property records.");
  }
}

export async function getPublishedProperties(): Promise<Property[]> {
  try {
    return await getAdapter().getPublishedProperties();
  } catch (error) {
    console.error(
      "[property.repository] Failed to fetch published properties:",
      error
    );
    throw new Error("Unable to load published properties.");
  }
}

export async function getFeaturedProperties(limit = 6): Promise<Property[]> {
  try {
    return await getAdapter().getFeaturedProperties(limit);
  } catch (error) {
    console.error(
      "[property.repository] Failed to fetch featured properties:",
      error
    );
    throw new Error("Unable to load featured properties.");
  }
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  try {
    return await getAdapter().getPropertyBySlug(slug);
  } catch (error) {
    console.error(
      `[property.repository] Failed to fetch property by slug "${slug}":`,
      error
    );
    throw new Error("Unable to load property details.");
  }
}

export async function searchProperties(
  params: PropertySearchParams
): Promise<PaginatedPropertiesResult> {
  try {
    return await getAdapter().searchProperties(params);
  } catch (error) {
    console.error("[property.repository] Failed to search properties:", error);
    throw new Error("Unable to search properties right now.");
  }
}

export async function getRelatedProperties(
  property: Property,
  limit = 3
): Promise<Property[]> {
  try {
    return await getAdapter().getRelatedProperties(property, limit);
  } catch (error) {
    console.error(
      "[property.repository] Failed to fetch related properties:",
      error
    );
    return [];
  }
}

export async function getPropertyLocations(): Promise<string[]> {
  try {
    return await getAdapter().getPropertyLocations();
  } catch (error) {
    console.error(
      "[property.repository] Failed to fetch property locations:",
      error
    );
    return [];
  }
}

export async function getPropertyTypes(): Promise<string[]> {
  try {
    return await getAdapter().getPropertyTypes();
  } catch (error) {
    console.error(
      "[property.repository] Failed to fetch property types:",
      error
    );
    return [];
  }
}

export { localRepository };
