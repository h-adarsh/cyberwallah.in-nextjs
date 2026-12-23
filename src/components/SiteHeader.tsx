"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { CyberwallahLogo } from "@/components/CyberwallahLogo";

const NAV_ITEMS = [
  { href: "/learn", label: "Learn" },
  { href: "/basics", label: "Basics" },
  { href: "/dictionary", label: "Dictionary" },
  { href: "/owasp", label: "OWASP" },
  { href: "/standards", label: "Standards" },
  { href: "/cases", label: "Cases" },
  { href: "/diagrams", label: "Diagrams" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/basics") {
      return pathname === "/basics" || pathname.startsWith("/basics/");
    }
    if (href === "/dictionary") {
      return (
        pathname === "/dictionary" ||
        pathname.startsWith("/dictionary/") ||
        pathname.startsWith("/glossary")
      );
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#060911]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0 rounded-lg py-0.5 pr-2 transition-opacity hover:opacity-90"
          aria-label="Cyberwallah.in Home"
        >
          <CyberwallahLogo />
        </Link>

        {/* Frosted Inline Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-3 whitespace-nowrap lg:flex xl:gap-4"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-[40px] items-center rounded-lg px-2.5 py-1.5 font-sans text-[13px] font-medium tracking-[0.008em] transition-colors ${
                  active
                    ? "bg-white/[0.08] text-white ring-1 ring-[#22d3ee]/30"
                    : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 font-sans text-[13px] font-medium text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-primary-menu"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
          <span>Menu</span>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-primary-menu"
          aria-label="Mobile Primary"
          className="border-t border-white/[0.08] border-b border-white/10 bg-[#090d18]/95 px-4 py-3 backdrop-blur-xl sm:px-6 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 font-sans text-sm font-medium transition-colors ${
                      active
                        ? "bg-white/[0.08] text-white ring-1 ring-[#22d3ee]/30"
                        : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
