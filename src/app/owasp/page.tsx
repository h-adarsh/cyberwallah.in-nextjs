import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Container,
  Cpu,
  GitBranch,
  Globe,
  ShieldCheck,
  Smartphone,
  Webhook,
} from "lucide-react";
import { TermDiagram } from "@/components/TermDiagram";
import {
  OWASP_TRACKS,
  OWASP_WHY_CARDS,
  type OwaspTrackId,
} from "@/data/owasp";
import { OWASP_2025_STATS } from "@/data/owasp-web-2025";

const TRACK_ICONS: Record<OwaspTrackId, typeof Globe> = {
  web: Globe,
  api: Webhook,
  llm: Cpu,
  mobile: Smartphone,
  cicd: GitBranch,
  docker: Container,
};

export const metadata: Metadata = {
  title: "OWASP Top 10 & VAPT Command Hub",
  description:
    "Learn what OWASP Top 10 is, why global companies use it for VAPT and compliance audits, and explore Web, API, LLM/GenAI, and Mobile OWASP Top 10 mapped directly to Cyberwallah glossary entries.",
  alternates: {
    canonical: "https://cyberwallah.in/owasp",
  },
  openGraph: {
    title: "OWASP Top 10 & VAPT Command Hub",
    description:
      "Explore Web, API, LLM/GenAI, Mobile, CI/CD, and Docker OWASP Top 10 security frameworks.",
    url: "https://cyberwallah.in/owasp",
    images: [{ url: "/og/heroes/owasp-hero.jpg", width: 1200, height: 675 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "OWASP Top 10 & VAPT Command Hub",
    images: ["/og/heroes/owasp-hero.jpg"],
  },
};

export default function OwaspHubPage() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-12 px-4 pt-6 pb-16 sm:px-6 lg:px-8">
      {/* Header / What is OWASP */}
      <header className="space-y-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-slate-400"
        >
          <Link href="/" className="transition-colors hover:text-cyan-300">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-white">OWASP Hub</span>
        </nav>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]"
                aria-hidden="true"
              />
              Global Application Security Standard
            </span>

            <h1 className="mb-4 font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl">
              OWASP Top 10 &amp; VAPT Hub
            </h1>

            <p className="mb-7 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              <strong className="font-medium text-white">OWASP</strong> (Open
              Worldwide Application Security Project) is a nonprofit foundation
              producing free, open, vendor-neutral security standards. Its flagship{" "}
              <strong className="font-medium text-white">OWASP Top 10</strong> lists
              the ten most critical real-world vulnerabilities across{" "}
              <strong className="font-medium text-white">Web</strong>,{" "}
              <strong className="font-medium text-white">API</strong>,{" "}
              <strong className="font-medium text-white">LLM / GenAI</strong>,{" "}
              <strong className="font-medium text-white">Mobile</strong>,{" "}
              <strong className="font-medium text-white">CI/CD</strong>, and{" "}
              <strong className="font-medium text-white">Docker</strong>.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/owasp/web"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Explore Web Top 10</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/dictionary/vapt"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.08]"
              >
                <span>What is VAPT?</span>
              </Link>
              <Link
                href="/standards/owasp-web-asvs"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.08]"
              >
                <span>OWASP ASVS vs Top 10</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0b101b] shadow-2xl shadow-cyan-500/10 lg:ml-auto lg:max-w-lg">
              <Image
                src="/images/heroes/owasp-hero.webp"
                alt="Fortress web browser defended by a glowing cyber shield blocking attack bugs and inspecting application vulnerabilities"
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

        {/* 2025 OWASP Data Snapshot */}
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {OWASP_2025_STATS.map((stat) => (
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

      {/* Why Every Big Company Uses OWASP + Beginner & Career Context */}
      <section aria-labelledby="why-owasp-heading">
        <h2
          id="why-owasp-heading"
          className="text-xl font-medium text-white sm:text-2xl"
        >
          Why Every Company Uses OWASP for Audits &amp; VAPT
        </h2>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {OWASP_WHY_CARDS.map((card, idx) => (
            <article key={card.title} className="ray-card p-5 sm:p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111214] ring-1 ring-[#242527]">
                  {idx === 0 ? (
                    <ShieldCheck className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
                  ) : idx === 1 ? (
                    <CheckCircle2 className="h-4 w-4 text-[#59d499]" aria-hidden="true" />
                  ) : (
                    <Briefcase className="h-4 w-4 text-[#ff3d8b]" aria-hidden="true" />
                  )}
                </span>
                <h3 className="text-base font-medium text-white sm:text-lg">{card.title}</h3>
              </div>
              <p className="mt-3 text-[15px] leading-[1.68] text-[#d4d4d8]">
                {card.body}
              </p>
            </article>
          ))}
        </div>

        {/* Beginner Career Quick Map */}
        <div className="ray-card-edge mt-4 p-5 sm:p-6">
          <p className="text-xs font-semibold tracking-[0.06em] text-[#22d3ee] uppercase">
            Beginner &amp; Career Note
          </p>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#e6e6e6] sm:text-base">
            Don&apos;t confuse the three names in interviews:{" "}
            <strong className="font-medium text-white">OWASP Top 10</strong> is
            the awareness ranking of the 10 most dangerous flaws;{" "}
            <strong className="font-medium text-white">OWASP ASVS / MASVS</strong>{" "}
            are the deep engineering verification checklists; and{" "}
            <strong className="font-medium text-white">VAPT</strong> is the
            actual security testing &amp; auditing engagement companies run
            using those standards.
          </p>
        </div>
      </section>

      {/* Interactive VAPT + OWASP Lifecycle Diagram */}
      <section aria-labelledby="vapt-flow-heading">
        <h2 id="vapt-flow-heading" className="visually-hidden">
          How Companies Run VAPT Using OWASP Top 10
        </h2>
        <TermDiagram diagramId="owasp-vapt-workflow" />
      </section>

      {/* Deep Dive by Application Security Type (Bottom Single Entry Point) */}
      <section aria-labelledby="owasp-deep-dive-heading" className="space-y-5">
        <div className="max-w-3xl">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-wide text-[#ff3d8b]">
            Explore Full OWASP Top 10 Guides
          </p>
          <h2
            id="owasp-deep-dive-heading"
            className="mt-1.5 text-2xl font-medium tracking-tight text-white sm:text-3xl"
          >
            Deep Dive by Application Type
          </h2>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#d4d4d8] sm:text-base">
            If you want to deep dive into any specific application security type,
            click one of the guides below to study all 10 vulnerabilities with
            plain-English explanations, real-world scenarios, and prevention steps.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {OWASP_TRACKS.map((track) => {
            const Icon = TRACK_ICONS[track.id];
            const href = track.dedicatedPageHref ?? "/owasp";
            return (
              <Link
                key={track.id}
                href={href}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b101b]/80 p-5 transition-all hover:-translate-y-0.5 hover:border-cyan-500/30 sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111827] ring-1 ring-white/10">
                      <Icon className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
                    </span>
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-sans text-[11px] font-semibold tracking-wide text-[#ff86b7]">
                      {track.badge.split("·")[0].trim()}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-medium text-white transition-colors group-hover:text-[#22d3ee]">
                    {track.tabLabel}
                  </h3>

                  <p className="mt-2 text-sm leading-[1.65] text-[#d4d4d8]">
                    {track.definition}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#1b1c1e] pt-4 text-sm font-medium text-white">
                  <span className="text-[#e6e6e6] transition-colors group-hover:text-[#22d3ee]">
                    {track.dedicatedPageLabel ?? `Explore ${track.tabLabel}`}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#22d3ee] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
