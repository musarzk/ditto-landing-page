import { Prisma, PrismaClient } from "@prisma/client";
import { initialProperties } from "../data/properties";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Ditto Group Phase 1 MVP property inventory...");

  for (const property of initialProperties) {
    await prisma.property.upsert({
      where: { slug: property.slug },
      update: {
        name: property.name,
        projectName: property.projectName,
        shortDescription: property.shortDescription,
        description: property.description,
        category: property.category,
        propertyType: property.propertyType,
        location: property.location,
        price: property.price,
        discount: property.discount,
        priceOptions: property.priceOptions.map(
          (option): Prisma.InputJsonObject => ({
            label: option.label,
            price: option.price,
            discount: option.discount,
          })
        ),
        currency: property.currency,
        landSize: property.landSize,
        floorArea: property.floorArea,
        availabilityStatus: property.availabilityStatus,
        developmentStatus: property.developmentStatus,
        features: property.features,
        paymentInfo: property.paymentInfo,
        paymentPlansAvailable: property.paymentPlansAvailable,
        paymentPlans: property.paymentPlans.map(
          (plan): Prisma.InputJsonObject => ({
            title: plan.title,
            savingsPercent: plan.savingsPercent,
            depositPercent: plan.depositPercent,
            durationMonths: plan.durationMonths,
            paymentMethod: plan.paymentMethod,
            conditions: plan.conditions,
          })
        ),
        featured: property.featured,
        published: property.published,
        seoTitle: property.seoTitle,
        seoDescription: property.seoDescription,
        images: {
          upsert: property.images.map((img) => ({
            where: { id: img.id },
            update: {
              imageUrl: img.imageUrl,
              altText: img.altText,
              displayOrder: img.displayOrder,
              isPlaceholder: img.isPlaceholder ?? false,
            },
            create: {
              id: img.id,
              imageUrl: img.imageUrl,
              altText: img.altText,
              displayOrder: img.displayOrder,
              isPlaceholder: img.isPlaceholder ?? false,
            },
          })),
        },
      },
      create: {
        id: property.id,
        name: property.name,
        slug: property.slug,
        projectName: property.projectName,
        shortDescription: property.shortDescription,
        description: property.description,
        category: property.category,
        propertyType: property.propertyType,
        location: property.location,
        price: property.price,
        discount: property.discount,
        priceOptions: property.priceOptions.map(
          (option): Prisma.InputJsonObject => ({
            label: option.label,
            price: option.price,
            discount: option.discount,
          })
        ),
        currency: property.currency,
        landSize: property.landSize,
        floorArea: property.floorArea,
        availabilityStatus: property.availabilityStatus,
        developmentStatus: property.developmentStatus,
        features: property.features,
        paymentInfo: property.paymentInfo,
        paymentPlansAvailable: property.paymentPlansAvailable,
        paymentPlans: property.paymentPlans.map(
          (plan): Prisma.InputJsonObject => ({
            title: plan.title,
            savingsPercent: plan.savingsPercent,
            depositPercent: plan.depositPercent,
            durationMonths: plan.durationMonths,
            paymentMethod: plan.paymentMethod,
            conditions: plan.conditions,
          })
        ),
        featured: property.featured,
        published: property.published,
        seoTitle: property.seoTitle,
        seoDescription: property.seoDescription,
        images: {
          create: property.images.map((img) => ({
            id: img.id,
            imageUrl: img.imageUrl,
            altText: img.altText,
            displayOrder: img.displayOrder,
            isPlaceholder: img.isPlaceholder ?? false,
          })),
        },
      },
    });
  }

  console.log(`Seeded ${initialProperties.length} property records.`);
}

main()
  .catch((error) => {
    console.error("Failed to seed database:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
