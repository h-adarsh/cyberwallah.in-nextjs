import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  BookOpen,
  Clock,
  Globe2,
  HelpCircle,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";
import { CaseArtifactInspector } from "@/components/CaseArtifactInspector";
import { CaseAttackDiagram } from "@/components/CaseAttackDiagram";
import { ImageLightbox } from "@/components/ImageLightbox";
import { JsonLdScript, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { InlineCodeText } from "@/components/InlineCodeText";
import { PrevNextNav } from "@/components/ui/Button";
import { DetailPageHeader } from "@/components/ui/DetailPageHeader";
import { CYBER_CASES, getCaseBySlug } from "@/data/cases";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";
import { getTermBySlug } from "@/data/glossary";
import { getImageDimensions, toOgImagePath } from "@/data/image-dimensions";
import { getStandardBySlug } from "@/data/standards";
import { CALLOUT_TONES, EYEBROW_PILL, PAGE_CONTAINER, SURFACES } from "@/lib/ui-tokens";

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
        url: "https://cyberwallah.in/logo-icon.png",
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
    <article className={`${PAGE_CONTAINER.detail} space-y-10`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(techArticleJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <JsonLdScript data={breadcrumbJsonLd} />

        <DetailPageHeader
          breadcrumbs={[
            { label: "Cases", href: "/cases" },
            {
              label: item.vector,
              href: `/cases?vector=${encodeURIComponent(item.vector)}`,
            },
            { label: item.title },
          ]}
          metaLeft={
            <>
              <span className={EYEBROW_PILL.cyan}>
                <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                {item.vector}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-slate-300">
                <Globe2 className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                {item.region}
              </span>
              <span className="text-slate-400">{item.date}</span>
              <span className="text-slate-600">·</span>
              <span className="inline-flex items-center gap-1 text-slate-400">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {item.readTime}
              </span>
            </>
          }
          copyUrl={`/cases/${item.slug}`}
          copyLabel="Copy Story Link"
          title={item.title}
          intro={item.hook}
        >
          <div className={`${CALLOUT_TONES.cyan} mt-2 p-5`}>
            <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.06em] text-cyan-300">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Why It Mattered (Real-World Impact)</span>
            </div>
            <p className="mt-2 text-base font-semibold text-white sm:text-lg">
              {item.impactExplained.headline}
            </p>
            <p className="mt-1.5 text-sm leading-[1.7] text-slate-200">
              {item.impactExplained.consequence}
            </p>
          </div>
        </DetailPageHeader>

        {/* Beginner Primer: 30-Second Jargon Decoder + Everyday Analogy */}
        <section
          aria-labelledby="jargon-decoder-heading"
          className="space-y-4"
        >
          <div className={`${SURFACES.primaryCard} p-6`}>
            <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.06em] text-cyan-300">
              <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span id="jargon-decoder-heading">30-Second Jargon Decoder</span>
            </div>
            <p className="mt-1 text-sm text-slate-400">
              New to these terms? Read these quick definitions before stepping through the attack diagram.
            </p>

            <div
              className={`mt-4 grid gap-4 ${
                item.jargonDecoder.length === 2 || item.jargonDecoder.length === 4
                  ? "sm:grid-cols-2"
                  : "md:grid-cols-3"
              }`}
            >
              {item.jargonDecoder.map((entry) => (
                <div
                  key={entry.term}
                  className={`${SURFACES.nestedCard} p-4`}
                >
                  <h2 className="text-sm font-semibold text-white">
                    {entry.term}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {entry.plainEnglish}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className={`${CALLOUT_TONES.rose} p-5 sm:p-6`}>
            <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.06em] text-rose-300">
              <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Everyday Analogy</span>
            </div>
            <p className="mt-2 text-[15px] leading-[1.7] text-slate-200">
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

            <section className={`${CALLOUT_TONES.cyan} p-6`}>
              <p className="flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.06em] text-cyan-300">
                <Lightbulb className="h-4 w-4" aria-hidden="true" />
                Key Takeaway
              </p>
              <p className="mt-2 text-sm font-medium leading-relaxed text-white">
                {item.keyTakeaway}
              </p>
            </section>

            <section
              aria-labelledby="related-heading"
              className={`${SURFACES.primaryCard} p-6`}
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
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                      {term?.term ?? termSlug}
                    </Link>
                  );
                })}

                <Link
                  href={item.owaspHref}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 transition-colors hover:border-rose-400/50 hover:text-white"
                >
                  {item.owaspTag}
                </Link>

                <Link
                  href={`/standards/${item.standardSlug}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 transition-colors hover:border-emerald-400/50 hover:text-white"
                >
                  {standard?.shortName ?? item.standardSlug}
                </Link>
              </div>
            </section>
          </div>
        </div>

        {/* Full-Width Section 4: How Defenders Stop It */}
        <section
          aria-labelledby="defense-heading"
          className={`${SURFACES.primaryCard} p-6 sm:p-7`}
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
                className={`${SURFACES.nestedCard} flex items-start gap-3 p-4 text-sm leading-relaxed text-slate-300`}
              >
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>
                  <InlineCodeText text={fix} />
                </span>
              </li>
            ))}
          </ul>
        </section>

        <PrevNextNav
          ariaLabel="Case study navigation"
          prev={
            prevCase
              ? {
                  href: `/cases/${prevCase.slug}`,
                  kicker: "Previous Case Study",
                  title: prevCase.title,
                }
              : null
          }
          next={
            nextCase
              ? {
                  href: `/cases/${nextCase.slug}`,
                  kicker: "Next Case Study",
                  title: nextCase.title,
                }
              : null
          }
        />
      </article>
  );
}
