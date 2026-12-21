import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ExternalLink } from "lucide-react";
import { BreachLabExplorer } from "@/components/BreachLabExplorer";
import { CASE_VECTORS, CYBER_CASES } from "@/data/cases";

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
          <span className="text-white">Cases</span>
        </nav>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]"
                aria-hidden="true"
              />
              REAL-WORLD BREACH LAB · POST-MORTEM HUB
            </span>

            <h1 className="mb-4 font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Learn Cybersecurity from Real 2025–2026 Incidents
            </h1>

            <p className="mb-7 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Read plain-English post-mortems of real supply chain compromises, AI
              agent leaks, OAuth hijacks, and zero-days—complete with interactive
              kill-chain diagrams and hands-on code flaw inspections.
            </p>

            <div className="flex flex-wrap gap-3">
              {featured && (
                <Link
                  href={`/cases/${featured.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
                >
                  <span>Read Featured Story</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
              <a
                href="#cases-explorer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.08]"
              >
                <span>Browse All {CYBER_CASES.length} Cases</span>
                <ArrowDown className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0b101b] shadow-2xl shadow-cyan-500/10 lg:ml-auto lg:max-w-lg">
              <Image
                src="/images/heroes/cases-hero.webp"
                alt="Detective investigation board showing security incident clues, server icons, magnifying glass, and attack timelines"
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
          {summaryStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/[0.08] bg-[#0b101b]/80 p-4 transition-colors hover:border-cyan-500/30"
            >
              <p className="font-sans text-xl font-bold text-white sm:text-2xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-[#e6e6e6]">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-slate-400">{stat.note}</p>
            </div>
          ))}
        </div>
      </header>

      <BreachLabExplorer cases={CYBER_CASES} />

      <footer className="rounded-2xl border border-white/[0.08] bg-[#0b101b]/80 p-6">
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
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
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
