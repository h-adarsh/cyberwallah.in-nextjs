export interface BreadcrumbEntry {
  name: string;
  url: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildLearningResourceJsonLd({
  name,
  description,
  url,
  imageUrl,
  educationalLevel = "Beginner",
  learningResourceType = "Interactive Visual Lesson",
}: {
  name: string;
  description: string;
  url: string;
  imageUrl?: string;
  educationalLevel?: string;
  learningResourceType?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name,
    description,
    url,
    ...(imageUrl ? { image: imageUrl } : {}),
    inLanguage: "en",
    isAccessibleForFree: true,
    educationalLevel,
    learningResourceType,
    provider: {
      "@type": "Organization",
      name: "Cyberwallah",
      url: "https://cyberwallah.in",
    },
  };
}

export function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
