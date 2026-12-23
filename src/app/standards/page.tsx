import type { Metadata } from "next";
import { ArrowDown, ShieldCheck } from "lucide-react";
import { HubHero } from "@/components/ui/HubHero";
import { JsonLdScript, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { PrimaryCtaLink, SecondaryCtaLink } from "@/components/ui/Button";
import StandardsHubExplorer from "@/components/StandardsHubExplorer";
import { SECURITY_STANDARDS, STANDARD_GROUPS } from "@/data/standards";
import { PAGE_CONTAINER, SURFACES } from "@/lib/ui-tokens";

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
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "Standards", url: "https://cyberwallah.in/standards" },
  ]);

  return (
    <div className={PAGE_CONTAINER.hub}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <HubHero
        breadcrumbs={[{ label: "Standards" }]}
        eyebrow="Compliance Laws & Security Frameworks"
        title="Information Security Standards & Frameworks"
        subtitle={
          <>
            Understand who issues each standard, where it applies, how organizations implement it, how audits work, and what penalties or business wins are at stake—from{" "}
            <strong className="font-medium text-white">ISO/IEC 27001</strong> and{" "}
            <strong className="font-medium text-white">SOC 2</strong> to{" "}
            <strong className="font-medium text-white">India&apos;s DPDP Act</strong>{" "}
            and <strong className="font-medium text-white">OWASP ASVS v5.0</strong>.
          </>
        }
        actions={
          <>
            <PrimaryCtaLink
              href="#compare"
              showArrow={false}
              leadingIcon={<ArrowDown className="h-4 w-4" aria-hidden="true" />}
            >
              Compare Standards Side-by-Side
            </PrimaryCtaLink>
            <SecondaryCtaLink
              href="/owasp"
              leadingIcon={<ShieldCheck className="h-4 w-4 text-[#ff3d8b]" aria-hidden="true" />}
            >
              Open OWASP
            </SecondaryCtaLink>
          </>
        }
        image={{
          src: "/images/heroes/standards-hero.webp",
          alt: "Isometric compliance clipboard, security certification seal, framework books, and shield",
          width: 2688,
          height: 1512,
        }}
      />

      <div className="space-y-12">
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {SUMMARY_STATS.map((stat) => (
            <div
              key={stat.label}
              className={`${SURFACES.primaryCardHover} flex flex-col p-4`}
            >
              <p className="font-sans text-xl font-bold text-white sm:text-2xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-[#e6e6e6]">{stat.label}</p>
              <p className="mt-auto pt-1 text-xs text-slate-400">{stat.note}</p>
            </div>
          ))}
        </div>

        <StandardsHubExplorer />
      </div>
    </div>
  );
}
