import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-coolblue">
        404
      </span>
      <h1 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-charcoal-muted">
        The page you are looking for does not exist or may have been moved.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-11 items-center gap-2 rounded-md bg-navy px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/properties"
          className="inline-flex h-11 items-center rounded-md border border-lightgrey-border bg-white px-5 text-sm font-semibold text-navy transition-colors hover:bg-lightgrey"
        >
          Explore Properties
        </Link>
      </div>
    </section>
  );
}
