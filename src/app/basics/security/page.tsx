import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, ShieldCheck } from "lucide-react";
import {
  JsonLdScript,
  buildBreadcrumbJsonLd,
  buildLearningResourceJsonLd,
} from "@/components/JsonLd";
import { SecurityIllustration } from "@/components/SecurityIllustration";
import { BreadcrumbBar } from "@/components/ui/BreadcrumbBar";
import { PrimaryCtaLink, SecondaryCtaLink } from "@/components/ui/Button";
import {
  SECURITY_HERO_META,
  SECURITY_MODULES,
  SECURITY_MODULE_1_SECTIONS,
} from "@/data/security-basics";
import { EYEBROW_PILL, PAGE_CONTAINER, SURFACES } from "@/lib/ui-tokens";

export const metadata: Metadata = {
  title: "Security Basics for Beginners — Cybersecurity Foundations | Cyberwallah",
  description:
    "Learn cybersecurity foundations in plain English: the CIA Triad, Encoding vs. Hashing vs. Encryption, Phishing & Social Engineering, Malware Types, AuthN vs. AuthZ, and CWE/CVE/CVSS.",
  alternates: {
    canonical: "https://cyberwallah.in/basics/security",
  },
  openGraph: {
    title: "Security Basics for Beginners — Cybersecurity Foundations | Cyberwallah",
    description:
      "Learn cybersecurity foundations in plain English across 18 visual lessons and 3 modules.",
    url: "https://cyberwallah.in/basics/security",
    images: [{ url: "/og/security-basics/cia-triad.jpg", width: 1200, height: 675 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Security Basics for Beginners — Cybersecurity Foundations | Cyberwallah",
    images: ["/og/security-basics/cia-triad.jpg"],
  },
};

export default function SecurityBasicsPage() {
  const firstSection = SECURITY_MODULE_1_SECTIONS[0];
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "Basics", url: "https://cyberwallah.in/basics" },
    { name: "Security Basics", url: "https://cyberwallah.in/basics/security" },
  ]);
  const learningResourceJsonLd = buildLearningResourceJsonLd({
    name: SECURITY_HERO_META.title,
    description: SECURITY_HERO_META.subtitle,
    url: "https://cyberwallah.in/basics/security",
    imageUrl: "https://cyberwallah.in/og/security-basics/cia-triad.jpg",
    learningResourceType: "Course Module Collection",
  });

  return (
    <div className={`${PAGE_CONTAINER.hub} space-y-14`}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <JsonLdScript data={learningResourceJsonLd} />
      {/* Hero */}
      <header className="max-w-3xl">
        <BreadcrumbBar
          accentHover="indigo"
          items={[
            { label: "Basics", href: "/basics" },
            { label: "Security Basics" },
          ]}
        />

        <span className={`${EYEBROW_PILL.indigo} mb-4`}>
          <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
          {SECURITY_HERO_META.badge}
        </span>

        <h1 className="mb-4 font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {SECURITY_HERO_META.title}
        </h1>

        <p className="mb-7 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          {SECURITY_HERO_META.subtitle}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {firstSection && (
            <PrimaryCtaLink href={`/basics/security/${firstSection.slug}`} accent="indigo">
              Start Section 1.1
            </PrimaryCtaLink>
          )}
          <SecondaryCtaLink
            href="/basics/networks"
            leadingIcon={<Compass className="h-4 w-4 text-cyan-300" aria-hidden="true" />}
          >
            Explore Networking Basics
          </SecondaryCtaLink>
        </div>
      </header>

      {/* Module 1 Cards */}
      <div className="space-y-14">
        {SECURITY_MODULES.map((mod) => (
          <section
            key={mod.id}
            id={mod.id}
            aria-labelledby={`security-${mod.id}-heading`}
            className="space-y-6"
          >
            <div className={`flex flex-wrap items-center justify-between gap-3 border-b ${SURFACES.divider} pb-4`}>
              <div>
                <h2
                  id={`security-${mod.id}-heading`}
                  className="font-sans text-xl font-semibold tracking-tight text-white sm:text-2xl"
                >
                  {mod.title}
                </h2>
                <p className="mt-1 text-sm text-slate-400">{mod.subtitle}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-sans text-xs font-medium text-slate-300">
                <ShieldCheck
                  className="h-3.5 w-3.5 text-indigo-300"
                  aria-hidden="true"
                />
                <span>{mod.lessonBadge}</span>
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {mod.sections.map((section) => (
                <Link
                  key={section.slug}
                  href={`/basics/security/${section.slug}`}
                  className={`group flex flex-col justify-between ${SURFACES.primaryCard} p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/45 hover:shadow-lg hover:shadow-violet-500/15`}
                >
                  <div className="space-y-4">
                    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#070b14]">
                      <SecurityIllustration
                        section={section}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="space-y-2 px-1">
                      <span className="inline-flex items-center rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold uppercase tracking-[0.06em] text-indigo-300">
                        {section.badge}
                      </span>

                      <h3 className="font-sans text-lg font-semibold leading-snug text-white transition-colors group-hover:text-indigo-300">
                        {section.title}
                      </h3>

                      <p className="line-clamp-3 text-sm leading-relaxed text-slate-300">
                        {section.cardSummary}
                      </p>
                    </div>
                  </div>

                  <div className={`mt-5 flex items-center justify-between border-t ${SURFACES.divider} px-1 pt-3.5 font-sans text-sm font-semibold text-indigo-300`}>
                    <span className="inline-flex items-center gap-1.5">
                      <span>Start Lesson</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-slate-400">
                      {section.steps.length} steps
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
