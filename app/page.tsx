import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedProperties } from "@/components/home/FeaturedProperties";
import { PropertyCategories } from "@/components/home/PropertyCategories";
import { AboutSection } from "@/components/home/AboutSection";
import {
  getPublishedProperties,
  getPropertyLocations,
} from "@/lib/properties/property.repository";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [featuredProperties, locations] = await Promise.all([
    getPublishedProperties(),
    getPropertyLocations(),
  ]);

  return (
    <>
      <HeroSection locations={locations} />
      <FeaturedProperties properties={featuredProperties} />
      <PropertyCategories />
      <AboutSection />
    </>
  );
}
