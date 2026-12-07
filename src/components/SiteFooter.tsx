import Link from "next/link";
import { Briefcase, Code2, Video } from "lucide-react";
import { CyberwallahLogo } from "@/components/CyberwallahLogo";

const SOCIAL_LINKS = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/@cyberwallah",
    icon: Video,
  },
  {
    label: "GitHub",
    href: "https://github.com/h-adarsh",
    icon: Code2,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/h-adarsh",
    icon: Briefcase,
  },
];

export function SiteFooter() {
  return (
    <footer
      className="mt-24 border-t"
      style={{
        backgroundColor: "var(--color-void-black)",
        borderColor: "#1b1c1e",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Top Tier — Clean 2-Column Layout */}
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          {/* Left Column: About Cyberwallah */}
          <div className="max-w-md space-y-4">
            <CyberwallahLogo compact />
            <p className="text-sm leading-relaxed text-[#9c9c9d]">
              A beginner-first cybersecurity and networking knowledge base built for
              students, college exam prep, and aspiring security engineers.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    title={item.label}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#232528] bg-[#111214] text-[#9c9c9d] transition hover:border-[#22d3ee]/45 hover:text-white"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Column: 2 Compact Utility Columns */}
          <div className="grid grid-cols-2 gap-10 sm:gap-14">
            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white">
                Platform
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-[#9c9c9d]">
                <li>
                  <Link href="/#about" className="transition-colors hover:text-white">
                    About Cyberwallah
                  </Link>
                </li>
                <li>
                  <Link href="/feedback" className="transition-colors hover:text-white">
                    Give Feedback
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="transition-colors hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white">
                License &amp; Notice
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-[#9c9c9d]">
                <li>
                  <Link
                    href="/license#disclaimer"
                    className="transition-colors hover:text-white"
                  >
                    Educational Disclaimer
                  </Link>
                </li>
                <li>
                  <Link
                    href="/license#cc-by-sa"
                    className="transition-colors hover:text-white"
                  >
                    License (CC BY-SA 4.0)
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Tier — Copyright & License Bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs text-zinc-500 sm:flex-row">
          <p>© 2026 Cyberwallah.in. All rights reserved.</p>
          <p>Educational use only · Content licensed under CC BY-SA 4.0.</p>
        </div>
      </div>
    </footer>
  );
}
