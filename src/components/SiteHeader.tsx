"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { CyberwallahLogo } from "@/components/CyberwallahLogo";

const NAV_ITEMS = [
  { href: "/learn", label: "Learn" },
  { href: "/dictionary", label: "Dictionary" },
  { href: "/owasp", label: "OWASP Hub" },
  { href: "/standards", label: "Standards" },
  { href: "/cases", label: "Cases" },
  { href: "/diagrams", label: "Diagrams" },
  { href: "/roadmap", label: "Roadmap" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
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
    <header className="relative z-40 mx-auto w-full px-4 pt-5 sm:px-6 lg:px-8">
      {/* Transparent Header (no dark bar or box container) */}
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/"
          className="shrink-0 rounded-lg py-1 pr-2 transition-opacity hover:opacity-90"
          aria-label="Cyberwallah.in Home"
        >
          <CyberwallahLogo />
        </Link>

        {/* Quiet Inline Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-5 whitespace-nowrap lg:flex xl:gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-[13px] font-medium tracking-[0.008em] transition-colors ${
                  active ? "text-white" : "text-[#9c9c9d] hover:text-white"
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
          className="ray-btn-dark inline-flex min-h-[38px] items-center gap-1.5 px-3 text-[13px] lg:hidden"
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
          className="ray-card mt-3 p-2 lg:hidden"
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
                    className="cw-nav-link flex min-h-[42px] items-center rounded-lg px-3 py-2 text-sm font-medium"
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
