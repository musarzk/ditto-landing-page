import Link from "next/link";
import {
  ArrowUpRight,
  Building,
  Building2,
  Home,
  Landmark,
  Layers,
} from "lucide-react";

const categoryCards = [
  {
    title: "Land & Plots",
    subtitle: "Serviced plots & land ownership opportunities",
    href: "/land",
    icon: Landmark,
    accent: "01",
  },
  {
    title: "Houses",
    subtitle: "Residential homes designed for modern family living",
    href: "/properties?category=HOUSES",
    icon: Home,
    accent: "02",
  },
  {
    title: "Apartments",
    subtitle: "Contemporary apartment residences in growing districts",
    href: "/properties?category=APARTMENTS",
    icon: Building,
    accent: "03",
  },
  {
    title: "Terraces",
    subtitle: "Thoughtfully planned terrace homes & communities",
    href: "/properties?category=TERRACES",
    icon: Layers,
    accent: "04",
  },
  {
    title: "Property Developments",
    subtitle: "Full portfolio of Ditto Group estate developments",
    href: "/developments",
    icon: Building2,
    accent: "05",
  },
];

export function PropertyCategories() {
  return (
    <section className="border-y border-lightgrey-border bg-lightgrey py-16 md:py-24">
      <div className="container">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-coolblue">
              Explore by Category
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              What are you looking for?
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-charcoal-muted">
            Select a property category to filter published opportunities across
            Ditto Group&apos;s portfolio.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categoryCards.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="group flex flex-col justify-between rounded-xl border border-lightgrey-border bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-coolblue/40 hover:shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-gold">
                      {item.accent}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-coolblue-soft text-navy transition-colors group-hover:bg-navy group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-navy group-hover:text-coolblue">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal-muted">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-coolblue">
                  Browse listings
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
