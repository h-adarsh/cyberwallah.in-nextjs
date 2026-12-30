import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  JsonLdScript,
  buildBreadcrumbJsonLd,
  buildLearningResourceJsonLd,
} from "@/components/JsonLd";
import { UncoveredGuideLayout } from "@/components/UncoveredGuideLayout";
import {
  UNCOVERED_GUIDES,
  getUncoveredGuideBySlug,
} from "@/data/security-uncovered";
import { PAGE_CONTAINER } from "@/lib/ui-tokens";

export const dynamicParams = false;

export function generateStaticParams() {
  return UNCOVERED_GUIDES.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getUncoveredGuideBySlug(slug);
  if (!guide) {
    return { title: "Guide Not Found" };
  }

  const canonicalUrl = `https://cyberwallah.in/security-uncovered/${guide.slug}`;

  return {
    title: {
      absolute: guide.seoTitle,
    },
    description: guide.seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: guide.seoTitle,
      description: guide.seoDescription,
      url: canonicalUrl,
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.seoTitle,
      description: guide.seoDescription,
      images: ["/og-image.png"],
    },
  };
}

export default async function SecurityUncoveredGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getUncoveredGuideBySlug(slug);
  if (!guide) {
    notFound();
  }

  const idx = UNCOVERED_GUIDES.findIndex((g) => g.slug === guide.slug);
  const prevGuide = idx > 0 ? UNCOVERED_GUIDES[idx - 1] : null;
  const nextGuide =
    idx >= 0 && idx < UNCOVERED_GUIDES.length - 1
      ? UNCOVERED_GUIDES[idx + 1]
      : null;

  const url = `https://cyberwallah.in/security-uncovered/${guide.slug}`;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "Security Uncovered", url: "https://cyberwallah.in/security-uncovered" },
    { name: guide.shortTitle, url },
  ]);

  const learningResourceJsonLd = buildLearningResourceJsonLd({
    name: guide.title,
    description: guide.seoDescription,
    url,
    educationalLevel: guide.difficulty,
    learningResourceType: "Interactive Architecture Walkthrough",
  });

  return (
    <div className={PAGE_CONTAINER.detail}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <JsonLdScript data={learningResourceJsonLd} />
      <UncoveredGuideLayout
        guide={guide}
        prevGuide={prevGuide}
        nextGuide={nextGuide}
      />
    </div>
  );
}
