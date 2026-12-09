"use client";

import { ArrowUpDown } from "lucide-react";
import { Select } from "@/components/ui/Select";
import type { PropertySortOption } from "@/lib/properties/property.types";

interface PropertySortProps {
  value: PropertySortOption;
  onChange: (nextSort: PropertySortOption) => void;
}

export function PropertySort({ value, onChange }: PropertySortProps) {
  return (
    <div className="flex items-center gap-2">
      <label
        htmlFor="property-sort"
        className="hidden items-center gap-1.5 text-xs font-semibold text-charcoal-subtle sm:inline-flex"
      >
        <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
        Sort
      </label>
      <Select
        id="property-sort"
        aria-label="Sort properties"
        value={value}
        onChange={(e) => onChange(e.target.value as PropertySortOption)}
        className="h-10 min-w-[180px] text-xs font-medium"
      >
        <option value="newest">Newest first</option>
        <option value="price_asc">Price: Low to High</option>
        <option value="price_desc">Price: High to Low</option>
      </Select>
    </div>
  );
}
