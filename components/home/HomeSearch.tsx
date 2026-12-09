"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, Building2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { buildSearchQueryString } from "@/lib/properties/property.filters";
import {
  CATEGORY_LABELS,
  type PropertyCategory,
} from "@/lib/properties/property.types";

const categories: PropertyCategory[] = [
  "LAND_AND_PLOTS",
  "HOUSES",
  "SEMI_FINISHED",
  "APARTMENTS",
  "TERRACES",
  "DEVELOPMENTS",
];

export function HomeSearch({ locations }: { locations: string[] }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<PropertyCategory | "">("");
  const [location, setLocation] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const qs = buildSearchQueryString({
      q: q.trim(),
      category,
      location,
    });
    router.push(qs ? `/properties?${qs}` : "/properties");
  }

  return (
    <div className="rounded-xl border border-lightgrey-border bg-white p-5 shadow-panel md:p-7">
      <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-coolblue">
            Property Search
          </span>
          <h2 className="mt-1 font-heading text-xl font-bold text-navy sm:text-2xl">
            Find your next property opportunity
          </h2>
        </div>
        <p className="text-xs text-charcoal-subtle">
          Search across verified Ditto Group developments
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-3 md:grid-cols-12"
        role="search"
        aria-label="Search properties"
      >
        <div className="md:col-span-5">
          <label
            htmlFor="home-search-q"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-charcoal-subtle"
          >
            Keyword
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-subtle"
              aria-hidden="true"
            />
            <Input
              id="home-search-q"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search properties, projects or locations..."
              className="pl-10"
            />
          </div>
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="home-search-category"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-charcoal-subtle"
          >
            Category
          </label>
          <div className="relative">
            <Building2
              className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-charcoal-subtle"
              aria-hidden="true"
            />
            <Select
              id="home-search-category"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as PropertyCategory | "")
              }
              className="pl-10"
            >
              <option value="">All Properties</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORY_LABELS[cat]}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="home-search-location"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-charcoal-subtle"
          >
            Location
          </label>
          <div className="relative">
            <MapPin
              className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-charcoal-subtle"
              aria-hidden="true"
            />
            <Select
              id="home-search-location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="pl-10"
            >
              <option value="">All Locations</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="flex items-end md:col-span-2">
          <Button type="submit" variant="accent" className="w-full">
            Search Properties
          </Button>
        </div>
      </form>
    </div>
  );
}
