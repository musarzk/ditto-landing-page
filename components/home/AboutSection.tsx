import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone, ShieldCheck, Compass, Building2 } from "lucide-react";
import { ContactTeamDialogTrigger } from "@/components/contact/ContactTeamDialogTrigger";
import { buildTelUrl } from "@/lib/utils";
import { siteConfig } from "@/lib/config/site";

const pillars = [
  {
    number: "01",
    icon: Compass,
    title: "Structured Property Discovery",
    description:
      "Search and compare land plots, residences, and ongoing developments across Abuja in one organized portfolio.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Verified Information First",
    description:
      "We present confirmed development details clearly and direct you to our team for official pricing and documentation.",
  },
  {
    number: "03",
    icon: Building2,
    title: "Direct Advisory Support",
    description:
      "Connect directly with Ditto Group via WhatsApp or telephone to discuss specific developments and next steps.",
  },
];

export function AboutSection() {
  const telUrl = buildTelUrl();

  return (
    <>
      <section className="py-16 md:py-24" id="about">
        <div className="container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-coolblue">
                About Ditto Group
              </span>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Clarity at every step of your property journey.
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-base leading-relaxed text-charcoal-muted">
                Ditto Group is a real estate and property development company
                focused on connecting individuals, families, and diaspora
                buyers with land ownership opportunities and residential
                developments. From serviced plots to terraces and apartments,
                our focus is straightforward property discovery backed by
                direct communication with our team.
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.number}
                  className="border-t-2 border-lightgrey-border pt-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-xs font-bold tracking-widest text-coolblue">
                      {pillar.number}
                    </span>
                    <Icon
                      className="h-5 w-5 text-navy/70"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-navy py-16 text-white md:py-20">
        <div className="container">
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-white/10 bg-navy-700/50 p-8 md:flex-row md:items-center md:p-12">
            <div className="max-w-xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-200">
                Take the Next Step
              </span>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Your Next Property Opportunity Starts Here.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Browse published Ditto Group properties or speak directly with
                our team for current availability and approved terms.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/properties"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-white px-6 text-sm font-semibold text-navy transition-all hover:bg-lightgrey"
              >
                Explore Properties
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-white/25 px-5 text-sm font-semibold text-white transition-all hover:bg-white/10"
              >
                Send an Enquiry
              </Link>
              <ContactTeamDialogTrigger
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#128C7E] px-6 text-sm font-semibold text-white transition-all hover:bg-[#0e7267]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Contact Our Team
              </ContactTeamDialogTrigger>
              {telUrl && (
                <a
                  href={telUrl}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-white/25 px-5 text-sm font-semibold text-white transition-all hover:bg-white/10"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.contact.phoneNumber}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
