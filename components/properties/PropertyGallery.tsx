"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PropertyImage } from "@/lib/properties/property.types";

interface PropertyGalleryProps {
  propertyName: string;
  images: PropertyImage[];
}

export function PropertyGallery({
  propertyName,
  images,
}: PropertyGalleryProps) {
  const sortedImages = [...images].sort(
    (a, b) => a.displayOrder - b.displayOrder
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const current = sortedImages[activeIndex] ?? sortedImages[0];

  if (!current) return null;

  const hasMultiple = sortedImages.length > 1;

  function goPrev() {
    setActiveIndex((prev) =>
      prev === 0 ? sortedImages.length - 1 : prev - 1
    );
  }

  function goNext() {
    setActiveIndex((prev) =>
      prev === sortedImages.length - 1 ? 0 : prev + 1
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-lightgrey-border bg-navy-900 shadow-card">
        <Image
          src={current.imageUrl}
          alt={current.altText}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover"
        />

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label={`Previous image of ${propertyName}`}
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-md transition-colors hover:bg-white"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={`Next image of ${propertyName}`}
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-md transition-colors hover:bg-white"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="absolute bottom-3 right-3 rounded-full bg-navy-950/80 px-2.5 py-1 text-[11px] font-semibold text-white">
              {activeIndex + 1} / {sortedImages.length}
            </div>
          </>
        )}
      </div>

      {hasMultiple && (
        <div
          className="grid grid-cols-4 gap-2.5 sm:grid-cols-6"
          role="tablist"
          aria-label="Property gallery thumbnails"
        >
          {sortedImages.map((img, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={img.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`View image ${idx + 1}: ${img.altText}`}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "relative aspect-[16/10] overflow-hidden rounded-lg border-2 bg-navy-900 transition-all",
                  isSelected
                    ? "border-coolblue ring-2 ring-coolblue/20"
                    : "border-transparent opacity-75 hover:opacity-100"
                )}
              >
                <Image
                  src={img.imageUrl}
                  alt={img.altText}
                  fill
                  sizes="150px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
