import type { Metadata } from "next";
import { ArrowDown, ExternalLink } from "lucide-react";
import { BreachLabExplorer } from "@/components/BreachLabExplorer";
import { JsonLdScript, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { HubHero } from "@/components/ui/HubHero";
import { PrimaryCtaLink, SecondaryCtaLink } from "@/components/ui/Button";
import { CASE_VECTORS, CYBER_CASES } from "@/data/cases";
import { PAGE_CONTAINER, SURFACES } from "@/lib/ui-tokens";

export const metadata: Metadata = {
  title: "Real-World Breach Lab",
  description:
    "Editorial post-mortems of 2025–2026 cyber incidents with interactive kill-chain diagrams, spot-the-flaw code labs, OWASP mappings, and compliance standards.",
  alternates: {
    canonical: "https://cyberwallah.in/cases",
  },
  openGraph: {
    title: "Real-World Breach Lab",
    description:
      "Visual breach storyboards, interactive kill-chain diagrams, and spot-the-flaw labs for real cyber incidents.",
    url: "https://cyberwallah.in/cases",
    images: [{ url: "/og/heroes/cases-hero.jpg", width: 1200, height: 675 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Real-World Breach Lab",
    images: ["/og/heroes/cases-hero.jpg"],
  },
};

export default function CasesPage() {
  const indiaCount = CYBER_CASES.filter((c) => c.region === "India").length;
  const featured = CYBER_CASES[0];

  const summaryStats = [
    {
      value: String(CYBER_CASES.length),
      label: "Post-Mortems",
      note: "Real 2025–2026 incidents",
    },
    {
      value: String(indiaCount),
      label: "India Cases",
      note: "AI agents, banking & PKI",
    },
    {
      value: String(CASE_VECTORS.length),
      label: "Attack Vectors",
      note: "Supply chain, AI, OAuth, OT & SQLi",
    },
    {
      value: `${CYBER_CASES.length} + ${CYBER_CASES.length}`,
      label: "Hands-On Labs",
      note: "Interactive diagrams & flaw checks",
    },
  ];

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "Cases", url: "https://cyberwallah.in/cases" },
  ]);

  return (
    <div className={PAGE_CONTAINER.hub}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <HubHero
        breadcrumbs={[{ label: "Cases" }]}
        eyebrow="Real-World Breach Lab · Post-Mortem Hub"
        title="Learn Cybersecurity from Real 2025–2026 Incidents"
        subtitle="Read plain-English post-mortems of real supply chain compromises, AI agent leaks, OAuth hijacks, and zero-days—complete with interactive kill-chain diagrams and hands-on code flaw inspections."
        actions={
          <>
            {featured && (
              <PrimaryCtaLink href={`/cases/${featured.slug}`}>
                Read Featured Story
              </PrimaryCtaLink>
            )}
            <SecondaryCtaLink
              href="#cases-explorer"
              leadingIcon={<ArrowDown className="h-4 w-4 text-cyan-300" aria-hidden="true" />}
            >
              Browse All {CYBER_CASES.length} Cases
            </SecondaryCtaLink>
          </>
        }
        image={{
          src: "/images/heroes/cases-hero.webp",
          alt: "Detective investigation board showing security incident clues, server icons, magnifying glass, and attack timelines",
          width: 2688,
          height: 1512,
        }}
      />

      <div className="space-y-12">
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {summaryStats.map((stat) => (
            <div
              key={stat.label}
              className={`${SURFACES.primaryCardHover} flex flex-col p-4`}
            >
              <p className="font-sans text-xl font-bold text-white sm:text-2xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-[#e6e6e6]">
                {stat.label}
              </p>
              <p className="mt-auto pt-1 text-xs text-slate-400">{stat.note}</p>
            </div>
          ))}
        </div>

        <BreachLabExplorer cases={CYBER_CASES} />

        <footer className={`${SURFACES.primaryCard} p-6`}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#22d3ee]">
              Source &amp; Methodology
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#9c9c9d]">
              Incident timelines and impact figures are adapted from the{" "}
              <a
                href="https://www.csis.org/programs/strategic-technologies-program/significant-cyber-incidents"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white underline decoration-white/25 underline-offset-4 hover:text-[#22d3ee]"
              >
                CSIS Significant Cyber Incidents
                <ExternalLink className="h-3 w-3" />
              </a>{" "}
              tracker and India incident trends from the{" "}
              <strong className="font-medium text-white">
                DSCI–Seqrite India Cyber Threat Report 2025
              </strong>
              , rewritten in plain English and mapped to Cyberwallah concepts,
              OWASP categories, and compliance controls for educational study.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <SecondaryCtaLink href="/owasp">
              Explore OWASP
            </SecondaryCtaLink>
            <PrimaryCtaLink href="/dictionary">
              Open A–Z Dictionary
            </PrimaryCtaLink>
          </div>
        </div>
        </footer>
      </div>
    </div>
  );
}
