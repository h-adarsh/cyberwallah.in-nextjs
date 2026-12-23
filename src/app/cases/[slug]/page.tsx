import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock,
  Globe2,
  HelpCircle,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";
import { CaseArtifactInspector } from "@/components/CaseArtifactInspector";
import { CaseAttackDiagram } from "@/components/CaseAttackDiagram";
import CopyLinkButton from "@/components/CopyLinkButton";
import { ImageLightbox } from "@/components/ImageLightbox";
import { JsonLdScript, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { InlineCodeText } from "@/components/InlineCodeText";
import { CYBER_CASES, getCaseBySlug } from "@/data/cases";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";
import { getTermBySlug } from "@/data/glossary";
import { getImageDimensions, toOgImagePath } from "@/data/image-dimensions";
import { getStandardBySlug } from "@/data/standards";

export const dynamicParams = false;

export function generateStaticParams() {
  return CYBER_CASES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) {
    return { title: "Case Study Not Found" };
  }
  const ogImage = item.storyboardImage
    ? toOgImagePath(item.storyboardImage)
    : "/og/heroes/cases-hero.jpg";

  return {
    title: item.title,
    description: item.hook,
    alternates: {
      canonical: `https://cyberwallah.in/cases/${item.slug}`,
    },
    openGraph: {
      title: item.title,
      description: item.hook,
      url: `https://cyberwallah.in/cases/${item.slug}`,
      type: "article",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 675,
          alt: `Visual breach storyboard for ${item.title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description: item.hook,
      images: [ogImage],
    },
  };
}

export default async function CaseStoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = CYBER_CASES.findIndex((item) => item.slug === slug);
  if (currentIndex === -1) {
    notFound();
  }

  const item = CYBER_CASES[currentIndex];
  const prevCase = currentIndex > 0 ? CYBER_CASES[currentIndex - 1] : null;
  const nextCase =
    currentIndex < CYBER_CASES.length - 1
      ? CYBER_CASES[currentIndex + 1]
      : null;

  const standard = getStandardBySlug(item.standardSlug);
  const ogImageUrl = `https://cyberwallah.in${
    item.storyboardImage
      ? toOgImagePath(item.storyboardImage)
      : "/og/heroes/cases-hero.jpg"
  }`;
  const techArticleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: item.title,
    description: item.hook,
    image: ogImageUrl,
    url: `https://cyberwallah.in/cases/${item.slug}`,
    author: {
      "@type": "Organization",
      name: "Cyberwallah",
      url: "https://cyberwallah.in",
    },
    publisher: {
      "@type": "Organization",
      name: "Cyberwallah",
      url: "https://cyberwallah.in",
      logo: {
        "@type": "ImageObject",
        url: "https://cyberwallah.in/icon-96.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://cyberwallah.in/cases/${item.slug}`,
    },
  };
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "Cases", url: "https://cyberwallah.in/cases" },
    { name: item.title, url: `https://cyberwallah.in/cases/${item.slug}` },
  ]);

  return (
    <article className="mx-auto w-full max-w-5xl space-y-10 px-4 pt-8 pb-20 sm:px-6 lg:px-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(techArticleJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <JsonLdScript data={breadcrumbJsonLd} />
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-400"
        >
          <Link
            href="/cases"
            className="transition-colors hover:text-cyan-300"
          >
            Cases
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={`/cases?vector=${encodeURIComponent(item.vector)}`}
            className="transition-colors hover:text-cyan-300"
          >
            {item.vector}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-white">{item.title}</span>
        </nav>

        {/* Full-Width Story Header */}
        <header className="ray-card ray-card-edge p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="ray-badge inline-flex items-center gap-2 border border-[#2f3031] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.07em] text-[#22d3ee]">
                {item.vector}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[#c7c7c9]">
                <Globe2 className="h-3.5 w-3.5 text-[#22d3ee]" />
                {item.region}
              </span>
              <span className="text-[#9c9c9d]">{item.date}</span>
              <span className="text-[#52525b]">·</span>
              <span className="inline-flex items-center gap-1 text-[#9c9c9d]">
                <Clock className="h-3.5 w-3.5" />
                {item.readTime}
              </span>
            </div>

            <CopyLinkButton
              url={`/cases/${item.slug}`}
              label="Copy Story Link"
              className="rounded-lg px-3 py-2 text-xs font-medium"
            />
          </div>

          <div className="mt-5 max-w-4xl">
            <h1 className="text-3xl font-normal leading-[1.14] tracking-tight text-white sm:text-4xl lg:text-[42px]">
              {item.title}
            </h1>

            <p className="mt-3 text-base leading-[1.7] text-[#d4d4d8]">
              {item.hook}
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-[#22d3ee]/25 bg-[#22d3ee]/[0.07] p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#22d3ee]">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>Why It Mattered (Real-World Impact)</span>
            </div>
            <p className="mt-2 text-base font-semibold text-white sm:text-lg">
              {item.impactExplained.headline}
            </p>
            <p className="mt-1.5 text-sm leading-[1.7] text-[#d4d4d8]">
              {item.impactExplained.consequence}
            </p>
          </div>
        </header>

        {/* Beginner Primer: 30-Second Jargon Decoder + Everyday Analogy */}
        <section
          aria-labelledby="jargon-decoder-heading"
          className="space-y-4"
        >
          <div className="ray-card p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#22d3ee]">
              <HelpCircle className="h-4 w-4 shrink-0" />
              <span id="jargon-decoder-heading">30-Second Jargon Decoder</span>
            </div>
            <p className="mt-1 text-sm text-[#9c9c9d]">
              New to these terms? Read these quick definitions before stepping through the attack diagram.
            </p>

            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {item.jargonDecoder.map((entry) => (
                <div
                  key={entry.term}
                  className="rounded-xl border border-[#1b1c1e] bg-[#0b0c0e] p-4"
                >
                  <h2 className="text-sm font-semibold text-white">
                    {entry.term}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#b4b4b8]">
                    {entry.plainEnglish}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#ff3d8b]/25 bg-[#ff3d8b]/[0.06] p-5 sm:p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#ff86b7]">
              <Lightbulb className="h-4 w-4 shrink-0" />
              <span>Everyday Analogy</span>
            </div>
            <p className="mt-2 text-[15px] leading-[1.7] text-[#e4e4e7]">
              {item.realWorldAnalogy}
            </p>
          </div>
        </section>

        {item.storyboardImage && (() => {
          const dims = getImageDimensions(item.storyboardImage);
          return (
            <div className="my-8 overflow-hidden rounded-2xl border border-white/10 bg-[#0b101b] shadow-2xl shadow-cyan-500/10">
              <ImageLightbox
                src={item.storyboardImage}
                alt={`Visual breach storyboard for ${item.title}`}
                width={dims.width}
                height={dims.height}
                caption={`Visual breach storyboard — ${item.title}`}
                loading="lazy"
                decoding="async"
                imageClassName="h-auto w-full object-cover"
                buttonAriaLabel={`Zoom breach storyboard for ${item.title}`}
              />
            </div>
          );
        })()}

        {/* Full-Width Interactive Kill-Chain Diagram */}
        <CaseAttackDiagram diagram={item.diagram} />

        {/* Two-Column Story + Interactive Lab Grid */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Narrative Story & Timeline */}
          <div className="min-w-0 space-y-8 lg:col-span-7">
            {/* Section 1: The Setup */}
            <section
              aria-labelledby="setup-heading"
              className="ray-card p-6"
            >
              <h2
                id="setup-heading"
                className="text-xl font-semibold tracking-tight text-white"
              >
                1. The Setup
              </h2>
              <p className="mt-3 text-[15px] leading-[1.75] text-[#d4d4d8]">
                <InlineCodeText text={item.theSetup} />
              </p>
            </section>

            {/* Section 2: How the Attack Unfolded */}
            <section
              aria-labelledby="timeline-heading"
              className="ray-card p-6"
            >
              <h2
                id="timeline-heading"
                className="text-xl font-semibold tracking-tight text-white"
              >
                2. How the Attack Unfolded
              </h2>

              <ol className="mt-5 space-y-5 border-l border-white/15 pl-5">
                {item.timeline.map((step) => (
                  <li key={step.step} className="relative">
                    <span className="absolute -left-[29px] top-0.5 flex h-5 w-5 items-center justify-center rounded-full border border-[#22d3ee]/40 bg-[#0b0c0e] text-[11px] font-semibold text-[#22d3ee]">
                      {step.step}
                    </span>
                    <h3 className="text-sm font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#b4b4b8]">
                      <InlineCodeText text={step.narrative} />
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Section 3: Technical Root Cause */}
            <section
              aria-labelledby="root-cause-heading"
              className="ray-card p-6"
            >
              <h2
                id="root-cause-heading"
                className="text-xl font-semibold tracking-tight text-white"
              >
                3. Technical Root Cause
              </h2>
              <p className="mt-3 text-[15px] leading-[1.75] text-[#d4d4d8]">
                <InlineCodeText text={item.technicalBreakdown} />
              </p>
            </section>
          </div>

          {/* Right Column: Hands-On Artifact Inspector, Key Takeaway & Links */}
          <div className="min-w-0 space-y-8 lg:col-span-5">
            <CaseArtifactInspector artifact={item.artifact} />

            <section className="rounded-2xl border border-[#22d3ee]/25 bg-[#22d3ee]/8 p-6">
              <p className="flex items-center gap-1.5 text-xs font-medium text-[#22d3ee]">
                <Lightbulb className="h-4 w-4" />
                Key Takeaway
              </p>
              <p className="mt-2 text-sm font-medium leading-relaxed text-white">
                {item.keyTakeaway}
              </p>
            </section>

            <section
              aria-labelledby="related-heading"
              className="ray-card p-6"
            >
              <h2
                id="related-heading"
                className="text-base font-semibold tracking-tight text-white"
              >
                Study the Underlying Concepts &amp; Standards
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {item.relatedGlossarySlugs.map((termSlug) => {
                  const term = getTermBySlug(termSlug);
                  return (
                    <Link
                      key={termSlug}
                      href={getDictionaryTermHref(termSlug)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#e4e4e7] transition-colors hover:border-[#22d3ee]/40 hover:text-[#22d3ee]"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-[#22d3ee]" />
                      {term?.term ?? termSlug}
                    </Link>
                  );
                })}

                <Link
                  href={item.owaspHref}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#ff3d8b]/30 bg-[#ff3d8b]/10 px-3 py-1.5 text-xs font-medium text-[#ff86b7] transition-colors hover:border-[#ff3d8b]/50 hover:text-white"
                >
                  {item.owaspTag}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>

                <Link
                  href={`/standards/${item.standardSlug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#59d499]/30 bg-[#59d499]/10 px-3 py-1.5 text-xs font-medium text-[#7be3b0] transition-colors hover:border-[#59d499]/50 hover:text-white"
                >
                  {standard?.shortName ?? item.standardSlug}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </section>
          </div>
        </div>

        {/* Full-Width Section 4: How Defenders Stop It */}
        <section
          aria-labelledby="defense-heading"
          className="ray-card p-6 sm:p-7"
        >
          <h2
            id="defense-heading"
            className="text-xl font-semibold tracking-tight text-white"
          >
            4. How Defenders Stop It
          </h2>

          <ul className="mt-4 grid gap-3.5 sm:grid-cols-2">
            {item.preventionChecklist.map((fix) => (
              <li
                key={fix}
                className="flex items-start gap-3 rounded-xl border border-[#1b1c1e] bg-[#0b0c0e] p-4 text-sm leading-relaxed text-[#d4d4d8]"
              >
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#59d499]" />
                <span>
                  <InlineCodeText text={fix} />
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Full-Width Previous / Next Story Navigation */}
        <nav
          aria-label="Case study navigation"
          className="grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2"
        >
          {prevCase ? (
            <Link
              href={`/cases/${prevCase.slug}`}
              className="ray-card group flex flex-col justify-between p-5 transition-colors hover:border-[#22d3ee]/40"
            >
              <span className="inline-flex items-center gap-1 text-xs text-[#9c9c9d]">
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous Case Study
              </span>
              <span className="mt-1.5 text-sm font-medium text-white group-hover:text-[#22d3ee]">
                {prevCase.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextCase ? (
            <Link
              href={`/cases/${nextCase.slug}`}
              className="ray-card group flex flex-col justify-between p-5 text-right transition-colors hover:border-[#22d3ee]/40"
            >
              <span className="inline-flex items-center justify-end gap-1 text-xs text-[#9c9c9d]">
                Next Case Study
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="mt-1.5 text-sm font-medium text-white group-hover:text-[#22d3ee]">
                {nextCase.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </article>
  );
}
