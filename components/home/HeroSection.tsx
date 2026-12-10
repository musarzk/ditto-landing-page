import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HomeSearch } from "@/components/home/HomeSearch";
import { HeroImageCarousel } from "@/components/home/HeroImageCarousel";
import { buildWhatsAppEnquiryUrl } from "@/lib/utils";

export function HeroSection({ locations }: { locations: string[] }) {
  const whatsappUrl = buildWhatsAppEnquiryUrl();

  return (
    <section className="relative bg-white pb-6 md:pb-8">
      <div className="relative overflow-hidden bg-navy-900 text-white">
        <HeroImageCarousel />
        <div
          className="pointer-events-none absolute inset-0 bg-navy-950/65 md:bg-gradient-to-r md:from-navy-950/75 md:via-navy-900/45 md:to-navy-950/10"
          aria-hidden="true"
        />

        <div className="container relative z-10 px-5 pb-20 pt-9 sm:px-6 sm:pb-24 sm:pt-12 lg:pb-24 lg:pt-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-coolblue-light backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Ditto Group · Abuja, Nigeria
            </div>

            <h1 className="mt-5 max-w-[18ch] font-heading text-3xl font-bold leading-[1.12] tracking-tight text-white sm:max-w-none sm:text-4xl lg:text-[3rem]">
              Find the Right Property.{" "}
              <span className="text-coolblue-light">Secure Your Future.</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-100 sm:text-lg">
              Discover premium land plots, residential developments and property
              ownership opportunities with Ditto Group. Find a property that
              matches your aspirations and take the next step towards ownership.
            </p>

            <div className="mt-7 flex max-w-sm flex-col items-stretch gap-3 sm:max-w-none sm:flex-row sm:items-center sm:gap-3.5">
              <Link
                href="/properties"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-white px-5 text-sm font-semibold text-navy shadow-sm transition-all hover:-translate-y-0.5 hover:bg-lightgrey sm:w-auto"
              >
                Explore Properties
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md border border-white/35 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 sm:w-auto"
              >
                Contact Our Team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container relative z-20 -mt-12 sm:-mt-14">
        <div className="mx-auto max-w-5xl">
          <HomeSearch locations={locations} />
        </div>
      </div>
    </section>
  );
}
