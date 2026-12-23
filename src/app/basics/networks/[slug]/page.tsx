import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookOpen, Lightbulb, ShieldAlert } from "lucide-react";
import {
  JsonLdScript,
  buildBreadcrumbJsonLd,
  buildLearningResourceJsonLd,
} from "@/components/JsonLd";
import { NetworkIllustration } from "@/components/NetworkIllustration";
import { PrevNextNav, PrimaryCtaLink } from "@/components/ui/Button";
import { DetailPageHeader } from "@/components/ui/DetailPageHeader";
import { toOgImagePath } from "@/data/image-dimensions";
import {
  NETWORK_BEGINNER_SECTIONS,
  getNetworkSectionBySlug,
} from "@/data/networks";
import {
  CALLOUT_TONES,
  EYEBROW_PILL,
  PAGE_CONTAINER,
  SURFACES,
} from "@/lib/ui-tokens";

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
    <article className={`${PAGE_CONTAINER.detail} space-y-8`}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <JsonLdScript data={learningResourceJsonLd} />

      <DetailPageHeader
        accent="cyan"
        breadcrumbs={[
          { label: "Basics", href: "/basics" },
          { label: "Networking Basics", href: "/basics/networks" },
          { label: `Module ${section.module} · Section ${section.number}` },
        ]}
        metaLeft={
          <span className={EYEBROW_PILL.cyan}>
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
                className={`${SURFACES.primaryCardHover} p-5 ${section.steps.length === 5 && step.stepNumber === 5
                  ? "sm:col-span-2"
                  : ""
                  }`}
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-cyan-500/35 bg-cyan-500/10 font-sans text-xs font-semibold text-cyan-300">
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
            className={`${CALLOUT_TONES.amber} p-5`}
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
          className={`${CALLOUT_TONES.cyan} p-6`}
        >
          <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.07em] text-cyan-300">
            <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
            <h2 id="security-callout-heading">
              Why This Matters for Cybersecurity
            </h2>
          </div>
          <p className="mt-2.5 text-base leading-[1.7] text-slate-100">
            {section.securityTakeaway}
          </p>
        </section>

        {/* Go Deeper Engineering CTA */}
        <div className={`${SURFACES.primaryCard} flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center`}>
          <div className="space-y-1">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-indigo-300">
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
          <PrimaryCtaLink
            href={section.deepDiveHref}
            accent="cyan"
            leadingIcon={<BookOpen className="h-4 w-4" aria-hidden="true" />}
            className="shrink-0"
          >
            Go Deeper
          </PrimaryCtaLink>
        </div>

        <PrevNextNav
          ariaLabel="Section navigation"
          accent="cyan"
          prev={
            prevSection
              ? {
                  href: `/basics/networks/${prevSection.slug}`,
                  kicker: "Previous Section",
                  title: `${prevSection.number} — ${prevSection.title}`,
                }
              : {
                  href: "/basics/networks",
                  kicker: "Overview",
                  title: "Back to Networking Basics",
                }
          }
          next={
            nextSection
              ? {
                  href: `/basics/networks/${nextSection.slug}`,
                  kicker:
                    isEnteringNextModule && nextSection
                      ? `Next · Start Module ${nextSection.module}`
                      : "Next Section",
                  title: `${nextSection.number} — ${nextSection.title}`,
                }
              : {
                  href: "/basics/networks",
                  kicker: "All 18 Visual Lessons Complete!",
                  title: "Back to Networking Basics",
                  highlight: true,
                }
          }
        />
    </article>
  );
}
