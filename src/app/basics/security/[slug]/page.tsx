import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookOpen, Lightbulb, ShieldAlert } from "lucide-react";
import {
  JsonLdScript,
  buildBreadcrumbJsonLd,
  buildLearningResourceJsonLd,
} from "@/components/JsonLd";
import { SecurityIllustration } from "@/components/SecurityIllustration";
import { PrevNextNav, PrimaryCtaLink } from "@/components/ui/Button";
import { DetailPageHeader } from "@/components/ui/DetailPageHeader";
import { toOgImagePath } from "@/data/image-dimensions";
import {
  SECURITY_BEGINNER_SECTIONS,
  getSecuritySectionBySlug,
} from "@/data/security-basics";
import {
  CALLOUT_TONES,
  EYEBROW_PILL,
  PAGE_CONTAINER,
  SURFACES,
} from "@/lib/ui-tokens";

export const dynamicParams = false;

export function generateStaticParams() {
  return SECURITY_BEGINNER_SECTIONS.map((section) => ({
    slug: section.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const section = getSecuritySectionBySlug(slug);
  if (!section) {
    return { title: "Section Not Found" };
  }
  const ogImage = toOgImagePath(section.image);
  return {
    title: `${section.number} ${section.title} — Security Basics`,
    description: section.intro,
    alternates: {
      canonical: `https://cyberwallah.in/basics/security/${section.slug}`,
    },
    openGraph: {
      title: `${section.number} ${section.title} — Security Basics`,
      description: section.intro,
      url: `https://cyberwallah.in/basics/security/${section.slug}`,
      images: [{ url: ogImage, width: 1200, height: 675, alt: section.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${section.number} ${section.title} — Security Basics`,
      description: section.intro,
      images: [ogImage],
    },
  };
}

export default async function SecuritySectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = SECURITY_BEGINNER_SECTIONS.findIndex(
    (item) => item.slug === slug,
  );
  if (currentIndex === -1) {
    notFound();
  }

  const section = SECURITY_BEGINNER_SECTIONS[currentIndex];
  const prevSection =
    currentIndex > 0 ? SECURITY_BEGINNER_SECTIONS[currentIndex - 1] : null;
  const nextSection =
    currentIndex < SECURITY_BEGINNER_SECTIONS.length - 1
      ? SECURITY_BEGINNER_SECTIONS[currentIndex + 1]
      : null;
  const isEnteringNextModule =
    Boolean(nextSection) && nextSection?.module !== section.module;

  const lessonUrl = `https://cyberwallah.in/basics/security/${section.slug}`;
  const ogImageUrl = `https://cyberwallah.in${toOgImagePath(section.image)}`;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "Basics", url: "https://cyberwallah.in/basics" },
    { name: "Security Basics", url: "https://cyberwallah.in/basics/security" },
    { name: `Module ${section.module} · Section ${section.number}`, url: lessonUrl },
  ]);
  const learningResourceJsonLd = buildLearningResourceJsonLd({
    name: `${section.number} — ${section.title}`,
    description: section.intro,
    url: lessonUrl,
    imageUrl: ogImageUrl,
  });

  return (
    <article className={`${PAGE_CONTAINER.detail} space-y-8`}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <JsonLdScript data={learningResourceJsonLd} />

      <DetailPageHeader
        accent="indigo"
        breadcrumbs={[
          { label: "Basics", href: "/basics" },
          { label: "Security Basics", href: "/basics/security" },
          { label: `Module ${section.module} · Section ${section.number}` },
        ]}
        metaLeft={
          <span className={EYEBROW_PILL.indigo}>
            <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
            {section.badge}
          </span>
        }
        copyUrl={lessonUrl}
        title={`${section.number} — ${section.title}`}
        intro={section.intro}
      />

      {/* 2. Rounded Hero Illustration Container */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b101b] shadow-2xl shadow-black/40">
        <SecurityIllustration
          section={section}
          priority
          zoomable
          caption={`${section.number} — ${section.title}`}
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="object-cover"
        />
      </div>

      {/* 3. 2x2 Step-by-Step Cards */}
      <section aria-labelledby="security-steps-heading" className="space-y-4">
        <h2
          id="security-steps-heading"
          className="font-sans text-lg font-semibold tracking-tight text-white sm:text-xl"
        >
          Step-by-Step Breakdown
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {section.steps.map((step) => (
            <div
              key={step.stepNumber}
              className={`${SURFACES.primaryCardHover} p-5 hover:border-violet-400/40`}
            >
              <div className="flex items-start gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-indigo-400/35 bg-indigo-500/10 font-sans text-xs font-semibold text-indigo-300">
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

      {/* Memory Trick Callout */}
      {section.mnemonic && (
        <section
          aria-labelledby="security-mnemonic-heading"
          className={`${CALLOUT_TONES.amber} p-5`}
        >
          <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.07em] text-amber-300">
            <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
            <h2 id="security-mnemonic-heading">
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

      {/* 4. Highlighted Security Callout */}
      <section
        aria-labelledby="security-callout-heading"
        className={`${CALLOUT_TONES.indigo} p-6`}
      >
        <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.07em] text-indigo-300">
          <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          <h2 id="security-callout-heading">
            Why This Matters for Cybersecurity
          </h2>
        </div>
        <p className="mt-2.5 text-base leading-[1.7] text-slate-100">
          {section.securityTakeaway}
        </p>
      </section>

      <div className={`${SURFACES.primaryCard} flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center`}>
        <div className="space-y-1">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-indigo-300">
            Ready for Technical Details?
          </p>
          <p className="text-sm text-slate-300">
            Explore full definitions, defenses, and real examples in{" "}
            <span className="font-medium text-white">
              {section.deepDiveLabel}
            </span>
            .
          </p>
        </div>
        <PrimaryCtaLink
          href={section.deepDiveHref}
          accent="indigo"
          leadingIcon={<BookOpen className="h-4 w-4" aria-hidden="true" />}
          className="shrink-0"
        >
          Go Deeper
        </PrimaryCtaLink>
      </div>

      <PrevNextNav
        ariaLabel="Section navigation"
        accent="indigo"
        prev={
          prevSection
            ? {
                href: `/basics/security/${prevSection.slug}`,
                kicker: "Previous Section",
                title: `${prevSection.number} — ${prevSection.title}`,
              }
            : {
                href: "/basics/security",
                kicker: "Overview",
                title: "Back to Security Basics",
              }
        }
        next={
          nextSection
            ? {
                href: `/basics/security/${nextSection.slug}`,
                kicker:
                  isEnteringNextModule && nextSection
                    ? `Next · Start Module ${nextSection.module}`
                    : "Next Section",
                title: `${nextSection.number} — ${nextSection.title}`,
              }
            : {
                href: "/basics/security",
                kicker: "All 18 Visual Lessons Complete!",
                title: "Back to Security Basics",
                highlight: true,
              }
        }
      />
    </article>
  );
}
