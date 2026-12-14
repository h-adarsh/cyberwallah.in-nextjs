import Link from "next/link";
import { CyberwallahLogo } from "@/components/CyberwallahLogo";
import { SocialLinks } from "@/components/SocialLinks";

export function SiteFooter() {
  return (
    <footer
      className="mt-16 border-t border-white/10"
      style={{
        backgroundColor: "var(--color-void-black)",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 pt-6 pb-3 sm:px-6 lg:px-8">
        {/* Top Tier — Clean 2-Column Layout */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          {/* Left Column: About Cyberwallah */}
          <div className="max-w-md space-y-2.5">
            <CyberwallahLogo compact />
            <p className="text-sm leading-relaxed text-[#9c9c9d]">
              Cyberwallah (cyberwallah.in) is a beginner-first cybersecurity and
              networking knowledge base built for students, college exam prep, and
              aspiring security engineers.
            </p>
            <SocialLinks className="flex items-center gap-2 pt-0.5" />
          </div>

          {/* Right Column: 2 Compact Utility Columns */}
          <div className="grid grid-cols-2 gap-8 sm:gap-12">
            <div>
              <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
                Platform
              </h2>
              <ul className="mt-2 space-y-1.5 text-sm text-[#9c9c9d]">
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
              <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
                License &amp; Notice
              </h2>
              <ul className="mt-2 space-y-1.5 text-sm text-[#9c9c9d]">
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
        <div className="mt-4 flex items-center justify-center text-center text-xs text-zinc-500">
          <p>© 2026 Cyberwallah.in. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
