"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { cn, buildTelUrl } from "@/lib/utils";
import { siteConfig } from "@/lib/config/site";

export interface NavItem {
  label: string;
  href: string;
}

export function MobileMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const telUrl = buildTelUrl();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-lightgrey-border bg-white text-navy transition-colors hover:bg-lightgrey"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div
          id="mobile-navigation"
          className="absolute left-0 right-0 top-full border-b border-lightgrey-border bg-white px-4 pb-6 pt-3 shadow-panel"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {items.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href.split("#")[0] || item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-coolblue-soft text-navy font-semibold"
                      : "text-charcoal-muted hover:bg-lightgrey hover:text-navy"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-lightgrey-border pt-4">
            <Link
              href="/properties"
              onClick={() => setOpen(false)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-navy px-4 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
            >
              Explore Properties
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {telUrl && (
              <a
                href={telUrl}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-lightgrey-border bg-white px-4 text-sm font-semibold text-navy transition-colors hover:bg-lightgrey"
              >
                <Phone className="h-4 w-4 text-coolblue" aria-hidden="true" />
                {siteConfig.contact.phoneNumber}
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
