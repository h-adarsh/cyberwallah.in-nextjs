import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Clock, Compass, ShieldAlert } from "lucide-react";
import { GLOSSARY_TERMS } from "@/data/glossary";

export const metadata: Metadata = {
  title: "4-Phase Platform Roadmap",
  description:
    "How Cyberwallah (cyberwallah.in) grows from the A–Z Cybersecurity Dictionary into beginner study guides, student accounts, and interactive attack-defense labs.",
  alternates: {
    canonical: "https://cyberwallah.in/roadmap",
  },
  openGraph: {
    title: "4-Phase Platform Roadmap",
    description:
      "How Cyberwallah grows across visual basics, interactive labs, and real-world breach post-mortems.",
    url: "https://cyberwallah.in/roadmap",
    images: [{ url: "/og/heroes/roadmap-hero.jpg", width: 1200, height: 675 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "4-Phase Platform Roadmap",
    images: ["/og/heroes/roadmap-hero.jpg"],
  },
};

const PHASES = [
  {
    phase: "Phase 0",
    status: "Live Now",
    icon: CheckCircle2,
    title: "A–Z Cyber & Networking Studio + Interactive Diagrams",
    summary:
      `Remove terminology roadblocks while studying. Search ${GLOSSARY_TERMS.length} foundational terms from A to Z with plain English, exam definitions, real-world use cases, interactive diagrams, and flashcards.`,
    deliverables: [
      "Complete A–Z coverage across Web, API, LLM/AI, Mobile, Thick & Thin Clients, Network & Cloud",
      "15 interactive step-by-step protocol & security architecture diagrams",
      "Flashcard revision deck, Compare Exam Traps, and SEO term pages (/dictionary/[slug])",
      "Accessible Sign-In UI preview ready for Phase 2 authentication",
    ],
  },
  {
    phase: "Phase 1",
    status: "Up Next",
    icon: Compass,
    title: "Structured Study Materials & College Exam Docs",
    summary:
      "Beginner-friendly study tracks organized for both university semester syllabi and hands-on foundations.",
    deliverables: [
      "Module-by-module notes (Networking Basics, OSI/TCP-IP, Cryptography, OWASP Top 10)",
      "Printable comparison cheat sheets and semester quick-notes",
      "Inline dictionary popovers inside every study guide",
    ],
  },
  {
    phase: "Phase 2",
    status: "Planned",
    icon: Clock,
    title: "Student Accounts, Bookmarks & Cloud Progress Sync",
    summary:
      "Connect the Sign-In flow to a real auth backend so students sync mastered terms and revision decks across devices.",
    deliverables: [
      "Email + Google Sign-In with secure session cookies",
      "Custom exam bookmark decks and semester study streaks",
      "Timed mock quizzes built from the A–Z glossary",
    ],
  },
  {
    phase: "Phase 3",
    status: "Planned",
    icon: ShieldAlert,
    title: "How Cyber Attacks & Security Controls Work",
    summary:
      "Deep interactive breakdowns showing attack mechanics paired directly with the engineering controls that stop them.",
    deliverables: [
      "Side-by-side Attack vs Defense walkthroughs (SQLi, XSS, CSRF, MITM, Prompt Injection)",
      "Safe log-reading & phishing-header spotting exercises",
      "Career & certification prep tracks (SOC Analyst, Security+, AppSec)",
    ],
  },
];

export default function RoadmapPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-6 pb-16 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-400"
      >
        <Link href="/" className="transition-colors hover:text-cyan-300">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-white">Roadmap</span>
      </nav>

      <header className="mb-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="mb-4 inline-flex items-center rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
            cyberwallah.in · Product Vision
          </span>
          <h1 className="mb-4 font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl">
            The Cyberwallah 4-Phase Roadmap
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Building a full-fledged cybersecurity learning platform step by
            step—starting with the essentials students need right now.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0b101b] shadow-2xl shadow-cyan-500/10 lg:ml-auto lg:max-w-lg">
            <Image
              src="/images/heroes/roadmap-hero.webp"
              alt="Floating isometric stepping stones path leading from beginner laptop and Wi-Fi router through security lock to summit flag"
              width={2688}
              height={1512}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </header>

      <div className="grid gap-5 lg:grid-cols-2">
        {PHASES.map((item) => {
          const Icon = item.icon;
          const isLive = item.status === "Live Now";
          return (
            <section
              key={item.phase}
              className="ray-card p-6"
              style={
                isLive
                  ? {
                      boxShadow:
                        "rgba(255,255,255,0.06) 0px 1px 0px 0px inset, rgba(255,61,139,0.4) 0px 0px 0px 1px, rgba(0,0,0,0.3) 0px -1px 0px 0px inset",
                    }
                  : undefined
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111214] ring-1 ring-[#242527]">
                    <Icon
                      className={`h-4 w-4 ${
                        isLive ? "text-[#59d499]" : "text-[#22d3ee]"
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="font-sans text-[11px] font-semibold tracking-wide text-white">
                    {item.phase}
                  </span>
                </div>
                <span
                  className={`ray-badge px-2.5 py-0.5 font-sans text-[11px] font-semibold tracking-wide ${
                    isLive ? "text-[#59d499]" : "text-slate-400"
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <h2 className="mt-4 text-lg font-medium text-white">
                {item.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#9c9c9d]">
                {item.summary}
              </p>

              <ul className="mt-4 space-y-1.5 text-sm text-[#e6e6e6]">
                {item.deliverables.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="text-[#ff3d8b]">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/dictionary"
          className="ray-btn-mist inline-flex min-h-[42px] items-center px-5 py-2 text-[13px]"
        >
          Explore A–Z Dictionary
        </Link>
        <Link
          href="/feedback"
          className="ray-btn-dark inline-flex min-h-[42px] items-center px-5 py-2 text-[13px]"
        >
          Share Feedback
        </Link>
      </div>
    </div>
  );
}
