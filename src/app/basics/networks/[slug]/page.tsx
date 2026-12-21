import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Lightbulb,
  ShieldAlert,
} from "lucide-react";
import {
  JsonLdScript,
  buildBreadcrumbJsonLd,
  buildLearningResourceJsonLd,
} from "@/components/JsonLd";
import { NetworkIllustration } from "@/components/NetworkIllustration";
import { toOgImagePath } from "@/data/image-dimensions";
import {
  NETWORK_BEGINNER_SECTIONS,
  getNetworkSectionBySlug,
} from "@/data/networks";

export const dynamicParams = false;

export function generateStaticParams() {
  return NETWORK_BEGINNER_SECTIONS.map((section) => ({
    slug: section.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const section = getNetworkSectionBySlug(slug);
  if (!section) {
    return { title: "Section Not Found" };
  }
  const ogImage = toOgImagePath(section.image);
  return {
    title: `${section.number} ${section.title} — Networks for Beginners`,
    description: section.intro,
    alternates: {
      canonical: `https://cyberwallah.in/basics/networks/${section.slug}`,
    },
    openGraph: {
      title: `${section.number} ${section.title} — Networks for Beginners`,
      description: section.intro,
      url: `https://cyberwallah.in/basics/networks/${section.slug}`,
      images: [{ url: ogImage, width: 1200, height: 675, alt: section.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${section.number} ${section.title} — Networks for Beginners`,
      description: section.intro,
      images: [ogImage],
    },
  };
}

export default async function NetworkSectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = NETWORK_BEGINNER_SECTIONS.findIndex(
    (item) => item.slug === slug,
  );
  if (currentIndex === -1) {
    notFound();
  }

  const section = NETWORK_BEGINNER_SECTIONS[currentIndex];
  const prevSection =
    currentIndex > 0 ? NETWORK_BEGINNER_SECTIONS[currentIndex - 1] : null;
  const nextSection =
    currentIndex < NETWORK_BEGINNER_SECTIONS.length - 1
      ? NETWORK_BEGINNER_SECTIONS[currentIndex + 1]
      : null;

  const isEnteringNextModule =
    Boolean(nextSection) && nextSection?.module !== section.module;

  const lessonUrl = `https://cyberwallah.in/basics/networks/${section.slug}`;
  const ogImageUrl = `https://cyberwallah.in${toOgImagePath(section.image)}`;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "Basics", url: "https://cyberwallah.in/basics" },
    { name: "Networking Basics", url: "https://cyberwallah.in/basics/networks" },
    { name: `Module ${section.module} · Section ${section.number}`, url: lessonUrl },
  ]);
  const learningResourceJsonLd = buildLearningResourceJsonLd({
    name: `${section.number} — ${section.title}`,
    description: section.intro,
    url: lessonUrl,
    imageUrl: ogImageUrl,
  });

  return (
    <article className="mx-auto w-full max-w-5xl space-y-8 px-4 pt-8 pb-20 sm:px-6 lg:px-8">
      <JsonLdScript data={breadcrumbJsonLd} />
      <JsonLdScript data={learningResourceJsonLd} />
      {/* 1. Breadcrumb + Title + Short Intro */}
      <header>
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-400"
        >
          <Link href="/" className="transition-colors hover:text-cyan-300">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/basics" className="transition-colors hover:text-cyan-300">
            Basics
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/basics/networks" className="transition-colors hover:text-cyan-300">
            Networking Basics
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-white">
            Module {section.module} · Section {section.number}
          </span>
        </nav>

        <span className="mb-4 inline-flex items-center rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
          {section.badge}
        </span>

        <h1 className="mb-4 font-sans text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
          {section.number} — {section.title}
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          {section.intro}
        </p>
      </header>

        {/* 2. Rounded Hero Illustration Container */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b101b] shadow-2xl shadow-black/40">
          <NetworkIllustration
            section={section}
            priority
            zoomable
            caption={`${section.number} — ${section.title}`}
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>

        {/* 3. Step-by-Step Cards */}
        <section aria-labelledby="steps-heading" className="space-y-4">
          <h2
            id="steps-heading"
            className="font-sans text-lg font-semibold tracking-tight text-white sm:text-xl"
          >
            Step-by-Step Breakdown
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {section.steps.map((step) => (
              <div
                key={step.stepNumber}
                className={`rounded-2xl border border-white/10 bg-[#0b101b]/75 p-5 backdrop-blur-xl ${section.steps.length === 5 && step.stepNumber === 5
                  ? "sm:col-span-2"
                  : ""
                  }`}
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#22d3ee]/35 bg-[#22d3ee]/10 font-sans text-xs font-semibold text-[#67e8f9]">
                    {step.stepNumber}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-sans text-base font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-[1.7] text-slate-300">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Memory Trick (Mnemonic) Callout */}
        {section.mnemonic && (
          <section
            aria-labelledby="mnemonic-heading"
            className="rounded-2xl border border-amber-400/20 border-l-4 border-l-amber-400/70 bg-amber-500/[0.04] p-5 backdrop-blur-xl"
          >
            <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.07em] text-amber-300">
              <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
              <h2 id="mnemonic-heading">
                Memory Trick · {section.mnemonic.title}
              </h2>
            </div>
            <p className="mt-2 font-sans text-base font-semibold text-white">
              {section.mnemonic.phrase}
            </p>
            <p className="mt-1.5 text-sm leading-[1.7] text-slate-300">
              {section.mnemonic.breakdown}
            </p>
          </section>
        )}

        {/* 4. Highlighted Security Callout + Bottom Navigation Bar */}
        <section
          aria-labelledby="security-callout-heading"
          className="rounded-2xl border border-[#22d3ee]/30 bg-gradient-to-br from-[#22d3ee]/[0.09] via-[#0b101b]/90 to-[#6366f1]/[0.12] p-6 backdrop-blur-xl"
        >
          <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.07em] text-[#67e8f9]">
            <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
            <h2 id="security-callout-heading">
              Why This Matters for Cybersecurity
            </h2>
          </div>
          <p className="mt-2.5 text-base leading-[1.7] text-slate-100">
            {section.securityTakeaway}
          </p>
        </section>

        {/* Bottom Navigation Bar */}
        <nav
          aria-label="Section navigation"
          className="space-y-4 border-t border-white/10 pt-6"
        >
          {/* Go Deeper Engineering CTA */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#818cf8]/25 bg-[#0b101b]/80 p-5 backdrop-blur-xl sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-[#a5b4fc]">
                Ready for Technical Details?
              </p>
              <p className="text-sm text-slate-300">
                Inspect headers, interactive labs, and real-world defenses in{" "}
                <span className="font-medium text-white">
                  {section.deepDiveLabel}
                </span>
                .
              </p>
            </div>
            <Link
              href={section.deepDiveHref}
              className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-xl border border-[#818cf8]/40 bg-[#6366f1]/20 px-4 py-2 font-sans text-sm font-semibold text-white transition hover:border-[#22d3ee]/50 hover:bg-[#6366f1]/30"
            >
              <BookOpen className="h-4 w-4 text-[#67e8f9]" aria-hidden="true" />
              <span>Go Deeper (Engineering View) →</span>
            </Link>
          </div>

          {/* Previous / Next Section */}
          <div className="grid gap-4 sm:grid-cols-2">
            {prevSection ? (
              <Link
                href={`/basics/networks/${prevSection.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b101b]/75 p-5 backdrop-blur-xl transition-colors hover:border-[#22d3ee]/45"
              >
                <span className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-slate-400">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous Section
                </span>
                <span className="mt-1.5 font-sans text-sm font-semibold text-white group-hover:text-[#67e8f9]">
                  {prevSection.number} — {prevSection.title}
                </span>
              </Link>
            ) : (
              <Link
                href="/basics/networks"
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b101b]/75 p-5 backdrop-blur-xl transition-colors hover:border-[#22d3ee]/45"
              >
                <span className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-slate-400">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Overview
                </span>
                <span className="mt-1.5 font-sans text-sm font-semibold text-white group-hover:text-[#67e8f9]">
                  Back to Networks for Beginners
                </span>
              </Link>
            )}

            {nextSection ? (
              <Link
                href={`/basics/networks/${nextSection.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b101b]/75 p-5 text-left backdrop-blur-xl transition-colors hover:border-[#22d3ee]/45 sm:text-right"
              >
                <span className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#22d3ee] sm:justify-end">
                  {isEnteringNextModule && nextSection
                    ? `Next · Start Module ${nextSection.module}`
                    : "Next Section"}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="mt-1.5 font-sans text-sm font-semibold text-white group-hover:text-[#67e8f9]">
                  {nextSection.number} — {nextSection.title}
                </span>
              </Link>
            ) : (
              <Link
                href="/basics/networks"
                className="group flex flex-col justify-between rounded-2xl border border-[#22d3ee]/30 bg-[#22d3ee]/[0.07] p-5 text-left backdrop-blur-xl transition-colors hover:border-[#22d3ee]/55 sm:text-right"
              >
                <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-[#67e8f9] sm:justify-end">
                  All 18 Visual Lessons Complete!
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="mt-1.5 font-sans text-sm font-semibold text-white group-hover:text-[#67e8f9]">
                  Back to Networks Overview
                </span>
              </Link>
            )}
          </div>
        </nav>
    </article>
  );
}
