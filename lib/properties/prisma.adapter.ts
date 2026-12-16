import { prisma } from "@/lib/prisma";
import type {
  AvailabilityStatus,
  DevelopmentStatus,
  PaginatedPropertiesResult,
  Property,
  PropertyCategory,
  PropertySearchParams,
} from "@/lib/properties/property.types";
import { propertyPriceOptionsSchema } from "@/lib/properties/property.schema";

interface PrismaImageRow {
  id: string;
  propertyId: string;
  imageUrl: string;
  altText: string;
  displayOrder: number;
  isPlaceholder: boolean;
}

interface PrismaPropertyRow {
  id: string;
  name: string;
  slug: string;
  projectName: string;
  shortDescription: string;
  description: string;
  category: string;
  propertyType: string;
  location: string;
  price: number | null;
  discount: number | null;
  priceOptions: unknown;
  currency: string;
  landSize: string | null;
  floorArea: string | null;
  availabilityStatus: string;
  developmentStatus: string;
  features: string[];
  paymentInfo: string | null;
  paymentPlansAvailable: boolean;
  paymentPlans: unknown;
  featured: boolean;
  published: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
  images: PrismaImageRow[];
  createdAt: Date;
  updatedAt: Date;
}

interface PrismaWhereInput {
  published?: boolean;
  id?: { not: string };
  slug?: string;
  featured?: boolean;
  category?: PropertyCategory;
  availabilityStatus?: AvailabilityStatus;
  location?: { equals: string; mode: "insensitive" };
  propertyType?: { equals: string; mode: "insensitive" };
  price?: { gte?: number; lte?: number };
  OR?: Array<Record<string, { contains: string; mode: "insensitive" }>>;
}

type PrismaOrderBy =
  | { createdAt: "asc" | "desc" }
  | { location: "asc" | "desc" }
  | { propertyType: "asc" | "desc" }
  | { price: { sort: "asc" | "desc"; nulls: "last" | "first" } };

interface PropertyDelegate {
  findMany(args: {
    where?: PrismaWhereInput;
    include?: { images: { orderBy: { displayOrder: "asc" } } };
    orderBy?: PrismaOrderBy | PrismaOrderBy[];
    skip?: number;
    take?: number;
    select?: Record<string, boolean>;
    distinct?: string[];
  }): Promise<PrismaPropertyRow[]>;
  findFirst(args: {
    where?: PrismaWhereInput;
    include?: { images: { orderBy: { displayOrder: "asc" } } };
  }): Promise<PrismaPropertyRow | null>;
  count(args: { where?: PrismaWhereInput }): Promise<number>;
}

interface TypedPrismaClient {
  property: PropertyDelegate;
}

function getPrismaClient(): TypedPrismaClient {
  return prisma as unknown as TypedPrismaClient;
}

function mapPrismaProperty(record: PrismaPropertyRow): Property {
  const priceOptions = propertyPriceOptionsSchema.parse(record.priceOptions);
  const primaryPriceOption = priceOptions[0];
  if (
    primaryPriceOption &&
    (record.price !== primaryPriceOption.price ||
      record.discount !== primaryPriceOption.discount)
  ) {
    throw new Error(
      `Property "${record.slug}" has a primary price that does not match its first price option.`
    );
  }

  const paymentPlans = Array.isArray(record.paymentPlans)
    ? record.paymentPlans.filter(
        (
          plan
        ): plan is {
          title: string;
          savingsPercent: number;
          depositPercent: number | null;
          durationMonths: number | null;
          paymentMethod: "INSTALLMENTS" | "OUTRIGHT";
          conditions: string[];
        } =>
          typeof plan === "object" &&
          plan !== null &&
          "title" in plan &&
          typeof plan.title === "string" &&
          "savingsPercent" in plan &&
          typeof plan.savingsPercent === "number" &&
          "depositPercent" in plan &&
          (typeof plan.depositPercent === "number" ||
            plan.depositPercent === null) &&
          "durationMonths" in plan &&
          (typeof plan.durationMonths === "number" ||
            plan.durationMonths === null) &&
          "paymentMethod" in plan &&
          (plan.paymentMethod === "INSTALLMENTS" ||
            plan.paymentMethod === "OUTRIGHT") &&
          "conditions" in plan &&
          Array.isArray(plan.conditions) &&
          plan.conditions.every(
            (condition: unknown): condition is string =>
              typeof condition === "string"
          )
      )
    : [];

  return {
    id: record.id,
    name: record.name,
    slug: record.slug,
    projectName: record.projectName,
    shortDescription: record.shortDescription,
    description: record.description,
    category: record.category as PropertyCategory,
    propertyType: record.propertyType,
    location: record.location,
    price: record.price,
    discount: record.discount,
    priceOptions,
    currency: record.currency,
    landSize: record.landSize,
    floorArea: record.floorArea,
    availabilityStatus: record.availabilityStatus as AvailabilityStatus,
    developmentStatus: record.developmentStatus as DevelopmentStatus,
    features: record.features,
    paymentInfo: record.paymentInfo,
    paymentPlansAvailable: record.paymentPlansAvailable,
    paymentPlans,
    images: [...record.images]
      .sort((a, b) => a.displayOrder - b.displayOrder)
      .map((img) => ({
        id: img.id,
        propertyId: img.propertyId,
        imageUrl: img.imageUrl,
        altText: img.altText,
        displayOrder: img.displayOrder,
        isPlaceholder: img.isPlaceholder,
      })),
    featured: record.featured,
    published: record.published,
    seoTitle: record.seoTitle,
    seoDescription: record.seoDescription,
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
  };
}

export const prismaPropertyAdapter = {
  async getAllProperties(): Promise<Property[]> {
    const prisma = getPrismaClient();
    const rows = await prisma.property.findMany({
      include: { images: { orderBy: { displayOrder: "asc" } } },
      orderBy: { createdAt: "desc" },
    });
    return rows.map(mapPrismaProperty);
  },

  async getPublishedProperties(): Promise<Property[]> {
    const prisma = getPrismaClient();
    const rows = await prisma.property.findMany({
      where: { published: true },
      include: { images: { orderBy: { displayOrder: "asc" } } },
      orderBy: { createdAt: "desc" },
    });
    return rows.map(mapPrismaProperty);
  },

  async getFeaturedProperties(limit = 6): Promise<Property[]> {
    const prisma = getPrismaClient();
    const rows = await prisma.property.findMany({
      where: { published: true, featured: true },
      include: { images: { orderBy: { displayOrder: "asc" } } },
      orderBy: { createdAt: "desc" },
      take: limit,
    });
    return rows.map(mapPrismaProperty);
  },

  async getPropertyBySlug(slug: string): Promise<Property | null> {
    const prisma = getPrismaClient();
    const row = await prisma.property.findFirst({
      where: { slug, published: true },
      include: { images: { orderBy: { displayOrder: "asc" } } },
    });
    return row ? mapPrismaProperty(row) : null;
  },

  async searchProperties(
    params: PropertySearchParams
  ): Promise<PaginatedPropertiesResult> {
    const prisma = getPrismaClient();
    const pageSize = Math.max(1, Math.min(24, params.pageSize ?? 9));
    const page = Math.max(1, params.page ?? 1);

    const where: PrismaWhereInput = {
      published: true,
    };

    if (params.q && params.q.trim()) {
      const term = params.q.trim();
      where.OR = [
        { name: { contains: term, mode: "insensitive" } },
        { projectName: { contains: term, mode: "insensitive" } },
        { location: { contains: term, mode: "insensitive" } },
        { description: { contains: term, mode: "insensitive" } },
        { shortDescription: { contains: term, mode: "insensitive" } },
      ];
    }

    if (params.category) {
      where.category = params.category;
    }

    if (params.location && params.location.trim()) {
      where.location = { equals: params.location.trim(), mode: "insensitive" };
    }

    if (params.propertyType && params.propertyType.trim()) {
      where.propertyType = {
        equals: params.propertyType.trim(),
        mode: "insensitive",
      };
    }

    if (params.availability) {
      where.availabilityStatus = params.availability;
    }

    if (params.minPrice !== undefined || params.maxPrice !== undefined) {
      where.price = {
        ...(params.minPrice !== undefined ? { gte: params.minPrice } : {}),
        ...(params.maxPrice !== undefined ? { lte: params.maxPrice } : {}),
      };
    }

    const orderBy: PrismaOrderBy[] =
      params.sort === "price_asc"
        ? [{ price: { sort: "asc", nulls: "last" } }, { createdAt: "desc" }]
        : params.sort === "price_desc"
          ? [{ price: { sort: "desc", nulls: "last" } }, { createdAt: "desc" }]
          : [{ createdAt: "desc" }];

    const [total, rows] = await Promise.all([
      prisma.property.count({ where }),
      prisma.property.findMany({
        where,
        include: { images: { orderBy: { displayOrder: "asc" } } },
        orderBy,
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
    ]);

    const totalPages = Math.max(1, Math.ceil(total / pageSize));

    return {
      items: rows.map(mapPrismaProperty),
      total,
      page: Math.min(page, totalPages),
      pageSize,
      totalPages,
    };
  },

  async getRelatedProperties(
    property: Property,
    limit = 3
  ): Promise<Property[]> {
    const prisma = getPrismaClient();
    const rows = await prisma.property.findMany({
      where: {
        published: true,
        id: { not: property.id },
      },
      include: { images: { orderBy: { displayOrder: "asc" } } },
      orderBy: [{ createdAt: "desc" }],
      take: 12,
    });

    const mapped = rows.map(mapPrismaProperty);
    return mapped
      .sort((a, b) => {
        const scoreA =
          (a.category === property.category ? 2 : 0) +
          (a.location === property.location ? 1 : 0);
        const scoreB =
          (b.category === property.category ? 2 : 0) +
          (b.location === property.location ? 1 : 0);
        return scoreB - scoreA;
      })
      .slice(0, limit);
  },

  async getPropertyLocations(): Promise<string[]> {
    const prisma = getPrismaClient();
    const rows = await prisma.property.findMany({
      where: { published: true },
      select: { location: true },
      distinct: ["location"],
      orderBy: { location: "asc" },
    });
    return rows.map((r) => r.location);
  },

  async getPropertyTypes(): Promise<string[]> {
    const prisma = getPrismaClient();
    const rows = await prisma.property.findMany({
      where: { published: true },
      select: { propertyType: true },
      distinct: ["propertyType"],
      orderBy: { propertyType: "asc" },
    });
    return rows.map((r) => r.propertyType);
  },
};
