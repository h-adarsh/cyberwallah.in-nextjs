import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ExternalLink } from "lucide-react";
import { BreachLabExplorer } from "@/components/BreachLabExplorer";
import { CASE_VECTORS, CYBER_CASES } from "@/data/cases";

export const metadata: Metadata = {
  title: "Real-World Breach Lab | Cyberwallah.in",
  description:
    "Editorial post-mortems of 2025–2026 cyber incidents with interactive kill-chain diagrams, spot-the-flaw code labs, OWASP mappings, and compliance standards.",
  alternates: {
    canonical: "https://cyberwallah.in/cases",
  },
};

export default function CasesPage() {
  const indiaCount = CYBER_CASES.filter((c) => c.region === "India").length;
  const featured = CYBER_CASES[0];

  const summaryStats = [
    {
      value: String(CYBER_CASES.length),
      label: "Curated Post-Mortems",
      note: "2025–2026 verified incidents",
    },
    {
      value: String(indiaCount),
      label: "India Focus Cases",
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

  return (
    <div className="mx-auto w-full space-y-12 px-4 pt-24 pb-14 sm:px-6 lg:px-8">
      <header className="space-y-6">
        <div className="max-w-4xl">
          <span className="ray-badge inline-flex items-center gap-2 border border-[#2f3031] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.07em] text-[#9c9c9d]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]"
              aria-hidden="true"
            />
            REAL-WORLD BREACH LAB · POST-MORTEM HUB
          </span>

          <h1 className="mt-4 text-3xl font-normal tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
            Learn Cybersecurity from Real 2025–2026 Incidents
          </h1>

          <p className="mt-4 text-base leading-[1.7] text-[#d4d4d8] sm:text-lg">
            Read plain-English post-mortems of real supply chain compromises, AI
            agent leaks, OAuth hijacks, and zero-days—complete with interactive
            kill-chain diagrams and hands-on code flaw inspections.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            {featured && (
              <Link
                href={`/cases/${featured.slug}`}
                className="ray-btn-mist inline-flex min-h-[42px] items-center gap-2 px-4 text-sm font-medium"
              >
                <span>Read Featured Story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            <a
              href="#cases-explorer"
              className="ray-btn-dark inline-flex min-h-[42px] items-center gap-2 px-4 text-sm font-medium"
            >
              <span>Browse All {CYBER_CASES.length} Cases</span>
              <ArrowDown className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {summaryStats.map((stat) => (
            <div key={stat.label} className="ray-card-edge p-4">
              <p className="font-mono text-xl font-semibold text-white sm:text-2xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-[#e6e6e6]">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-[#9c9c9d]">{stat.note}</p>
            </div>
          ))}
        </div>
      </header>

      <BreachLabExplorer cases={CYBER_CASES} />

      <footer className="rounded-2xl border border-[#1b1c1e] bg-[#0b0c0e] p-6">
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
            <Link
              href="/owasp"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white/25 hover:bg-white/[0.08]"
            >
              Explore OWASP Hub
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/dictionary"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-medium text-[#07080a] transition-colors hover:bg-[#e4e4e7]"
            >
              Open A–Z Dictionary
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
