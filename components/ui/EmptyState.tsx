import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  actionHref?: string;
}

export function EmptyState({
  title = "No matching properties found",
  description = "Try adjusting your search keywords, location, or price filters to discover more Ditto Group opportunities.",
  actionLabel = "Clear all filters",
  onAction,
  actionHref,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-lightgrey-border bg-lightgrey/60 px-6 py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white text-coolblue shadow-sm">
        <SearchX className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="font-heading text-xl font-bold text-navy">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-charcoal-muted">
        {description}
      </p>
      {onAction ? (
        <Button onClick={onAction} variant="primary" className="mt-6">
          {actionLabel}
        </Button>
      ) : actionHref ? (
        <a
          href={actionHref}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-md bg-navy px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
        >
          {actionLabel}
        </a>
      ) : null}
    </div>
  );
}
