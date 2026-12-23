import Link from "next/link";
import { CyberwallahLogo } from "@/components/CyberwallahLogo";
import { SocialLinks } from "@/components/SocialLinks";

const LEARN_LINKS = [
  { label: "Basics", href: "/basics" },
  { label: "Learn", href: "/learn" },
  { label: "Diagrams", href: "/diagrams" },
  { label: "Dictionary", href: "/dictionary" },
];

const SECURITY_GRC_LINKS = [
  { label: "OWASP Top 10", href: "/owasp" },
  { label: "ASVS v5.0", href: "/owasp/asvs" },
  { label: "Crypto Table", href: "/owasp/asvs/crypto" },
  { label: "Breach Lab", href: "/cases" },
  { label: "Standards", href: "/standards" },
];

const PLATFORM_LINKS = [
  { label: "About Cyberwallah", href: "/#about" },
  { label: "Give Feedback", href: "/feedback" },
  { label: "Contact", href: "/contact" },
  { label: "Educational Disclaimer", href: "/license#disclaimer" },
  { label: "License (CC BY-SA 4.0)", href: "/license#cc-by-sa" },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-white/[0.08] bg-[#060911]">
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-6 sm:px-6 lg:px-8">
        {/* 4-Column Responsive Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand */}
          <div className="space-y-3 lg:col-span-4">
            <CyberwallahLogo compact />
            <p className="max-w-sm font-sans text-sm leading-relaxed text-slate-400">
              Plain-English cybersecurity, visual networking, OWASP Top 10 &amp; ASVS
              v5.0 guides built for students and future defenders.
            </p>
            <SocialLinks className="flex items-center gap-2.5 pt-1" />
          </div>

          {/* Column 2: Learn */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
              Learn
            </h2>
            <ul className="mt-2.5 space-y-0.5 text-sm text-slate-400">
              {LEARN_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[40px] items-center transition-colors hover:text-cyan-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Security & GRC */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
              Security &amp; GRC
            </h2>
            <ul className="mt-2.5 space-y-0.5 text-sm text-slate-400">
              {SECURITY_GRC_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[40px] items-center transition-colors hover:text-cyan-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Platform */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
              Platform
            </h2>
            <ul className="mt-2.5 space-y-0.5 text-sm text-slate-400">
              {PLATFORM_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[40px] items-center transition-colors hover:text-cyan-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 border-t border-white/[0.06] pt-6 text-center font-sans text-xs text-slate-500">
          <p>© 2026 Cyberwallah.in. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
