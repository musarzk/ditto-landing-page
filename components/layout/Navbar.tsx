"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { MobileMenu, type NavItem } from "@/components/layout/MobileMenu";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Properties", href: "/properties" },
  { label: "Land & Plots", href: "/land" },
  { label: "Developments", href: "/developments" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-lightgrey-border bg-white/95 backdrop-blur-md">
      <div className="container flex h-20 items-center justify-between gap-6 lg:gap-3">
        <Link
          href="/"
          className="flex flex-col items-start rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coolblue"
        >
          <span className="rounded-md dark:bg-white dark:px-1 dark:py-0.5">
            <Image
              src="/images/ditto-group-logo-transparent.png"
              alt="Ditto Group"
              width={224}
              height={56}
              priority
              className="h-12 w-auto object-contain"
            />
          </span>
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal">
            Property &amp; Development
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:ml-auto lg:flex"
        >
          {navItems.map((item) => {
            const baseHref = item.href.split("#")[0] ?? "";
            const itemHash = item.href.includes("#")
              ? `#${item.href.split("#")[1]}`
              : "";
            const isActive =
              itemHash
                ? pathname === baseHref && hash === itemHash
                : item.href === "/"
                  ? pathname === "/" && hash !== "#contact"
                  : pathname === baseHref ||
                    pathname.startsWith(`${baseHref}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  if (itemHash) {
                    setHash(itemHash);
                  } else if (item.href === "/") {
                    setHash("");
                  }
                }}
                className={cn(
                  "text-sm font-medium transition-colors",
                  isActive
                    ? "font-semibold text-coolblue"
                    : "text-charcoal-muted hover:text-coolblue"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/properties"
            className="hidden h-10 items-center gap-2 rounded-md bg-navy px-4 text-xs font-semibold text-white transition-all hover:bg-navy-700 sm:inline-flex"
          >
            Explore Properties
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <MobileMenu items={navItems} />
        </div>
      </div>
    </header>
  );
}
