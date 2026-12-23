import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarClock, Scale, ShieldCheck } from "lucide-react";
import { DpdpaIllustration } from "@/components/DpdpaIllustration";
import {
  JsonLdScript,
  buildBreadcrumbJsonLd,
  buildLearningResourceJsonLd,
} from "@/components/JsonLd";
import { BreadcrumbBar } from "@/components/ui/BreadcrumbBar";
import { PrimaryCtaLink, SecondaryCtaLink } from "@/components/ui/Button";
import {
  DPDPA_DISCLAIMER,
  DPDPA_HERO_META,
  DPDPA_MODULES,
  DPDPA_PHASED_TIMELINE,
} from "@/data/dpdpa-basics";
import { EYEBROW_PILL, PAGE_CONTAINER, SURFACES } from "@/lib/ui-tokens";

export const metadata: Metadata = {
  title: "DPDPA Basics — India Data Privacy Act 2023 & Rules 2025",
  description:
    "Learn India's DPDP Act, 2023 and DPDP Rules, 2025 in plain English across 6 visual modules: characters (P-F-P-C), consent & rights, SDFs & cross-border transfers, breach clocks, Rule 6 security, and AI compliance.",
  alternates: {
    canonical: "https://cyberwallah.in/basics/dpdpa",
  },
  openGraph: {
    title: "DPDPA Basics — India Data Privacy Act 2023 & Rules 2025 | Cyberwallah",
    description:
      "Plain-English visual guide to India's DPDP Act 2023 & DPDP Rules 2025 with LAW vs. PRACTICE tags, diagrams, and exam traps.",
    url: "https://cyberwallah.in/basics/dpdpa",
    images: [
      {
        url: "/og/dpdpa/foundations-and-characters.jpg",
        width: 1200,
        height: 675,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DPDPA Basics — India Data Privacy Act 2023 & Rules 2025 | Cyberwallah",
    images: ["/og/dpdpa/foundations-and-characters.jpg"],
  },
};

export default function DpdpaBasicsPage() {
  const firstModule = DPDPA_MODULES[0];
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "Basics", url: "https://cyberwallah.in/basics" },
    { name: "DPDPA Basics", url: "https://cyberwallah.in/basics/dpdpa" },
  ]);
  const learningResourceJsonLd = buildLearningResourceJsonLd({
    name: DPDPA_HERO_META.title,
    description: DPDPA_HERO_META.subtitle,
    url: "https://cyberwallah.in/basics/dpdpa",
    imageUrl: "https://cyberwallah.in/og/dpdpa/foundations-and-characters.jpg",
    learningResourceType: "Course Module Collection",
  });

  return (
    <div className={`${PAGE_CONTAINER.hub} space-y-12`}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <JsonLdScript data={learningResourceJsonLd} />

      {/* Hero */}
      <header className="max-w-3xl">
        <BreadcrumbBar
          accentHover="amber"
          items={[
            { label: "Basics", href: "/basics" },
            { label: "DPDPA Basics" },
          ]}
        />

        <span className={`${EYEBROW_PILL.amber} mb-4`}>
          <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
          {DPDPA_HERO_META.badge}
        </span>

        <h1 className="mb-4 font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {DPDPA_HERO_META.title}
        </h1>

        <p className="mb-7 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          {DPDPA_HERO_META.subtitle}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {firstModule && (
            <PrimaryCtaLink href={`/basics/dpdpa/${firstModule.slug}`} accent="amber">
              Start Module 1
            </PrimaryCtaLink>
          )}
          <SecondaryCtaLink
            href="/standards/dpdp-act"
            leadingIcon={<Scale className="h-4 w-4 text-amber-300" aria-hidden="true" />}
          >
            Full Standard &amp; Readiness Checklist
          </SecondaryCtaLink>
        </div>
      </header>

      {/* Phased Enforcement Timeline (As of December 2026) */}
      <section
        aria-labelledby="dpdpa-timeline-heading"
        className={`${SURFACES.primaryCard} p-5 sm:p-6`}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CalendarClock
              className="h-4 w-4 text-amber-300"
              aria-hidden="true"
            />
            <h2
              id="dpdpa-timeline-heading"
              className="font-sans text-lg font-semibold text-white"
            >
              DPDP Act 2023 &amp; Rules 2025 Enforcement Timeline
            </h2>
          </div>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-sans text-[11px] font-semibold text-slate-300">
            Status as of Dec 2026
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {DPDPA_PHASED_TIMELINE.map((item) => (
            <div
              key={item.date}
              className={`${SURFACES.nestedCard} p-4`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-sans text-xs font-bold text-cyan-300">
                  {item.date}
                </span>
                <span
                  className={`rounded-md border px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wide ${
                    item.status === "Live Now"
                      ? "border-emerald-500/35 bg-emerald-500/15 text-emerald-300"
                      : item.status === "In Effect"
                        ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-300"
                        : "border-amber-400/35 bg-amber-500/10 text-amber-300"
                  }`}
                >
                  {item.status}
                </span>
              </div>
              <p className="mt-2 font-sans text-sm font-semibold text-white">
                {item.phase}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6 Module Grid */}
      <section aria-labelledby="dpdpa-modules-heading" className="space-y-6">
        <div className={`flex flex-wrap items-center justify-between gap-3 border-b ${SURFACES.divider} pb-4`}>
          <div>
            <h2
              id="dpdpa-modules-heading"
              className="font-sans text-xl font-semibold tracking-tight text-white sm:text-2xl"
            >
              6 Visual DPDPA Modules
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Statutory rules tagged LAW alongside practical security controls tagged PRACTICE.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-sans text-xs font-medium text-slate-300">
            <ShieldCheck
              className="h-3.5 w-3.5 text-amber-300"
              aria-hidden="true"
            />
            <span>6 Visual Modules</span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DPDPA_MODULES.map((mod) => (
            <Link
              key={mod.slug}
              href={`/basics/dpdpa/${mod.slug}`}
              className={`group flex flex-col justify-between ${SURFACES.primaryCard} p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-500/10`}
            >
              <div className="space-y-4">
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#070b14]">
                  <DpdpaIllustration
                    mod={mod}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="space-y-2 px-1">
                  <span className="inline-flex items-center rounded-md border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold uppercase tracking-[0.06em] text-amber-300">
                    {mod.badge}
                  </span>

                  <h3 className="font-sans text-lg font-semibold leading-snug text-white transition-colors group-hover:text-amber-300">
                    {mod.title}
                  </h3>

                  <p className="line-clamp-3 text-sm leading-relaxed text-slate-300">
                    {mod.cardSummary}
                  </p>
                </div>
              </div>

              <div className={`mt-5 flex items-center justify-between border-t ${SURFACES.divider} px-1 pt-3.5 font-sans text-sm font-semibold text-amber-300`}>
                <span className="inline-flex items-center gap-1.5">
                  <span>Start Module</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
                <span className="text-xs font-medium text-slate-400">
                  {mod.keyPoints.length} points
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <p className={`border-t ${SURFACES.divider} pt-5 text-center text-xs text-slate-400`}>
        {DPDPA_DISCLAIMER}
      </p>
    </div>
  );
}
