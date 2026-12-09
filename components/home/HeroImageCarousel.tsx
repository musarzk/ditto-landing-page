"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const heroSlides = [
  {
    src: "/images/hero-Images/hero-intro.png",
    alt: "Illustrative contemporary architecture placeholder",
  },
  {
    src: "/images/hero-Images/hero-interior5.png",
    alt: "Illustrative land development placeholder",
  },
  {
    src: "/images/hero-Images/hero-interior4.png",
    alt: "Illustrative land development placeholder",
  },
  {
    src: "/images/hero-Images/hero-interior3.png",
    alt: "Illustrative land development placeholder",
  },
  {
    src: "/images/hero-Images/hero-semid.png",
    alt: "Illustrative residential development placeholder",
  },
  {
    src: "/images/hero-Images/hero-landscape.png",
    alt: "Illustrative land development placeholder",
  },
] as const;

const slideInterval = 6500;

export function HeroImageCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);

    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timeoutId = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % heroSlides.length);
    }, slideInterval);

    return () => window.clearTimeout(timeoutId);
  }, [activeIndex, prefersReducedMotion]);

  return (
    <div
      className="absolute inset-0"
      role="region"
      aria-label="Featured property images"
      aria-roledescription="carousel"
      aria-live="off"
    >
      <div className="absolute inset-0">
        {heroSlides.map((slide, index) => {
          const isActive = index === activeIndex;

          return (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
              role="group"
              aria-roledescription="slide"
              aria-label={`Slide ${index + 1} of ${heroSlides.length}`}
              aria-hidden={!isActive}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
