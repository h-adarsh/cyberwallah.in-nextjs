import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, Compass, ShieldAlert } from "lucide-react";
import { AsvsAttribution } from "@/components/AsvsAttribution";
import { AsvsChapterChecklist } from "@/components/AsvsChapterChecklist";
import {
  JsonLdScript,
  buildBreadcrumbJsonLd,
  buildLearningResourceJsonLd,
} from "@/components/JsonLd";
import { PrevNextNav } from "@/components/ui/Button";
import { DetailPageHeader } from "@/components/ui/DetailPageHeader";
import {
  ASVS_CHAPTERS,
  ASVS_VERSION,
  getAsvsChapterBySlug,
} from "@/data/asvs";
import { GLOSSARY_TERMS } from "@/data/glossary";
import {
  CALLOUT_TONES,
  EYEBROW_PILL,
  PAGE_CONTAINER,
  SURFACES,
} from "@/lib/ui-tokens";

export const dynamicParams = false;

export function generateStaticParams() {
  return ASVS_CHAPTERS.map((chapter) => ({ chapter: chapter.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ chapter: string }>;
}): Promise<Metadata> {
  const { chapter: slug } = await params;
  const chapter = getAsvsChapterBySlug(slug);

  if (!chapter) {
    return { title: "ASVS Chapter Not Found" };
  }

  const totalReqs = chapter.sections.reduce(
    (sum, sec) => sum + sec.requirements.length,
    0,
  );
  const title = `${chapter.code}: ${chapter.title} — OWASP ASVS v${ASVS_VERSION}`;
  const description = `${chapter.controlObjective} Covers ${chapter.sections.length} sections and ${totalReqs} verification requirements with plain-English checks.`;
  const canonicalUrl = `https://cyberwallah.in/owasp/asvs/${chapter.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | Cyberwallah`,
      description,
      url: canonicalUrl,
      images: [{ url: "/og/heroes/owasp-hero.jpg", width: 1200, height: 675 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Cyberwallah`,
      images: ["/og/heroes/owasp-hero.jpg"],
    },
  };
}

function getTermLabel(slug: string): string {
  const found = GLOSSARY_TERMS.find((item) => item.slug === slug);
  return found ? found.term : slug;
}

export default async function AsvsChapterDetailPage({
  params,
}: {
  params: Promise<{ chapter: string }>;
}) {
  const { chapter: slug } = await params;
  const chapter = getAsvsChapterBySlug(slug);

  if (!chapter) {
    notFound();
  }

  const index = ASVS_CHAPTERS.findIndex((item) => item.slug === chapter.slug);
  const prevChapter = index > 0 ? ASVS_CHAPTERS[index - 1] : null;
  const nextChapter =
    index >= 0 && index < ASVS_CHAPTERS.length - 1
      ? ASVS_CHAPTERS[index + 1]
      : null;

  const chapterUrl = `https://cyberwallah.in/owasp/asvs/${chapter.slug}`;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "OWASP", url: "https://cyberwallah.in/owasp" },
    { name: `ASVS v${ASVS_VERSION}`, url: "https://cyberwallah.in/owasp/asvs" },
    { name: `${chapter.code}: ${chapter.title}`, url: chapterUrl },
  ]);

  const learningResourceJsonLd = buildLearningResourceJsonLd({
    name: `${chapter.code}: ${chapter.title} (OWASP ASVS v${ASVS_VERSION})`,
    description: chapter.controlObjective,
    url: chapterUrl,
    imageUrl: "https://cyberwallah.in/og/heroes/owasp-hero.jpg",
    educationalLevel: "Intermediate",
    learningResourceType: "Verification Checklist",
  });

  return (
    <article className={`${PAGE_CONTAINER.detail} space-y-8`}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <JsonLdScript data={learningResourceJsonLd} />

      <DetailPageHeader
        accent="cyan"
        breadcrumbs={[
          { label: "OWASP", href: "/owasp" },
          { label: `ASVS v${ASVS_VERSION}`, href: "/owasp/asvs" },
          { label: `${chapter.code}: ${chapter.title}` },
        ]}
        metaLeft={
          <>
            <span className={EYEBROW_PILL.cyan}>
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
              {chapter.code} · {chapter.sections.length} Sections
            </span>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-sans text-[11px] font-medium text-slate-300">
              ASVS v{ASVS_VERSION}
            </span>
          </>
        }
        copyUrl={chapterUrl}
        title={`${chapter.code}: ${chapter.title}`}
        intro={chapter.controlObjective}
      >
        {/* Applicability Note */}
        <div className={`${CALLOUT_TONES.indigo} px-4 py-3 text-xs leading-relaxed text-slate-300 sm:text-sm`}>
          <strong className="font-semibold text-indigo-200">
            Applicability Scope:
          </strong>{" "}
          {chapter.applicabilityNote}
        </div>

        {/* Section Quick-Jump Bar */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {chapter.sections.map((sec) => (
            <a
              key={sec.code}
              href={`#${sec.code.toLowerCase()}`}
              className="inline-flex min-h-[40px] shrink-0 items-center rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-sans text-xs font-medium text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-200"
            >
              {sec.code} {sec.title}
            </a>
          ))}
        </div>
      </DetailPageHeader>

      {/* Interactive Checklist & Progress */}
      <AsvsChapterChecklist chapter={chapter} />

      {/* Cross-Link Strip */}
      <section
        aria-labelledby="asvs-crosslinks-heading"
        className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}
      >
        <h2
          id="asvs-crosslinks-heading"
          className="font-sans text-sm font-semibold uppercase tracking-wider text-cyan-300"
        >
          Learn &amp; Cross-Reference
        </h2>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <p className="flex items-center gap-1.5 font-sans text-xs font-semibold text-slate-300">
              <Compass className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              Related Basics Lessons
            </p>
            <div className="flex flex-wrap gap-2">
              {chapter.relatedBasicsLinks.map((item) => (
                <Link
                  key={item.href + item.label}
                  href={item.href}
                  className="inline-flex min-h-[40px] items-center rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/40 hover:text-cyan-200"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="flex items-center gap-1.5 font-sans text-xs font-semibold text-slate-300">
              <ShieldAlert className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
              Related OWASP Top 10
            </p>
            <div className="flex flex-wrap gap-2">
              {chapter.relatedOwaspLinks.map((item) => (
                <Link
                  key={item.href + item.label}
                  href={item.href}
                  className="inline-flex min-h-[40px] items-center rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-indigo-400/40 hover:text-indigo-200"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="flex items-center gap-1.5 font-sans text-xs font-semibold text-slate-300">
              <BookOpen className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              Glossary Terms
            </p>
            <div className="flex flex-wrap gap-2">
              {chapter.relatedDictionarySlugs.map((termSlug) => (
                <Link
                  key={termSlug}
                  href={`/dictionary/${termSlug}`}
                  className="inline-flex min-h-[40px] items-center rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-amber-400/40 hover:text-amber-200"
                >
                  {getTermLabel(termSlug)}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PrevNextNav
        ariaLabel="ASVS chapter navigation"
        accent="cyan"
        prev={
          prevChapter
            ? {
                href: `/owasp/asvs/${prevChapter.slug}`,
                kicker: "Previous Chapter",
                title: `${prevChapter.code}: ${prevChapter.title}`,
              }
            : {
                href: "/owasp/asvs",
                kicker: "ASVS Overview",
                title: `Back to ASVS v${ASVS_VERSION} Hub`,
              }
        }
        next={
          nextChapter
            ? {
                href: `/owasp/asvs/${nextChapter.slug}`,
                kicker: "Next Chapter",
                title: `${nextChapter.code}: ${nextChapter.title}`,
              }
            : {
                href: "/owasp/asvs/crypto",
                kicker: "Normative Crypto Standards",
                title: "Open Appendix C Crypto Cheat Table",
                highlight: true,
              }
        }
      />

      <AsvsAttribution />
    </article>
  );
}
