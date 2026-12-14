import type { Metadata } from "next";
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
    <div className="mx-auto w-full space-y-12 px-4 pt-24 pb-14 sm:px-6 lg:px-8">
      <header className="max-w-4xl">
        <span className="ray-badge inline-flex items-center gap-2 border border-[#2f3031] px-2.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9c9c9d]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]"
            aria-hidden="true"
          />
          Compliance Laws &amp; Security Frameworks
        </span>

        <h1 className="mt-4 text-3xl font-normal tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
          Information Security Standards &amp; Frameworks
        </h1>

        <p className="mt-4 text-base leading-[1.7] text-[#d4d4d8] sm:text-lg">
          Understand who issues each standard, where it applies, how organizations
          implement it, how audits work, and what penalties or business wins are at
          stake—from{" "}
          <strong className="font-medium text-white">ISO/IEC 27001</strong> and{" "}
          <strong className="font-medium text-white">SOC 2</strong> to{" "}
          <strong className="font-medium text-white">India&apos;s DPDP Act</strong>{" "}
          and <strong className="font-medium text-white">OWASP ASVS v5.0</strong>.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="#compare"
            className="ray-btn-mist inline-flex min-h-[42px] items-center gap-2 px-4 text-sm font-medium"
          >
            <span>Compare Standards Side-by-Side</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link
            href="/owasp"
            className="ray-btn-dark inline-flex min-h-[42px] items-center gap-2 px-4 text-sm font-medium"
          >
            <ShieldCheck className="h-4 w-4 text-[#ff3d8b]" aria-hidden="true" />
            <span>Open OWASP Command Hub</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {SUMMARY_STATS.map((stat) => (
            <div key={stat.label} className="ray-card-edge p-4">
              <p className="font-mono text-xl font-semibold text-white sm:text-2xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-[#e6e6e6]">{stat.label}</p>
              <p className="mt-0.5 text-xs text-[#9c9c9d]">{stat.note}</p>
            </div>
          ))}
        </div>
      </header>

      <StandardsHubExplorer />
    </div>
  );
}
