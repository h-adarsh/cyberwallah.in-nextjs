import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  GraduationCap,
  Layers,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { CyberwallahImage } from "@/components/CyberwallahImage";
import { HomeProductPreview } from "@/components/HomeProductPreview";
import { PrimaryCtaLink, SecondaryCtaLink } from "@/components/ui/Button";
import { ASVS_STATS } from "@/data/asvs";
import { ASVS_CRYPTO_TABLES } from "@/data/asvs-crypto";
import { CYBER_CASES } from "@/data/cases";
import { ALL_CURRICULUM_LESSONS, MODULE_1_LESSONS } from "@/data/curriculum";
import { DIAGRAM_LIST } from "@/data/diagrams";
import { DPDPA_MODULES } from "@/data/dpdpa-basics";
import { GLOSSARY_TERMS, getTermBySlug } from "@/data/glossary";
import { getImageDimensions } from "@/data/image-dimensions";
import { NETWORK_BEGINNER_SECTIONS, NETWORK_MODULE_1_SECTIONS } from "@/data/networks";
import {
  SECURITY_BEGINNER_SECTIONS,
  SECURITY_MODULE_1_SECTIONS,
} from "@/data/security-basics";
import { SECURITY_STANDARDS } from "@/data/standards";
import { EYEBROW_PILL, PAGE_CONTAINER, SURFACES } from "@/lib/ui-tokens";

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
  logo: "https://cyberwallah.in/logo-icon.png",
};

function findCryptoStatus(matchName: string, fallback: "A" | "L" | "D"): "A" | "L" | "D" {
  for (const table of ASVS_CRYPTO_TABLES) {
    const found = table.rows.find((row) =>
      row.name.toLowerCase().includes(matchName.toLowerCase()),
    );
    if (found) return found.status;
  }
  return fallback;
}

export default function HomePage() {
  const totalBasics =
    NETWORK_BEGINNER_SECTIONS.length +
    SECURITY_BEGINNER_SECTIONS.length +
    DPDPA_MODULES.length;
  const learnLessons = ALL_CURRICULUM_LESSONS.length;
  const caseCount = CYBER_CASES.length;
  const asvsCount = ASVS_STATS.totalRequirements;
  const termCount = GLOSSARY_TERMS.length;
  const diagramCount = DIAGRAM_LIST.length;
  const standardsCount = SECURITY_STANDARDS.length;

  const networkLesson1 = NETWORK_MODULE_1_SECTIONS[0];
  const securityLesson1 = SECURITY_MODULE_1_SECTIONS[0];
  const dpdpaModule1 = DPDPA_MODULES[0];
  const featuredCase = CYBER_CASES[0];

  const networkLesson1Dims = getImageDimensions(networkLesson1.image);
  const securityLesson1Dims = getImageDimensions(securityLesson1.image);
  const dpdpaModule1Dims = getImageDimensions(dpdpaModule1.image);
  const litellmStoryboardSrc =
    featuredCase.storyboardImage ?? "/images/cases/litellm-supply-chain-storyboard.webp";
  const litellmStoryboardDims = getImageDimensions(litellmStoryboardSrc);
  const learnHeroDims = getImageDimensions("/images/heroes/learn-hero.webp");
  const casesHeroDims = getImageDimensions("/images/heroes/cases-hero.webp");
  const flashcardTerm = getTermBySlug("bola-idor");
  const cleanPlainEnglish = (
    flashcardTerm?.plainEnglish ??
    "Changing an ID number in a URL or API call—like switching ?invoice=105 to ?invoice=106—and being able to view someone else's private invoice."
  ).replace(/`/g, "");

  const l1Pct = Math.round((ASVS_STATS.level1Count / asvsCount) * 100);
  const l2Pct = Math.round((ASVS_STATS.level2OnlyCount / asvsCount) * 100);
  const l3Pct = Math.max(100 - l1Pct - l2Pct, 0);

  const learningSteps = [
    {
      step: "01",
      name: "Visual Basics",
      stat: `${totalBasics} visual lessons`,
      summary: "Networking, Security & DPDPA fundamentals with pictures and memory tricks.",
      href: "/basics",
      cta: "Explore Basics",
    },
    {
      step: "02",
      name: "Deep-Dive & Diagrams",
      stat: `${learnLessons} lessons · ${diagramCount} diagrams`,
      summary: "Packet bytes, CIDR, ARP 3D, TLS handshakes, HTTP/2 & QUIC step by step.",
      href: "/learn",
      cta: "Explore Lessons",
    },
    {
      step: "03",
      name: "Real Breaches",
      stat: `${caseCount} case studies`,
      summary: "2024–2026 supply chain, AI agent, and OAuth incidents with interactive labs.",
      href: "/cases",
      cta: "Explore Cases",
    },
    {
      step: "04",
      name: "OWASP & ASVS v5.0",
      stat: `${asvsCount} verified controls`,
      summary: "Web, API, LLM, Mobile, CI/CD, Docker Top 10 & ASVS verification checklists.",
      href: "/owasp",
      cta: "Explore OWASP",
    },
    {
      step: "05",
      name: "Standards & Lookup",
      stat: `${standardsCount} frameworks · ${termCount} terms`,
      summary: "ISO 27001, SOC 2, DPDP Act comparisons plus A–Z flashcards & exam traps.",
      href: "/standards",
      cta: "Explore Standards",
    },
  ];

  return (
    <div className={`${PAGE_CONTAINER.hub} space-y-16 sm:space-y-20`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ORGANIZATION_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />

      {/* 1. Hero + Live Product Preview */}
      <section aria-labelledby="home-hero-heading" className="space-y-8 pt-2">
        <div className="mx-auto max-w-3xl text-center">
          <span
            className={`${EYEBROW_PILL.cyan} mb-4 max-w-full whitespace-nowrap px-2.5 text-[10px] sm:px-3 sm:text-[11px]`}
          >
            <span
              className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-cyan-400"
              aria-hidden="true"
            />
            <span className="sm:hidden">FREE · NO{"\u00A0"}LOGIN · PLAIN ENGLISH</span>
            <span className="hidden sm:inline">
              PLAIN-ENGLISH CYBERSECURITY · FREE &amp; NO{"\u00A0"}LOGIN
            </span>
          </span>

          <h1
            id="home-hero-heading"
            className="font-sans text-[clamp(1.85rem,7.8vw,2.25rem)] font-bold leading-[1.1] tracking-tight text-white text-balance sm:text-5xl lg:text-[3.25rem]"
          >
            Learn Cybersecurity
            <br />
            <span className="whitespace-nowrap bg-gradient-to-b from-[#67e8f9] via-[#93c5fd] to-white bg-clip-text text-transparent">
              Without the Jargon.
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl font-sans text-base leading-relaxed text-slate-300 sm:text-lg">
            In India, a <strong className="font-semibold text-white">wallah</strong>{" "}
            is a craftsperson who knows their trade inside out. Cyberwallah translates
            networking, OWASP risks, breach post-mortems, and privacy compliance into
            clear mental models built for students and future defenders.
          </p>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <PrimaryCtaLink
              href="/basics"
              accent="cyan"
              className="w-full sm:w-auto"
            >
              Start Visual Basics
            </PrimaryCtaLink>
            <SecondaryCtaLink
              href="/dictionary"
              leadingIcon={<BookOpen className="h-4 w-4 text-cyan-300" aria-hidden="true" />}
              className="w-full sm:w-auto"
            >
              Browse A–Z Dictionary
            </SecondaryCtaLink>
          </div>

          <div className="mx-auto mt-5 grid max-w-md grid-cols-2 gap-x-4 gap-y-1.5 text-center font-sans text-xs font-medium text-slate-400 sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-2.5 sm:gap-y-1 sm:text-sm">
            <span>
              <strong className="font-semibold text-white">{totalBasics}</strong> Visual Lessons
            </span>
            <span className="hidden text-slate-500 sm:inline" aria-hidden="true">·</span>
            <span>
              <strong className="font-semibold text-white">{learnLessons}</strong> Guided Lessons
            </span>
            <span className="hidden text-slate-500 sm:inline" aria-hidden="true">·</span>
            <span>
              <strong className="font-semibold text-white">{caseCount}</strong> Breach Cases
            </span>
            <span className="hidden text-slate-500 sm:inline" aria-hidden="true">·</span>
            <span>
              <strong className="font-semibold text-white">{asvsCount}</strong> Security Checks
            </span>
            <span className="hidden text-slate-500 sm:inline" aria-hidden="true">·</span>
            <span className="col-span-2 sm:col-span-1">
              <strong className="font-semibold text-white">{termCount}</strong> Dictionary Terms
            </span>
          </div>
        </div>

        <HomeProductPreview
          basicsTab={{
            image: networkLesson1.image,
            alt: networkLesson1.imageAlt,
            width: networkLesson1Dims.width,
            height: networkLesson1Dims.height,
            title: `${networkLesson1.number} ${networkLesson1.title} — Networking Basics`,
            caption: networkLesson1.cardSummary,
            href: `/basics/networks/${networkLesson1.slug}`,
          }}
          storyboardTab={{
            image: litellmStoryboardSrc,
            alt: `Visual breach storyboard for ${featuredCase.title}`,
            width: litellmStoryboardDims.width,
            height: litellmStoryboardDims.height,
            title: featuredCase.title,
            caption: featuredCase.impactExplained.headline,
            href: `/cases/${featuredCase.slug}`,
          }}
          flashcardTab={{
            category: flashcardTerm?.category ?? "Web Security",
            level: flashcardTerm?.level ?? "Beginner-Friendly",
            term: flashcardTerm?.term ?? "IDOR / BOLA (Insecure Direct Object Reference)",
            question:
              "Can changing a number in a web link show someone else's private account or invoice?",
            plainEnglish: cleanPlainEnglish,
            analogy:
              "Imagine a hotel handing you room key #105—if walking over and turning the handle opens room #106 too, the lock never checked who actually booked that room.",
            simpleDefense:
              "Always verify on the server that the signed-in account actually owns the requested record before returning it.",
            href: "/dictionary",
          }}
        />
      </section>

      {/* 2. Pick Your Path (3 Role Cards) */}
      <section aria-labelledby="pick-path-heading" className="space-y-6">
        <div className="max-w-2xl">
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Tailored Starting Points
          </p>
          <h2
            id="pick-path-heading"
            className="mt-1 font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Pick Your Path
          </h2>
          <p className="mt-2 font-sans text-sm leading-relaxed text-slate-400 sm:text-base">
            Jump straight into the format that fits what you are studying or building today.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Card 1: Starting From Zero */}
          <article
            className={`${SURFACES.primaryCard} flex flex-col p-6 transition-colors hover:border-cyan-400/40`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-300">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold text-cyan-300">
                {totalBasics} Visual Lessons
              </span>
            </div>

            <h3 className="mt-4 font-sans text-xl font-semibold text-white">
              Starting From Zero
            </h3>
            <p className="mt-2 font-sans text-sm leading-relaxed text-slate-300">
              Start with picture-first Networking, Security, and India DPDPA Basics—zero
              dense acronyms, clear memory tricks, and security takeaways on every page.
            </p>

            <div className="mt-auto pt-6">
              <PrimaryCtaLink href="/basics" accent="cyan" className="w-full">
                Start Basics
              </PrimaryCtaLink>
            </div>
          </article>

          {/* Card 2: Prepping for Exams & Interviews */}
          <article
            className={`${SURFACES.primaryCard} flex flex-col p-6 transition-colors hover:border-violet-400/45`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-300">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold text-indigo-300">
                {termCount} Terms &amp; Traps
              </span>
            </div>

            <h3 className="mt-4 font-sans text-xl font-semibold text-white">
              Prepping for Exams &amp; Interviews
            </h3>
            <p className="mt-2 font-sans text-sm leading-relaxed text-slate-300">
              Drill A–Z Dictionary definitions, built-in flashcards, real exam traps like{" "}
              <Link
                href="/dictionary/bola-idor"
                className="font-medium text-indigo-300 underline decoration-indigo-400/40 underline-offset-4 hover:text-white"
              >
                BOLA / IDOR
              </Link>
              , and all six OWASP Top 10 tracks.
            </p>

            <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row sm:flex-wrap sm:items-center">
              <PrimaryCtaLink
                href="/dictionary"
                accent="indigo"
                className="w-full whitespace-nowrap sm:w-auto sm:flex-1"
              >
                Explore Dictionary
              </PrimaryCtaLink>
              <Link
                href="/owasp"
                className="inline-flex min-h-[42px] w-full items-center justify-center whitespace-nowrap rounded-xl border border-white/10 bg-white/[0.04] px-3.5 font-sans text-xs font-semibold text-slate-200 transition hover:border-indigo-400/40 hover:text-white sm:w-auto"
              >
                OWASP Top 10
              </Link>
            </div>
          </article>

          {/* Card 3: Building & Auditing Apps */}
          <article
            className={`${SURFACES.primaryCard} flex flex-col p-6 transition-colors hover:border-amber-400/40`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-300">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold text-amber-300">
                {asvsCount} ASVS Controls
              </span>
            </div>

            <h3 className="mt-4 font-sans text-xl font-semibold text-white">
              Building &amp; Auditing Apps
            </h3>
            <p className="mt-2 font-sans text-sm leading-relaxed text-slate-300">
              Use OWASP ASVS v5.0 checklists, Appendix C Approved vs. Disallowed crypto
              tables, real breach post-mortems, and ISO 27001 / SOC 2 readiness profiles.
            </p>

            <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row sm:flex-wrap sm:items-center">
              <PrimaryCtaLink
                href="/owasp/asvs"
                accent="amber"
                className="w-full whitespace-nowrap sm:w-auto sm:flex-1"
              >
                Open ASVS v5.0
              </PrimaryCtaLink>
              <Link
                href="/cases"
                className="inline-flex min-h-[42px] w-full items-center justify-center whitespace-nowrap rounded-xl border border-white/10 bg-white/[0.04] px-3.5 font-sans text-xs font-semibold text-slate-200 transition hover:border-amber-400/40 hover:text-white sm:w-auto"
              >
                Breach Lab
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* 3. Inside Cyberwallah Visual Strip */}
      <section aria-labelledby="visual-strip-heading" className="space-y-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
              Inside Cyberwallah
            </p>
            <h2
              id="visual-strip-heading"
              className="mt-1 font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              See How Complex Topics Click Visually
            </h2>
          </div>

          <Link
            href="/basics"
            className="inline-flex min-h-[40px] w-fit items-center gap-1.5 font-sans text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
          >
            <span>View All Visual Tracks</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <Link
            href={`/basics/security/${securityLesson1.slug}`}
            className={`${SURFACES.primaryCardHover} group flex flex-col p-4`}
          >
            <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b101b]">
              <CyberwallahImage
                src={securityLesson1.image}
                alt={securityLesson1.imageAlt}
                width={securityLesson1Dims.width}
                height={securityLesson1Dims.height}
                loading="lazy"
                decoding="async"
                fallbackIcon="shield"
                compact
                className="h-full w-full object-contain"
              />
            </div>
            <div className="mt-4 flex flex-1 flex-col justify-between px-1">
              <div>
                <span className="inline-flex rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                  Security Basics
                </span>
                <h3 className="mt-2 font-sans text-base font-semibold text-white group-hover:text-indigo-300">
                  {securityLesson1.number} — {securityLesson1.title}
                </h3>
              </div>
              <span className="mt-3 inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-indigo-300">
                <span>Open Visual Lesson</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>

          <Link
            href="/basics/dpdpa/foundations-and-characters"
            className={`${SURFACES.primaryCardHover} group flex flex-col p-4`}
          >
            <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b101b]">
              <CyberwallahImage
                src="/images/dpdpa/foundations-and-characters.webp"
                alt={dpdpaModule1.imageAlt}
                width={dpdpaModule1Dims.width}
                height={dpdpaModule1Dims.height}
                loading="lazy"
                decoding="async"
                fallbackIcon="file"
                compact
                className="h-full w-full object-contain"
              />
            </div>
            <div className="mt-4 flex flex-1 flex-col justify-between px-1">
              <div>
                <span className="inline-flex rounded-md border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                  DPDPA Basics
                </span>
                <h3 className="mt-2 font-sans text-base font-semibold text-white group-hover:text-amber-300">
                  Module {dpdpaModule1.number} — {dpdpaModule1.title}
                </h3>
              </div>
              <span className="mt-3 inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-amber-300">
                <span>Open DPDPA Module</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>

          <Link
            href={`/cases/${featuredCase.slug}`}
            className={`${SURFACES.primaryCardHover} group flex flex-col p-4`}
          >
            <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b101b]">
              <CyberwallahImage
                src={litellmStoryboardSrc}
                alt={`Visual breach storyboard for ${featuredCase.title}`}
                width={litellmStoryboardDims.width}
                height={litellmStoryboardDims.height}
                loading="lazy"
                decoding="async"
                fallbackIcon="alert"
                compact
                className="h-full w-full object-contain"
              />
            </div>
            <div className="mt-4 flex flex-1 flex-col justify-between px-1">
              <div>
                <span className="inline-flex rounded-md border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                  Breach Lab Storyboard
                </span>
                <h3 className="mt-2 font-sans text-base font-semibold text-white group-hover:text-cyan-300">
                  {featuredCase.title}
                </h3>
              </div>
              <span className="mt-3 inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-cyan-300">
                <span>Read Post-Mortem</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 4. 5-Step Learning Path */}
      <section aria-labelledby="learning-path-heading" className="space-y-6">
        <div className="max-w-2xl">
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Recommended Sequence
          </p>
          <h2
            id="learning-path-heading"
            className="mt-1 font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Your 5-Step Learning Path
          </h2>
          <p className="mt-2 font-sans text-sm leading-relaxed text-slate-400 sm:text-base">
            Progress from beginner-friendly mental models to hands-on protocol labs, real incidents, and compliance audits.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5">
          {learningSteps.map((step) => (
            <Link
              key={step.step}
              href={step.href}
              className={`${SURFACES.primaryCardHover} group flex flex-col justify-between p-4 sm:p-5`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md border border-cyan-500/25 bg-cyan-500/10 px-2 py-0.5 font-sans text-xs font-bold text-cyan-300">
                    {step.step}
                  </span>
                  <span className="font-sans text-[11px] font-medium text-slate-400">
                    {step.stat}
                  </span>
                </div>
                <h3 className="mt-2.5 font-sans text-base font-semibold text-white group-hover:text-cyan-300 sm:mt-3">
                  {step.name}
                </h3>
                <p className="mt-1 font-sans text-xs leading-relaxed text-slate-400 sm:mt-1.5 sm:text-sm">
                  {step.summary}
                </p>
              </div>
              <span className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 font-sans text-xs font-semibold text-cyan-300 group-hover:text-white sm:mt-5">
                <span>{step.cta}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Three Visual Deep-Dive Spotlight Cards */}
      <section aria-labelledby="spotlights-heading" className="space-y-6">
        <div className="max-w-2xl">
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Featured Tracks &amp; Labs
          </p>
          <h2
            id="spotlights-heading"
            className="mt-1 font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Deep-Dive When You Are Ready
          </h2>
        </div>

        <div className="space-y-6">
          {/* Spotlight 1: Guided Learning Path */}
          <div className={`${SURFACES.primaryCard} p-5 sm:p-8`}>
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="space-y-4 lg:col-span-6">
                <span className={`${EYEBROW_PILL.cyan} max-w-full whitespace-nowrap px-2.5 text-[10px] sm:px-3 sm:text-[11px]`}>
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" aria-hidden="true" />
                  <span>Interactive Curriculum · 2 Modules</span>
                </span>
                <h3 className="font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Guided Learning Path: {learnLessons} Networking &amp; Protocol Lessons
                </h3>
                <p className="font-sans text-sm leading-relaxed text-slate-300 sm:text-base">
                  Trace a browser request from fetch() down to Wi-Fi bits, master CIDR
                  subnets, 3D ARP, NAT routing, TCP flow/congestion control, Wireshark
                  captures, DNS records, HTTP/2 binary frames, and QUIC.
                </p>
                <div className="flex flex-col items-stretch gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                  <PrimaryCtaLink
                    href={`/learn/${MODULE_1_LESSONS[0].slug}`}
                    className="w-full sm:w-auto"
                  >
                    Start Lesson 1.1
                  </PrimaryCtaLink>
                  <SecondaryCtaLink href="/learn" className="w-full sm:w-auto">
                    Explore Syllabus
                  </SecondaryCtaLink>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#070b14] shadow-xl shadow-black/40">
                  <CyberwallahImage
                    src="/images/heroes/learn-hero.webp"
                    alt="Isometric students tracing network layers, DNS, and HTTP/2 packet paths"
                    width={learnHeroDims.width}
                    height={learnHeroDims.height}
                    loading="lazy"
                    decoding="async"
                    fallbackIcon="network"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Spotlight 2: Real-World Breach Lab */}
          <div className={`${SURFACES.primaryCard} p-5 sm:p-8`}>
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="space-y-4 lg:col-span-6">
                <span className={`${EYEBROW_PILL.indigo} max-w-full whitespace-nowrap px-2.5 text-[10px] sm:px-3 sm:text-[11px]`}>
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" aria-hidden="true" />
                  <span>Visual Storyboards &amp; Flaw Labs</span>
                </span>
                <h3 className="font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Real-World Breach Lab: {caseCount} Incident Breakdowns
                </h3>
                <p className="font-sans text-sm leading-relaxed text-slate-300 sm:text-base">
                  Inspect real 2025–2026 compromises—from LiteLLM PyPI supply chain
                  attacks and Indian AI agent leaks to OAuth hijacks—with interactive
                  kill-chain diagrams and spot-the-flaw labs.
                </p>
                <div className="flex flex-col items-stretch gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                  <PrimaryCtaLink
                    href="/cases"
                    accent="indigo"
                    className="w-full sm:w-auto"
                  >
                    Open Breach Lab
                  </PrimaryCtaLink>
                  <SecondaryCtaLink
                    href="/cases?region=India"
                    className="w-full sm:w-auto"
                  >
                    India Focus Cases
                  </SecondaryCtaLink>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#070b14] shadow-xl shadow-black/40">
                  <CyberwallahImage
                    src="/images/heroes/cases-hero.webp"
                    alt="Detective investigation board showing cyber incident clues, servers, and attack timelines"
                    width={casesHeroDims.width}
                    height={casesHeroDims.height}
                    loading="lazy"
                    decoding="async"
                    fallbackIcon="alert"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Spotlight 3: OWASP ASVS v5.0.0 & Appendix C Crypto */}
          <div className={`${SURFACES.primaryCard} p-5 sm:p-8`}>
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="space-y-4 lg:col-span-6">
                <span className={`${EYEBROW_PILL.amber} max-w-full whitespace-nowrap px-2.5 text-[10px] sm:px-3 sm:text-[11px]`}>
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" aria-hidden="true" />
                  <span>Verification Standard · May 2025</span>
                </span>
                <h3 className="font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  OWASP ASVS v5.0.0 ({asvsCount} Controls &amp; Appendix C Crypto Table)
                </h3>
                <p className="font-sans text-sm leading-relaxed text-slate-300 sm:text-base">
                  Audit apps cleanly across all {ASVS_STATS.totalChapters} chapters and{" "}
                  {ASVS_STATS.totalSections} sections with L1/L2/L3 filters, app-type
                  presets, and Approved vs. Legacy vs. Disallowed cryptography standards.
                </p>
                <div className="flex flex-col items-stretch gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                  <PrimaryCtaLink
                    href="/owasp/asvs"
                    accent="amber"
                    className="w-full sm:w-auto"
                  >
                    Open ASVS v5.0
                  </PrimaryCtaLink>
                  <SecondaryCtaLink
                    href="/owasp/asvs/crypto"
                    className="w-full sm:w-auto"
                  >
                    Crypto Cheat Table
                  </SecondaryCtaLink>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className={`${SURFACES.nestedCard} space-y-5 p-4 sm:p-6`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
                      <Layers className="h-4 w-4" aria-hidden="true" />
                      <span>ASVS v5.0.0 Control Split</span>
                    </div>
                    <span className="font-sans text-xs font-semibold text-white">
                      {asvsCount} Total Controls
                    </span>
                  </div>

                  {/* Proportional L1 / L2 / L3 bar */}
                  <div className="space-y-2.5">
                    <div
                      role="img"
                      aria-label={`ASVS v5.0 distribution: ${ASVS_STATS.level1Count} L1, ${ASVS_STATS.level2OnlyCount} L2, ${ASVS_STATS.level3OnlyCount} L3`}
                      className="flex h-3 w-full overflow-hidden rounded-full bg-white/[0.06]"
                    >
                      <div
                        className="bg-emerald-400"
                        style={{ width: `${l1Pct}%` }}
                      />
                      <div
                        className="bg-cyan-400"
                        style={{ width: `${l2Pct}%` }}
                      />
                      <div
                        className="bg-violet-400"
                        style={{ width: `${l3Pct}%` }}
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-1 font-sans text-xs">
                      <div className="rounded-lg border border-emerald-400/25 bg-emerald-500/10 p-2.5">
                        <p className="font-bold text-emerald-300">
                          {ASVS_STATS.level1Count}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-300">L1 Starter</p>
                      </div>
                      <div className="rounded-lg border border-cyan-400/25 bg-cyan-500/10 p-2.5">
                        <p className="font-bold text-cyan-300">
                          +{ASVS_STATS.level2OnlyCount}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-300">L2 Standard</p>
                      </div>
                      <div className="rounded-lg border border-violet-400/25 bg-violet-500/10 p-2.5">
                        <p className="font-bold text-violet-300">
                          +{ASVS_STATS.level3OnlyCount}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-300">L3 High</p>
                      </div>
                    </div>
                  </div>

                  <div className={`border-t ${SURFACES.divider} pt-4`}>
                    <p className="font-sans text-xs font-semibold text-slate-300">
                      Appendix C Quick Check
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5 sm:gap-2">
                      <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/35 bg-emerald-500/12 px-2 py-1 font-mono text-[10.5px] font-semibold whitespace-nowrap text-emerald-300 sm:gap-1.5 sm:px-2.5 sm:text-xs">
                        <span>AES-256-GCM</span>
                        <span className="font-sans text-[10px]">
                          ({findCryptoStatus("gcm", "A")})
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/35 bg-emerald-500/12 px-2 py-1 font-mono text-[10.5px] font-semibold whitespace-nowrap text-emerald-300 sm:gap-1.5 sm:px-2.5 sm:text-xs">
                        <span>argon2id</span>
                        <span className="font-sans text-[10px]">
                          ({findCryptoStatus("argon2id", "A")})
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg border border-rose-400/35 bg-rose-500/12 px-2 py-1 font-mono text-[10.5px] font-semibold whitespace-nowrap text-rose-300 sm:gap-1.5 sm:px-2.5 sm:text-xs">
                        <span>MD5</span>
                        <span className="font-sans text-[10px]">
                          ({findCryptoStatus("crc / md4 / md5", "D")})
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5b. Security Uncovered Spotlight */}
      <section
        aria-labelledby="home-uncovered-heading"
        className={`${SURFACES.primaryCard} p-5 sm:p-6`}
      >
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <span className={EYEBROW_PILL.cyan}>
              <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
              New · Security Uncovered
            </span>
            <h2
              id="home-uncovered-heading"
              className="font-sans text-2xl font-bold tracking-tight text-white"
            >
              How Security Works Behind the Scenes
            </h2>
            <p className="font-sans text-sm leading-relaxed text-slate-300">
              Step interactively through 6 real-world architectures—from UPI payments, WAFs, and AI
              agents to OAuth 2.0 tokens, phishing defense, and SOC alert response.
            </p>
          </div>

          <PrimaryCtaLink href="/security-uncovered" className="shrink-0">
            Explore Security Uncovered
          </PrimaryCtaLink>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            {
              badge: "Everyday Tech",
              title: "How UPI Securely Processes a Payment",
              href: "/security-uncovered/how-upi-works",
            },
            {
              badge: "Security Tools",
              title: "How a WAF Protects a Web App",
              href: "/security-uncovered/how-waf-works",
            },
            {
              badge: "Modern Tech",
              title: "How AI Agents & MCP Access Tools Safely",
              href: "/security-uncovered/how-ai-agents-work",
            },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${SURFACES.nestedCard} group flex min-h-[44px] flex-col justify-between p-4 transition hover:border-cyan-400/50`}
            >
              <span className="font-sans text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                {item.badge}
              </span>
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <span className="font-sans text-sm font-semibold text-white transition group-hover:text-cyan-300">
                  {item.title}
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-cyan-300"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5c. Compact Guided Roadmaps Callout */}
      <section
        aria-labelledby="home-roadmaps-heading"
        className={`${SURFACES.primaryCard} flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6`}
      >
        <div className="min-w-0 space-y-1">
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Guided Playlists · 4 Tracks
          </p>
          <h2
            id="home-roadmaps-heading"
            className="font-sans text-lg font-bold tracking-tight text-white sm:text-xl"
          >
            Not sure where to start? Pick a roadmap based on what you know.
          </h2>
          <p className="font-sans text-xs leading-relaxed text-slate-300 sm:text-sm">
            Complete Beginner, Web Developer, IT &amp; Networking, or AI &amp; LLM
            Builders—with progress tracking and phase quizzes.
          </p>
        </div>

        <Link
          href="/roadmaps"
          className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/12 px-4 py-2 font-sans text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
        >
          <span>Explore Roadmaps</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>

      {/* 6. Slim Trust & Credibility Bar */}
      <section
        id="about"
        aria-label="About Cyberwallah and open access pledge"
        className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#0b101b]/70 p-5 sm:p-6"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col items-start gap-2.5 font-sans text-sm font-semibold text-white sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-2">
            <span className="inline-flex items-start gap-2 sm:items-center">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400 sm:mt-0"
                aria-hidden="true"
              />
              <span>Free &amp; Open Access</span>
            </span>
            <span className="hidden text-slate-500 sm:inline" aria-hidden="true">·</span>
            <span className="inline-flex items-start gap-2 sm:items-center">
              <Scale
                className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300 sm:mt-0"
                aria-hidden="true"
              />
              <span>Zero Logins or Tracking Cookies</span>
            </span>
            <span className="hidden text-slate-500 sm:inline" aria-hidden="true">·</span>
            <span className="inline-flex items-start gap-2 sm:items-center">
              <ShieldAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-300 sm:mt-0"
                aria-hidden="true"
              />
              <span>CC BY-SA 4.0 &amp; Official OWASP / ISO / DPDPA References</span>
            </span>
          </div>

          <p className="font-sans text-xs leading-relaxed text-slate-400 sm:text-sm">
            Maintained for students, exam prep, and aspiring security engineers.
          </p>
        </div>
      </section>
    </div>
  );
}
