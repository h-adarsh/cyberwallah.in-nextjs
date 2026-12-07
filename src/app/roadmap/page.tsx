import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock, Compass, ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "4-Phase Platform Roadmap",
  description:
    "How Cyberwallah (cyberwallah.in) grows from the A–Z Cybersecurity Dictionary into beginner study guides, student accounts, and interactive attack-defense labs.",
};

const PHASES = [
  {
    phase: "Phase 0",
    status: "Live Now",
    icon: CheckCircle2,
    title: "A–Z Cyber & Networking Studio + Interactive Diagrams",
    summary:
      "Remove terminology roadblocks while studying. Search 201 foundational terms from A to Z with plain English, exam definitions, real-world use cases, interactive diagrams, and flashcards.",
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
    <div className="mx-auto w-full px-4 pt-24 pb-10 sm:px-6 lg:px-8">
      <header className="mb-8 max-w-3xl">
        <span className="ray-badge inline-flex items-center border border-[#2f3031] px-2.5 py-1 text-[11px] font-medium tracking-[0.07em] text-[#9c9c9d] uppercase">
          cyberwallah.in · Product Vision
        </span>
        <h1 className="mt-3 text-3xl font-normal tracking-tight text-white sm:text-[42px] sm:leading-[1.12]">
          The Cyberwallah 4-Phase Roadmap
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#9c9c9d] sm:text-base">
          Building a full-fledged cybersecurity learning platform step by
          step—starting with the essentials students need right now.
        </p>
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
                  <span className="font-mono text-xs font-medium text-white">
                    {item.phase}
                  </span>
                </div>
                <span
                  className={`ray-badge px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                    isLive ? "text-[#59d499]" : "text-[#9c9c9d]"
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
