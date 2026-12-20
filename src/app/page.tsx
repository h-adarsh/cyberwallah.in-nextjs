import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  GraduationCap,
  Layers,
  Map,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Target,
} from "lucide-react";
import { CYBER_CASES } from "@/data/cases";
import { ALL_CURRICULUM_LESSONS, MODULE_1_LESSONS } from "@/data/curriculum";
import { DIAGRAM_LIST } from "@/data/diagrams";
import { GLOSSARY_TERMS } from "@/data/glossary";
import { SECURITY_STANDARDS } from "@/data/standards";

export const metadata: Metadata = {
  title: {
    absolute:
      "Cyberwallah (cyberwallah.in) — Cybersecurity & Networking in Plain English",
  },
  description:
    "Learn cybersecurity concepts, HTTP/HTTPS, OWASP Top 10, compliance standards, and real breach case studies in Plain English on Cyberwallah.",
  alternates: {
    canonical: "https://cyberwallah.in",
  },
};

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Cyberwallah",
  url: "https://cyberwallah.in",
  logo: "https://cyberwallah.in/icon-96.png",
};

export default function HomePage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ORGANIZATION_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
      {/* Clean Minimal Purpose Hero */}
      <section className="ray-cyber-hero border-b border-white/[0.08]">
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-12 pb-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
              <span aria-hidden="true">👋</span>
              <span>Welcome to your cybersecurity companion</span>
            </span>

            <h1 className="mb-4 font-sans text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl">
              Learn Cybersecurity
              <br className="hidden sm:inline" />{" "}
              <span className="bg-gradient-to-r from-[#22d3ee] via-[#93c5fd] to-white bg-clip-text text-transparent">
                Without the Jargon.
              </span>
            </h1>

            <p className="mx-auto mb-7 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              In India, a wallah is a craftsperson who knows their trade inside out.
              Cyberwallah.in translates complex security, networking, OWASP risks, and
              compliance standards into plain-English mental models—built for students
              and future defenders.
            </p>

            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/dictionary"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110 sm:w-auto"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Open A–Z Dictionary</span>
              </Link>
              <Link
                href="/learn"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.08] hover:text-white sm:w-auto"
              >
                <GraduationCap className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
                <span>Start Guided Learning</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/roadmap"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.08] hover:text-white sm:w-auto"
              >
                <Map className="h-4 w-4 text-[#ff3d8b]" aria-hidden="true" />
                <span>Follow the Roadmap</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl space-y-12 px-4 pt-10 pb-20 sm:px-6 lg:px-8">
        {/* About Cyberwallah */}
        <section id="about" aria-labelledby="purpose-heading" className="scroll-mt-24 space-y-5">
          <div className="max-w-2xl">
            <h2
              id="purpose-heading"
              className="text-2xl font-medium tracking-tight text-white sm:text-3xl"
            >
              About Cyberwallah
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#9c9c9d]">
              A straightforward cybersecurity and networking reference built to
              make core concepts easy to understand.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <article className="ray-card p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111214] ring-1 ring-[#242527]">
                <Target className="h-4 w-4 text-[#ff3d8b]" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-medium text-white">
                What is Cyberwallah?
              </h3>
              <p className="mt-2 text-[15px] leading-[1.68] text-[#d4d4d8]">
                A structured knowledge base where technical security and networking
                terms are explained in simple language alongside real examples
                and defenses.
              </p>
            </article>

            <article className="ray-card p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111214] ring-1 ring-[#242527]">
                <GraduationCap className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-medium text-white">
                Who is it for?
              </h3>
              <p className="mt-2 text-[15px] leading-[1.68] text-[#d4d4d8]">
                Made for beginners starting from zero, college students preparing
                for exams or interviews, and aspiring security engineers.
              </p>
            </article>

            <article className="ray-card p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111214] ring-1 ring-[#242527]">
                <ShieldCheck className="h-4 w-4 text-[#59d499]" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-medium text-white">
                100% Free &amp; Open Access
              </h3>
              <p className="mt-2 text-[15px] leading-[1.68] text-[#d4d4d8]">
                All glossary terms, diagrams, flashcards, and OWASP guides are
                free and open without requiring an account or login.
              </p>
            </article>
          </div>
        </section>

        {/* How to Use Cyberwallah */}
        <section aria-labelledby="how-to-use-heading" className="space-y-5">
          <div className="max-w-2xl">
            <h2
              id="how-to-use-heading"
              className="text-2xl font-medium tracking-tight text-white sm:text-3xl"
            >
              How to use Cyberwallah
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#9c9c9d]">
              Follow these four sections in order to build strong fundamentals
              in networking, application security, and compliance frameworks.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/dictionary"
              className="ray-card group flex flex-col justify-between p-6 transition-all hover:-translate-y-0.5 hover:border-[#22d3ee]/45"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#9c9c9d]">
                    1 · Vocabulary
                  </span>
                  <BookOpen className="h-4 w-4 text-[#9c9c9d]" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-lg font-medium text-white transition-colors group-hover:text-[#22d3ee]">
                  Browse {GLOSSARY_TERMS.length} A–Z Terms
                </h3>
                <p className="mt-2 text-[15px] leading-[1.68] text-[#d4d4d8]">
                  Filter concepts by Application Type (Web, API, LLM, Mobile, Network),
                  Topic, or A–Z, and practice with built-in Flashcards and Exam Traps.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white group-hover:text-[#22d3ee]">
                <span>Go to Dictionary</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/diagrams"
              className="ray-card group flex flex-col justify-between p-6 transition-all hover:-translate-y-0.5 hover:border-[#22d3ee]/45"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#9c9c9d]">
                    2 · Visual Flows
                  </span>
                  <Layers className="h-4 w-4 text-[#9c9c9d]" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-lg font-medium text-white transition-colors group-hover:text-[#22d3ee]">
                  Step Through {DIAGRAM_LIST.length} Diagrams
                </h3>
                <p className="mt-2 text-[15px] leading-[1.68] text-[#d4d4d8]">
                  Follow interactive architecture diagrams for TLS handshakes, JWT
                  verification, OAuth 2.0, SSRF, and Prompt Injection.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white group-hover:text-[#22d3ee]">
                <span>Explore Diagrams</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/owasp"
              className="ray-card group flex flex-col justify-between p-6 transition-all hover:-translate-y-0.5 hover:border-[#22d3ee]/45"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#9c9c9d]">
                    3 · Application Risks
                  </span>
                  <Compass className="h-4 w-4 text-[#9c9c9d]" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-lg font-medium text-white transition-colors group-hover:text-[#22d3ee]">
                  Study OWASP Top 10 Guides
                </h3>
                <p className="mt-2 text-[15px] leading-[1.68] text-[#d4d4d8]">
                  Learn how companies run VAPT audits across Web, API, LLM, Mobile,
                  CI/CD, and Docker apps with real attack scenarios and fixes.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white group-hover:text-[#22d3ee]">
                <span>Open OWASP Hub</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/standards"
              className="ray-card group flex flex-col justify-between p-6 transition-all hover:-translate-y-0.5 hover:border-[#22d3ee]/45"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#9c9c9d]">
                    4 · Standards &amp; Compliance
                  </span>
                  <Scale className="h-4 w-4 text-[#9c9c9d]" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-lg font-medium text-white transition-colors group-hover:text-[#22d3ee]">
                  Compare {SECURITY_STANDARDS.length} Security Standards
                </h3>
                <p className="mt-2 text-[15px] leading-[1.68] text-[#d4d4d8]">
                  Study ISO/IEC 27001 &amp; 27002, SOC 2, DPDP Act, GDPR, and OWASP
                  ASVS v5.0 with checklists and side-by-side comparison.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white group-hover:text-[#22d3ee]">
                <span>Explore Standards Hub</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </div>

          {/* Guided Learning Path Spotlight */}
          <div className="mt-8 ray-card ray-card-edge p-6 sm:p-7">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff3d8b]/30 bg-[#ff3d8b]/10 px-2.5 py-0.5 text-xs font-medium text-[#ff86b7]">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Interactive Curriculum · 2 Modules</span>
                </span>
                <h3 className="mt-3 text-xl font-medium tracking-tight text-white">
                  Guided Learning Path: {ALL_CURRICULUM_LESSONS.length} Networking &amp; Protocol Lessons
                </h3>
                <p className="mt-2 text-[15px] leading-[1.68] text-[#d4d4d8]">
                  Trace a browser request from fetch() down to Wi-Fi bits, master CIDR,
                  3D ARP, NAT routing, TCP flow/congestion control, Wireshark, DNS records,
                  HTTP/2 binary frames &amp; HPACK, and QUIC.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={`/learn/${MODULE_1_LESSONS[0].slug}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
                >
                  <span>Start Lesson 1.1</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/learn"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.08]"
                >
                  <span>Explore Syllabus</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Real-World Breach Lab Spotlight */}
          <div className="mt-4 ray-card ray-card-edge p-6 sm:p-7">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22d3ee]/25 bg-[#22d3ee]/10 px-2.5 py-0.5 text-xs font-medium text-[#22d3ee]">
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>New · Interactive Case Studies</span>
                </span>
                <h3 className="mt-3 text-xl font-medium tracking-tight text-white">
                  Real-World Breach Lab: {CYBER_CASES.length} Incident
                  Breakdowns
                </h3>
                <p className="mt-2 text-[15px] leading-[1.68] text-[#d4d4d8]">
                  Study real 2025–2026 incidents—from LiteLLM PyPI supply chain
                  attacks and Indian AI agent leaks to OAuth hijacks—test your
                  intuition, and jump straight into the exact defenses.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/cases"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
                >
                  <span>Open Breach Lab</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/cases?region=India"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.08]"
                >
                  <span>India Focus Cases</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
