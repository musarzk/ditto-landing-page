"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { SlidersHorizontal, X, AlertTriangle } from "lucide-react";
import { PropertySearch } from "@/components/properties/PropertySearch";
import {
  PropertyFilters,
  type FilterValues,
} from "@/components/properties/PropertyFilters";
import { MobileFilterDrawer } from "@/components/properties/MobileFilterDrawer";
import { PropertySort } from "@/components/properties/PropertySort";
import { PropertyGrid } from "@/components/properties/PropertyGrid";
import { PropertyPagination } from "@/components/properties/PropertyPagination";
import { EmptyState } from "@/components/ui/EmptyState";
import { PropertyGridSkeleton } from "@/components/ui/LoadingSkeleton";
import { Button } from "@/components/ui/Button";
import { buildSearchQueryString } from "@/lib/properties/property.filters";
import {
  parsePriceInput,
  type ValidatedPropertySearch,
} from "@/lib/properties/property.schema";
import {
  AVAILABILITY_LABELS,
  CATEGORY_LABELS,
  type PaginatedPropertiesResult,
  type PropertyCategory,
  type PropertySortOption,
} from "@/lib/properties/property.types";

interface PropertyExplorerProps {
  basePath: string;
  heading: string;
  subheading: string;
  result: PaginatedPropertiesResult;
  currentParams: ValidatedPropertySearch;
  validationErrors: Record<string, string>;
  locations: string[];
  propertyTypes: string[];
  lockedCategory?: PropertyCategory;
}

export function PropertyExplorer({
  basePath,
  heading,
  subheading,
  result,
  currentParams,
  validationErrors,
  locations,
  propertyTypes,
  lockedCategory,
}: PropertyExplorerProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [drawerOpen, setDrawerOpen] = useState(false);

  function navigateWithParams(next: Partial<ValidatedPropertySearch>) {
    const merged: Partial<ValidatedPropertySearch> = {
      ...currentParams,
      ...next,
    };

    // When a dedicated route locks a category (e.g. /land), keep the URL clean
    if (lockedCategory && merged.category === lockedCategory) {
      delete merged.category;
    }

    const qs = buildSearchQueryString(merged);
    startTransition(() => {
      router.push(qs ? `${basePath}?${qs}` : basePath);
    });
  }

  function handleSearchSubmit(nextQ: string) {
    navigateWithParams({ q: nextQ, page: 1 });
  }

  function handleFiltersApply(filters: FilterValues) {
    const minPrice = parsePriceInput(filters.minPrice);
    const maxPrice = parsePriceInput(filters.maxPrice);

    navigateWithParams({
      category: lockedCategory ?? filters.category,
      location: filters.location,
      propertyType: filters.propertyType,
      availability: filters.availability,
      minPrice,
      maxPrice,
      page: 1,
    });
  }

  function handleResetAll() {
    const qs =
      currentParams.sort && currentParams.sort !== "newest"
        ? buildSearchQueryString({ sort: currentParams.sort })
        : "";
    startTransition(() => {
      router.push(qs ? `${basePath}?${qs}` : basePath);
    });
  }

  function handleSortChange(nextSort: PropertySortOption) {
    navigateWithParams({ sort: nextSort, page: 1 });
  }

  function handlePageChange(nextPage: number) {
    navigateWithParams({ page: nextPage });
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // Active filter chips (excluding lockedCategory)
  const activeChips: Array<{ label: string; onRemove: () => void }> = [];
  if (currentParams.q) {
    activeChips.push({
      label: `Keyword: "${currentParams.q}"`,
      onRemove: () => navigateWithParams({ q: "", page: 1 }),
    });
  }
  if (!lockedCategory && currentParams.category) {
    activeChips.push({
      label: CATEGORY_LABELS[currentParams.category],
      onRemove: () => navigateWithParams({ category: "", page: 1 }),
    });
  }
  if (currentParams.location) {
    activeChips.push({
      label: `Location: ${currentParams.location}`,
      onRemove: () => navigateWithParams({ location: "", page: 1 }),
    });
  }
  if (currentParams.propertyType) {
    activeChips.push({
      label: `Type: ${currentParams.propertyType}`,
      onRemove: () => navigateWithParams({ propertyType: "", page: 1 }),
    });
  }
  if (currentParams.availability) {
    activeChips.push({
      label: `Status: ${AVAILABILITY_LABELS[currentParams.availability]}`,
      onRemove: () => navigateWithParams({ availability: "", page: 1 }),
    });
  }
  if (currentParams.minPrice !== undefined) {
    activeChips.push({
      label: `Min: ₦${currentParams.minPrice.toLocaleString("en-NG")}`,
      onRemove: () => navigateWithParams({ minPrice: undefined, page: 1 }),
    });
  }
  if (currentParams.maxPrice !== undefined) {
    activeChips.push({
      label: `Max: ₦${currentParams.maxPrice.toLocaleString("en-NG")}`,
      onRemove: () => navigateWithParams({ maxPrice: undefined, page: 1 }),
    });
  }

  const errorMessages = Object.values(validationErrors);

  return (
    <div className="bg-white">
      {/* Header Band */}
      <section className="border-b border-lightgrey-border bg-lightgrey py-10 md:py-14">
        <div className="container">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-coolblue">
            Ditto Group Portfolio
          </span>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {heading}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-charcoal-muted sm:text-base">
            {subheading}
          </p>

        </div>
      </section>

      <div className="sticky top-20 z-30 border-b border-lightgrey-border bg-lightgrey/95 px-4 shadow-sm backdrop-blur-md">
        <div className="container py-3">
          <div className="mx-auto flex max-w-3xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-center">
            <PropertySearch
              value={currentParams.q}
              onSubmit={handleSearchSubmit}
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => setDrawerOpen(true)}
              className="w-full shrink-0 lg:hidden sm:w-auto"
            >
              <SlidersHorizontal className="h-4 w-4 text-coolblue" aria-hidden="true" />
              Filters
              {activeChips.length > 0 && (
                <span className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-navy text-[10px] font-bold text-white">
                  {activeChips.length}
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="container py-10 md:py-14">
        {errorMessages.length > 0 && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
            <div>
              <p className="font-semibold">Some filter parameters were adjusted:</p>
              <ul className="mt-1 list-disc pl-4 text-xs">
                {errorMessages.map((msg, i) => (
                  <li key={i}>{msg}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-40 max-h-[calc(100vh-11rem)] overflow-y-auto overscroll-contain rounded-xl border border-lightgrey-border bg-white p-5 shadow-card">
              <PropertyFilters
                current={currentParams}
                locations={locations}
                propertyTypes={propertyTypes}
                lockedCategory={lockedCategory}
                onApply={handleFiltersApply}
                onReset={handleResetAll}
              />
            </div>
          </aside>

          {/* Results Column */}
          <div className="lg:col-span-9">
            <div className="mb-5 flex flex-col justify-between gap-3 border-b border-lightgrey-border pb-4 sm:flex-row sm:items-center">
              <p className="text-sm text-charcoal-muted" aria-live="polite">
                Showing{" "}
                <span className="font-bold text-navy">{result.total}</span>{" "}
                {result.total === 1 ? "property" : "properties"}
              </p>

              <PropertySort
                value={currentParams.sort}
                onChange={handleSortChange}
              />
            </div>

            {activeChips.length > 0 && (
              <div className="mb-6 flex flex-wrap items-center gap-2">
                {activeChips.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={chip.onRemove}
                    className="inline-flex items-center gap-1.5 rounded-full border border-lightgrey-border bg-lightgrey px-3 py-1 text-xs font-medium text-navy transition-colors hover:border-coolblue hover:bg-coolblue-soft"
                  >
                    <span>{chip.label}</span>
                    <X className="h-3 w-3 text-charcoal-subtle" aria-hidden="true" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="text-xs font-semibold text-coolblue underline-offset-4 hover:underline"
                >
                  Clear all
                </button>
              </div>
            )}

            {isPending ? (
              <PropertyGridSkeleton count={6} />
            ) : result.items.length > 0 ? (
              <>
                <PropertyGrid properties={result.items} />
                <PropertyPagination
                  page={result.page}
                  totalPages={result.totalPages}
                  onPageChange={handlePageChange}
                />
              </>
            ) : (
              <EmptyState onAction={handleResetAll} />
            )}
          </div>
        </div>
      </section>

      <MobileFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        current={currentParams}
        locations={locations}
        propertyTypes={propertyTypes}
        lockedCategory={lockedCategory}
        onApply={handleFiltersApply}
        onReset={handleResetAll}
      />
    </div>
  );
}
