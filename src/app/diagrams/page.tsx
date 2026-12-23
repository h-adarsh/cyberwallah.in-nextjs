import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Network } from "lucide-react";
import { TermDiagram } from "@/components/TermDiagram";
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
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-6 pb-16 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-400"
      >
        <Link href="/" className="transition-colors hover:text-cyan-300">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-white">Diagrams</span>
      </nav>

      <header className="mb-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
            <Network className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />
            <span>{DIAGRAM_LIST.length} Interactive Diagrams</span>
          </span>

          <h1 className="mb-4 font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Visual Cybersecurity &amp; Networking Diagrams
          </h1>

          <p className="mb-7 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Every complex protocol or security model clicks faster when you can
            step through packets, keys, and defenses visually.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/dictionary"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Explore A–Z Dictionary</span>
            </Link>
            <Link
              href="/basics/networks"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.08]"
            >
              <span>Visual Networks Track</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0b101b] shadow-2xl shadow-cyan-500/10 lg:ml-auto lg:max-w-lg">
            <Image
              src="/images/heroes/diagrams-hero.webp"
              alt="Isometric glass diagram table illustrating layered security pyramids, network routers, and packet flows"
              width={2688}
              height={1512}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </header>

      <div className="grid gap-8 xl:grid-cols-2">
        {DIAGRAM_LIST.map((diag) => (
          <div key={diag.id} className="space-y-2.5">
            <TermDiagram diagramId={diag.id} />
            <div className="flex justify-end">
              <Link
                href={getDictionaryTermHref(diag.primaryTermSlug)}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-400 transition-colors hover:text-cyan-300"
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
