import Link from "next/link";
import { ArrowLeft, Building2 } from "lucide-react";

export default function PropertyNotFound() {
  return (
    <section className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-lightgrey text-coolblue">
        <Building2 className="h-6 w-6" aria-hidden="true" />
      </div>
      <h1 className="mt-5 font-heading text-3xl font-bold text-navy">
        Property Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-charcoal-muted">
        The property listing you requested could not be found or is no longer
        published. Browse our available portfolio below.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/properties"
          className="inline-flex h-11 items-center gap-2 rounded-md bg-navy px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Browse All Properties
        </Link>
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-md border border-lightgrey-border bg-white px-5 text-sm font-semibold text-navy transition-colors hover:bg-lightgrey"
        >
          Return Home
        </Link>
      </div>
    </section>
  );
}
