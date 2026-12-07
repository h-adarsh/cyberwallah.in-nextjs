import Link from "next/link";
import { CyberwallahLogo } from "@/components/CyberwallahLogo";
import { SocialLinks } from "@/components/SocialLinks";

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
            <SocialLinks className="flex items-center gap-2.5 pt-1" />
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

        {/* Bottom Tier — Copyright Bar */}
        <div className="mt-6 flex items-center justify-center border-t border-white/10 pt-4 text-center text-xs text-zinc-500">
          <p>© 2026 Cyberwallah.in. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
