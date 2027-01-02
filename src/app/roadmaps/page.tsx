import type { Metadata } from "next";
import {
  JsonLdScript,
  buildBreadcrumbJsonLd,
} from "@/components/JsonLd";
import { RoadmapsExplorer } from "@/components/RoadmapsExplorer";
import { BreadcrumbBar } from "@/components/ui/BreadcrumbBar";
import { EYEBROW_PILL, PAGE_CONTAINER } from "@/lib/ui-tokens";

export const metadata: Metadata = {
  title: "Cybersecurity Roadmaps — Guided Learning Paths",
  description:
    "Pick a guided cybersecurity learning playlist based on what you already know—Complete Beginner, Web Developer, IT & Networking, or AI & LLM Builders.",
  alternates: {
    canonical: "https://cyberwallah.in/roadmaps",
  },
  openGraph: {
    title: "Cybersecurity Roadmaps — Guided Learning Paths | Cyberwallah.in",
    description:
      "Structured 4-phase learning playlists over Cyberwallah's plain-English guides, OWASP references, and interactive walkthroughs.",
    url: "https://cyberwallah.in/roadmaps",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cybersecurity Roadmaps — Guided Learning Paths | Cyberwallah.in",
    images: ["/og-image.png"],
  },
};

export default function RoadmapsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "Roadmaps", url: "https://cyberwallah.in/roadmaps" },
  ]);

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Cybersecurity Roadmaps — Guided Learning Paths",
    description:
      "Guided cybersecurity learning playlists for Complete Beginners, Web Developers, IT & Networking learners, and AI & LLM Builders.",
    url: "https://cyberwallah.in/roadmaps",
    inLanguage: "en",
    isPartOf: {
      "@type": "WebSite",
      name: "Cyberwallah",
      url: "https://cyberwallah.in",
    },
  };

  return (
    <div className={PAGE_CONTAINER.hub}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <JsonLdScript data={collectionJsonLd} />

      <div className="mb-8 sm:mb-10">
        <BreadcrumbBar
          items={[{ label: "Home", href: "/" }, { label: "Roadmaps" }]}
        />

        <header className="max-w-3xl">
          <span className={`mb-3 max-w-full whitespace-nowrap ${EYEBROW_PILL.cyan}`}>
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-current"
              aria-hidden="true"
            />
            <span>GUIDED LEARNING PATHS</span>
          </span>

          <h1 className="font-sans text-3xl font-bold leading-[1.12] tracking-tight text-white text-balance sm:text-4xl lg:text-[2.75rem]">
            Roadmaps Based on What You Know
          </h1>

          <p className="mt-3 font-sans text-sm leading-relaxed text-slate-300 sm:text-base">
            Not sure where to start? Pick the track that fits your background,
            follow an ordered playlist across Cyberwallah&apos;s guides, and
            check off each step as you go.
          </p>
        </header>
      </div>

      <RoadmapsExplorer />
    </div>
  );
}
