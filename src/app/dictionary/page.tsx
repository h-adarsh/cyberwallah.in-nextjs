import type { Metadata } from "next";
import { BookOpen, Layers } from "lucide-react";
import { DictionaryExplorer } from "@/components/DictionaryExplorer";
import { JsonLdScript, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { PrimaryCtaLink, SecondaryCtaLink } from "@/components/ui/Button";
import { HubHero } from "@/components/ui/HubHero";
import { PAGE_CONTAINER } from "@/lib/ui-tokens";
import { GLOSSARY_TERMS } from "@/data/glossary";

export const metadata: Metadata = {
  title: "A–Z Cybersecurity & Networking Dictionary",
  description: `Browse and search ${GLOSSARY_TERMS.length} cybersecurity and networking terms from A to Z with plain-English explanations, real-world use cases, flashcards, and exam trap comparisons.`,
  alternates: {
    canonical: "https://cyberwallah.in/dictionary",
  },
  openGraph: {
    title: "A–Z Cybersecurity & Networking Dictionary",
    description: `Browse and search ${GLOSSARY_TERMS.length} cybersecurity and networking terms from A to Z.`,
    url: "https://cyberwallah.in/dictionary",
    images: [{ url: "/og/heroes/dictionary-hero.jpg", width: 1200, height: 675 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "A–Z Cybersecurity & Networking Dictionary",
    images: ["/og/heroes/dictionary-hero.jpg"],
  },
};

export default function DictionaryPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "Dictionary", url: "https://cyberwallah.in/dictionary" },
  ]);

  return (
    <div className={PAGE_CONTAINER.hub}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <HubHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Dictionary" }]}
        eyebrow={`A–Z Reference · ${GLOSSARY_TERMS.length} Terms`}
        title="Cybersecurity & Networking Dictionary"
        subtitle={`Search ${GLOSSARY_TERMS.length} terms from A to Z, open any card for a quick popup summary, or switch to Flashcard Revision and Exam Traps.`}
        actions={
          <>
            <PrimaryCtaLink
              href="#dictionary-studio"
              leadingIcon={<BookOpen className="h-4 w-4" aria-hidden="true" />}
            >
              Explore A–Z Terms
            </PrimaryCtaLink>
            <SecondaryCtaLink
              href="/diagrams"
              leadingIcon={<Layers className="h-4 w-4 text-cyan-300" aria-hidden="true" />}
            >
              Browse Visual Diagrams
            </SecondaryCtaLink>
          </>
        }
        image={{
          src: "/images/heroes/dictionary-hero.webp",
          alt: "Open encyclopedia book surrounded by glowing cybersecurity icons, shields, keys, and reference cards",
          width: 2688,
          height: 1512,
        }}
      />

      <DictionaryExplorer />
    </div>
  );
}
