import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/lib/config/site";
import { buildTelUrl, buildWhatsAppEnquiryUrl } from "@/lib/utils";
import { CATEGORY_LABELS, type PropertyCategory } from "@/lib/properties/property.types";

const footerCategories: PropertyCategory[] = [
  "LAND_AND_PLOTS",
  "HOUSES",
  "SEMI_FINISHED",
  "APARTMENTS",
  "TERRACES",
  "DEVELOPMENTS",
];

export function Footer() {
  const telUrl = buildTelUrl();
  const whatsappUrl = buildWhatsAppEnquiryUrl();

  return (
    <footer className="bg-navy-900 text-white" id="contact">
      <div className="container py-14 md:py-16">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex flex-col items-start">
              <span className="rounded-md bg-white px-2 py-1">
                <Image
                  src="/images/ditto-group-logo-contrast.png"
                  alt="Ditto Group"
                  width={224}
                  height={56}
                  className="h-12 w-auto object-contain"
                />
              </span>
              <span className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                Property &amp; Development
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-slate-200">
              Connecting prospective homeowners and investors with land plots and
              residential developments across Abuja.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-white/90">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/properties"
                  className="transition-colors hover:text-white"
                >
                  Explore Properties
                </Link>
              </li>
              <li>
                <Link
                  href="/land"
                  className="transition-colors hover:text-white"
                >
                  Land &amp; Plots
                </Link>
              </li>
              <li>
                <Link
                  href="/developments"
                  className="transition-colors hover:text-white"
                >
                  Developments
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-white"
                >
                  Send an Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-white/90">
              Property Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              {footerCategories.map((category) => (
                <li key={category}>
                  <Link
                    href={`/properties?category=${category}`}
                    className="transition-colors hover:text-white"
                  >
                    {CATEGORY_LABELS[category]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Contact */}
          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-white/90">
              Official Enquiries
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-coolblue-light"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.officeAddress}</span>
              </li>

              <li className="flex items-center gap-2.5">
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white underline-offset-4 hover:underline"
                >
                  {siteConfig.contact.whatsappNumber
                    ? `WhatsApp: ${siteConfig.contact.whatsappNumber}`
                    : "Enquire via WhatsApp"}
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-coolblue-light"
                  aria-hidden="true"
                />
                {telUrl ? (
                  <a
                    href={telUrl}
                    className="font-medium text-white underline-offset-4 hover:underline"
                  >
                    {siteConfig.contact.phoneNumber}
                  </a>
                ) : (
                  <span className="text-slate-200">
                    Official telephone line (configure in environment)
                  </span>
                )}
              </li>

              {siteConfig.contact.email && (
                <li className="flex items-center gap-2.5">
                  <Mail
                    className="h-4 w-4 shrink-0 text-coolblue-light"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="transition-colors hover:text-white"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-8 text-xs text-slate-300 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Ditto Group. All rights reserved.</p>
          <p>Real Estate &amp; Property Development — Abuja, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
