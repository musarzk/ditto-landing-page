"use client";

import { useEffect, useState } from "react";
import { RotateCcw, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import {
  AVAILABILITY_LABELS,
  CATEGORY_LABELS,
  type AvailabilityStatus,
  type PropertyCategory,
} from "@/lib/properties/property.types";
import {
  parsePriceInput,
  type ValidatedPropertySearch,
} from "@/lib/properties/property.schema";

const categoryOptions: PropertyCategory[] = [
  "LAND_AND_PLOTS",
  "HOUSES",
  "SEMI_FINISHED",
  "APARTMENTS",
  "TERRACES",
  "DEVELOPMENTS",
];

const availabilityOptions: AvailabilityStatus[] = [
  "AVAILABLE",
  "COMING_SOON",
  "SOLD_OUT",
];

export interface FilterValues {
  category: PropertyCategory | "";
  location: string;
  propertyType: string;
  availability: AvailabilityStatus | "";
  minPrice: string;
  maxPrice: string;
}

interface PropertyFiltersProps {
  current: ValidatedPropertySearch;
  locations: string[];
  propertyTypes: string[];
  lockedCategory?: PropertyCategory;
  onApply: (filters: FilterValues) => void;
  onReset: () => void;
}

export function PropertyFilters({
  current,
  locations,
  propertyTypes,
  lockedCategory,
  onApply,
  onReset,
}: PropertyFiltersProps) {
  const [category, setCategory] = useState<PropertyCategory | "">(
    lockedCategory ?? current.category
  );
  const [location, setLocation] = useState(current.location);
  const [propertyType, setPropertyType] = useState(current.propertyType);
  const [availability, setAvailability] = useState<AvailabilityStatus | "">(
    current.availability
  );
  const [minPrice, setMinPrice] = useState(
    current.minPrice !== undefined ? String(current.minPrice) : ""
  );
  const [maxPrice, setMaxPrice] = useState(
    current.maxPrice !== undefined ? String(current.maxPrice) : ""
  );
  const [priceError, setPriceError] = useState<string | null>(null);

  useEffect(() => {
    setCategory(lockedCategory ?? current.category);
    setLocation(current.location);
    setPropertyType(current.propertyType);
    setAvailability(current.availability);
    setMinPrice(current.minPrice !== undefined ? String(current.minPrice) : "");
    setMaxPrice(current.maxPrice !== undefined ? String(current.maxPrice) : "");
    setPriceError(null);
  }, [current, lockedCategory]);

  function validatePrices(minStr: string, maxStr: string): string | null {
    const min = parsePriceInput(minStr);
    const max = parsePriceInput(maxStr);

    if (min !== undefined && (!Number.isFinite(min) || min < 0)) {
      return "Minimum price must be 0 or greater.";
    }
    if (max !== undefined && (!Number.isFinite(max) || max < 0)) {
      return "Maximum price must be 0 or greater.";
    }
    if (min !== undefined && max !== undefined && min > max) {
      return "Maximum price must be greater than or equal to minimum price.";
    }
    return null;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const error = validatePrices(minPrice, maxPrice);
    if (error) {
      setPriceError(error);
      return;
    }
    setPriceError(null);
    onApply({
      category: lockedCategory ?? category,
      location,
      propertyType,
      availability,
      minPrice,
      maxPrice,
    });
  }

  function handleResetClick() {
    setPriceError(null);
    onReset();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex items-center justify-between border-b border-lightgrey-border pb-3">
        <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
          Filter Properties
        </h2>
        <button
          type="button"
          onClick={handleResetClick}
          className="inline-flex items-center gap-1 text-xs font-semibold text-coolblue hover:text-navy"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Clear all
        </button>
      </div>

      {/* Category */}
      <div>
        <label
          htmlFor="filter-category"
          className="mb-1.5 block text-xs font-semibold text-charcoal"
        >
          Category
        </label>
        <Select
          id="filter-category"
          value={category}
          disabled={Boolean(lockedCategory)}
          onChange={(e) => setCategory(e.target.value as PropertyCategory | "")}
        >
          <option value="">All categories</option>
          {categoryOptions.map((cat) => (
            <option key={cat} value={cat}>
              {CATEGORY_LABELS[cat]}
            </option>
          ))}
        </Select>
      </div>

      {/* Location */}
      <div>
        <label
          htmlFor="filter-location"
          className="mb-1.5 block text-xs font-semibold text-charcoal"
        >
          Location
        </label>
        <Select
          id="filter-location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
          <option value="">All locations</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </Select>
      </div>

      {/* Property Type */}
      <div>
        <label
          htmlFor="filter-property-type"
          className="mb-1.5 block text-xs font-semibold text-charcoal"
        >
          Property Type
        </label>
        <Select
          id="filter-property-type"
          value={propertyType}
          onChange={(e) => setPropertyType(e.target.value)}
        >
          <option value="">All property types</option>
          {propertyTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </Select>
      </div>

      {/* Availability Status */}
      <div>
        <label
          htmlFor="filter-availability"
          className="mb-1.5 block text-xs font-semibold text-charcoal"
        >
          Availability Status
        </label>
        <Select
          id="filter-availability"
          value={availability}
          onChange={(e) =>
            setAvailability(e.target.value as AvailabilityStatus | "")
          }
        >
          <option value="">All statuses</option>
          {availabilityOptions.map((status) => (
            <option key={status} value={status}>
              {AVAILABILITY_LABELS[status]}
            </option>
          ))}
        </Select>
      </div>

      {/* Price Range */}
      <div>
        <span className="mb-1.5 block text-xs font-semibold text-charcoal">
          Price Range (NGN)
        </span>
        <p id="price-format-hint" className="mb-1.5 text-[10px] text-charcoal-subtle">
          Commas are supported, e.g. 1,000,000.
        </p>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label htmlFor="filter-min-price" className="sr-only">
              Minimum price
            </label>
            <Input
              id="filter-min-price"
              type="text"
              inputMode="decimal"
              aria-describedby="price-format-hint"
              placeholder="Min"
              value={minPrice}
              onChange={(e) => {
                setMinPrice(e.target.value);
                setPriceError(null);
              }}
            />
          </div>
          <div>
            <label htmlFor="filter-max-price" className="sr-only">
              Maximum price
            </label>
            <Input
              id="filter-max-price"
              type="text"
              inputMode="decimal"
              aria-describedby="price-format-hint"
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(e.target.value);
                setPriceError(null);
              }}
            />
          </div>
        </div>
        {priceError && (
          <p
            role="alert"
            className="mt-2 flex items-start gap-1.5 text-xs font-medium text-red-700"
          >
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{priceError}</span>
          </p>
        )}
      </div>

      <Button type="submit" variant="primary" className="w-full">
        Apply Filters
      </Button>
    </form>
  );
}
