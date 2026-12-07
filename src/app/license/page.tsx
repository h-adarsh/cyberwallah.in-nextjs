import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Scale, ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "License & Educational Disclaimer | Cyberwallah.in",
  description:
    "Educational use disclaimer and Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0) licensing information for Cyberwallah.in.",
  alternates: {
    canonical: "https://cyberwallah.in/license",
  },
};

export default function LicensePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 pt-24 pb-16 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9c9c9d] transition-colors hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to Home</span>
      </Link>

      <header className="space-y-3">
        <span className="inline-flex items-center rounded-full border border-[#22d3ee]/30 bg-[#22d3ee]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#67e8f9]">
          Notice &amp; Licensing
        </span>
        <h1 className="text-3xl font-normal tracking-tight text-white sm:text-4xl">
          Educational Disclaimer &amp; License
        </h1>
      </header>

      <section
        id="disclaimer"
        className="scroll-mt-24 rounded-2xl border border-[#2a2c30] bg-[#121212] p-6"
      >
        <h2 className="flex items-center gap-2 text-lg font-medium text-white">
          <ShieldAlert className="h-4 w-4 text-[#ff3d8b]" aria-hidden="true" />
          <span>Educational Disclaimer</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#d4d4d8]">
          All guides, glossary entries, OWASP Top 10 risk breakdowns, container hardening
          examples, and security standards summaries on Cyberwallah.in are provided
          strictly for educational, defensive engineering, and authorized security
          assessment learning. Always obtain explicit written authorization before testing
          any system you do not own.
        </p>
      </section>

      <section
        id="cc-by-sa"
        className="scroll-mt-24 rounded-2xl border border-[#2a2c30] bg-[#121212] p-6"
      >
        <h2 className="flex items-center gap-2 text-lg font-medium text-white">
          <Scale className="h-4 w-4 text-[#59d499]" aria-hidden="true" />
          <span>Content License (CC BY-SA 4.0)</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#d4d4d8]">
          Unless otherwise noted, Cyberwallah.in educational write-ups and study notes are
          licensed under{" "}
          <strong className="font-medium text-white">
            Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)
          </strong>
          . Referenced frameworks (including OWASP Top 10, NIST CSF, CIS Controls, and ISO
          standards) remain the intellectual property of their respective issuing bodies.
        </p>
      </section>
    </div>
  );
}
