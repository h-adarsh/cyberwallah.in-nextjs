import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { TermDiagram } from "@/components/TermDiagram";
import { JsonLdScript, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { PrimaryCtaLink, SecondaryCtaLink } from "@/components/ui/Button";
import { HubHero } from "@/components/ui/HubHero";
import { PAGE_CONTAINER } from "@/lib/ui-tokens";
import { DIAGRAM_LIST } from "@/data/diagrams";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";

export const metadata: Metadata = {
  title: "Visual Architecture & Protocol Diagrams",
  description:
    "Step-by-step cybersecurity and networking diagrams covering CIA Triad, OSI Model, TCP 3-Way Handshake, DNS, TLS, DMZ, SQL Injection, API, LLM, and Mobile SSL Pinning.",
  alternates: {
    canonical: "https://cyberwallah.in/diagrams",
  },
  openGraph: {
    title: "Visual Architecture & Protocol Diagrams",
    description:
      "Interactive step-by-step cybersecurity and networking protocol diagrams.",
    url: "https://cyberwallah.in/diagrams",
    images: [{ url: "/og/heroes/diagrams-hero.jpg", width: 1200, height: 675 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Visual Architecture & Protocol Diagrams",
    images: ["/og/heroes/diagrams-hero.jpg"],
  },
};

export default function DiagramsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "Diagrams", url: "https://cyberwallah.in/diagrams" },
  ]);

  return (
    <div className={PAGE_CONTAINER.hub}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <HubHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Diagrams" }]}
        eyebrow={`${DIAGRAM_LIST.length} Interactive Diagrams`}
        title="Visual Cybersecurity & Networking Diagrams"
        subtitle="Every complex protocol or security model clicks faster when you can step through packets, keys, and defenses visually."
        actions={
          <>
            <PrimaryCtaLink
              href="/dictionary"
              leadingIcon={<BookOpen className="h-4 w-4" aria-hidden="true" />}
            >
              Explore A–Z Dictionary
            </PrimaryCtaLink>
            <SecondaryCtaLink href="/basics/networks">
              Visual Networks Track
            </SecondaryCtaLink>
          </>
        }
        image={{
          src: "/images/heroes/diagrams-hero.webp",
          alt: "Isometric glass diagram table illustrating layered security pyramids, network routers, and packet flows",
          width: 2688,
          height: 1512,
        }}
      />

      <div className="grid gap-8 xl:grid-cols-2">
        {DIAGRAM_LIST.map((diag) => (
          <div key={diag.id} id={diag.id} className="scroll-mt-24 space-y-2.5">
            <TermDiagram diagramId={diag.id} />
            <div className="flex justify-end">
              <Link
                href={getDictionaryTermHref(diag.primaryTermSlug)}
                className="inline-flex min-h-[40px] items-center gap-1.5 px-2 text-[13px] font-medium text-slate-400 transition-colors hover:text-cyan-300"
              >
                <span>Open full entry for {diag.title}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
