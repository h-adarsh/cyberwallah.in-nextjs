import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ShieldCheck } from "lucide-react";
import StandardsHubExplorer from "@/components/StandardsHubExplorer";
import { SECURITY_STANDARDS, STANDARD_GROUPS } from "@/data/standards";

export const metadata: Metadata = {
  title: "Security Standards & Compliance Hub",
  description:
    "Study and compare ISO/IEC 27001, NIST CSF 2.0, CIS Controls v8.1, PCI DSS v4.0.1, HIPAA, SOC 2, GDPR, India DPDP Act 2023, and OWASP Top 10 / ASVS v5.0 with interactive readiness checklists.",
  alternates: {
    canonical: "https://cyberwallah.in/standards",
  },
  openGraph: {
    title: "Security Standards & Compliance Hub",
    description:
      "Compare ISO 27001, NIST CSF 2.0, SOC 2, PCI DSS, HIPAA, GDPR, India DPDP Act 2023, and OWASP ASVS.",
    url: "https://cyberwallah.in/standards",
    images: [{ url: "/og/heroes/standards-hero.jpg", width: 1200, height: 675 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Security Standards & Compliance Hub",
    images: ["/og/heroes/standards-hero.jpg"],
  },
};

const SUMMARY_STATS = [
  {
    value: String(SECURITY_STANDARDS.length),
    label: "Core Standards",
    note: "From ISO 27001 & SOC 2 to DPDP & OWASP ASVS v5.0",
  },
  {
    value: String(STANDARD_GROUPS.length),
    label: "Framework Groups",
    note: "General, Industry, Privacy Laws & App Security",
  },
  {
    value: "Global + Local",
    label: "Jurisdictions Covered",
    note: "Global, India (DPDP), United States & European Union",
  },
  {
    value: "Checklists",
    label: "Study & Audit Ready",
    note: "Side-by-side comparator & downloadable .md steps",
  },
];

export default function StandardsPage() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-12 px-4 pt-6 pb-16 sm:px-6 lg:px-8">
      <header className="space-y-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-slate-400"
        >
          <Link href="/" className="transition-colors hover:text-cyan-300">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-white">Standards</span>
        </nav>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]"
                aria-hidden="true"
              />
              Compliance Laws &amp; Security Frameworks
            </span>

            <h1 className="mb-4 font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Information Security Standards &amp; Frameworks
            </h1>

            <p className="mb-7 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Understand who issues each standard, where it applies, how organizations
              implement it, how audits work, and what penalties or business wins are at
              stake—from{" "}
              <strong className="font-medium text-white">ISO/IEC 27001</strong> and{" "}
              <strong className="font-medium text-white">SOC 2</strong> to{" "}
              <strong className="font-medium text-white">India&apos;s DPDP Act</strong>{" "}
              and <strong className="font-medium text-white">OWASP ASVS v5.0</strong>.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#compare"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
              >
                <span>Compare Standards Side-by-Side</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/owasp"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.08]"
              >
                <ShieldCheck className="h-4 w-4 text-[#ff3d8b]" aria-hidden="true" />
                <span>Open OWASP Command Hub</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0b101b] shadow-2xl shadow-cyan-500/10 lg:ml-auto lg:max-w-lg">
              <Image
                src="/images/heroes/standards-hero.webp"
                alt="Isometric compliance clipboard, security certification seal, framework books, and shield"
                width={2688}
                height={1512}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {SUMMARY_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/[0.08] bg-[#0b101b]/80 p-4 transition-colors hover:border-cyan-500/30"
            >
              <p className="font-sans text-xl font-bold text-white sm:text-2xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-[#e6e6e6]">{stat.label}</p>
              <p className="mt-0.5 text-xs text-slate-400">{stat.note}</p>
            </div>
          ))}
        </div>
      </header>

      <StandardsHubExplorer />
    </div>
  );
}
