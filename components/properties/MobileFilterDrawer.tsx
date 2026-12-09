"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import {
  PropertyFilters,
  type FilterValues,
} from "@/components/properties/PropertyFilters";
import type { ValidatedPropertySearch } from "@/lib/properties/property.schema";
import type { PropertyCategory } from "@/lib/properties/property.types";

interface MobileFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  current: ValidatedPropertySearch;
  locations: string[];
  propertyTypes: string[];
  lockedCategory?: PropertyCategory;
  onApply: (filters: FilterValues) => void;
  onReset: () => void;
}

export function MobileFilterDrawer({
  open,
  onClose,
  current,
  locations,
  propertyTypes,
  lockedCategory,
  onApply,
  onReset,
}: MobileFilterDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Filter properties"
    >
      <div
        className="fixed inset-0 bg-navy-950/50 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-lightgrey-border px-5 py-4">
          <span className="font-heading text-base font-bold text-navy">
            Filters
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="rounded-md p-1.5 text-charcoal-subtle hover:bg-lightgrey hover:text-navy"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          <PropertyFilters
            current={current}
            locations={locations}
            propertyTypes={propertyTypes}
            lockedCategory={lockedCategory}
            onApply={(vals) => {
              onApply(vals);
              onClose();
            }}
            onReset={() => {
              onReset();
              onClose();
            }}
          />
        </div>
      </div>
    </div>
  );
}
