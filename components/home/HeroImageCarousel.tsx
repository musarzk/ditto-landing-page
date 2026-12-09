"use client";

import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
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
  const [isPlaying, setIsPlaying] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);

    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;

    const timeoutId = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % heroSlides.length);
    }, slideInterval);

    return () => window.clearTimeout(timeoutId);
  }, [activeIndex, isPlaying, prefersReducedMotion]);

  function togglePlayback() {
    setIsPlaying((playing) => !playing);
  }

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
{/* CAROUSEL CONTROLS */}
      {/* <div
        className="absolute bottom-14 right-4 z-30 flex items-center gap-1 rounded-full border border-white/20 bg-navy-950/55 p-1.5 shadow-lg backdrop-blur-md sm:right-6"
        role="group"
        aria-label="Carousel controls"
      >
        <button
          type="button"
          onClick={() =>
            setActiveIndex(
              (index) => (index - 1 + heroSlides.length) % heroSlides.length
            )
          }
          aria-label="Previous hero image"
          className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        {heroSlides.map((slide, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={slide.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show hero image ${index + 1}`}
              aria-current={isActive ? "true" : undefined}
              className="flex h-9 items-center justify-center px-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${
                  isActive ? "w-5 bg-white" : "w-2 bg-white/55"
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}

        <button
          type="button"
          onClick={() =>
            setActiveIndex((index) => (index + 1) % heroSlides.length)
          }
          aria-label="Next hero image"
          className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>

        {!prefersReducedMotion && (
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={
              isPlaying
                ? "Pause automatic slide rotation"
                : "Resume automatic slide rotation"
            }
            aria-pressed={isPlaying}
            className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div> */}
    </div>
  );
}
