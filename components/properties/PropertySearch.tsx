"use client";

import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface PropertySearchProps {
  value: string;
  onSubmit: (nextQuery: string) => void;
}

export function PropertySearch({ value, onSubmit }: PropertySearchProps) {
  const [draft, setDraft] = useState(value);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSubmit(draft.trim());
  }

  function handleClear() {
    setDraft("");
    onSubmit("");
  }

  return (
    <form
      onSubmit={handleFormSubmit}
      className="flex w-full min-w-0 flex-1 items-center gap-2 sm:max-w-2xl"
      role="search"
      aria-label="Filter properties by keyword"
    >
      <div className="relative min-w-0 flex-1">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-subtle"
          aria-hidden="true"
        />
        <Input
          type="search"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Search property name, project, or location..."
          aria-label="Search properties"
          className="pl-10 pr-9 focus:border-lightgrey-border focus:outline-none focus:ring-0"
        />
        {draft && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search keyword"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-charcoal-subtle hover:bg-lightgrey hover:text-navy"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
      <Button type="submit" variant="primary" size="md">
        Search
      </Button>
    </form>
  );
}
