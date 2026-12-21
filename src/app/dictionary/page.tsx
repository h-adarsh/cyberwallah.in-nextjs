import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Layers } from "lucide-react";
import { DictionaryExplorer } from "@/components/DictionaryExplorer";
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
        <span className="text-white">Dictionary</span>
      </nav>

      <header className="mb-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]"
              aria-hidden="true"
            />
            <span>A–Z REFERENCE · {GLOSSARY_TERMS.length} TERMS</span>
          </span>

          <h1 className="mb-4 font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Cybersecurity &amp; Networking Dictionary
          </h1>

          <p className="mb-7 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Search {GLOSSARY_TERMS.length} terms from A to Z, open any card for a
            quick popup summary, or switch to Flashcard Revision and Exam Traps.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#dictionary-studio"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Explore A–Z Terms</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/diagrams"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.08]"
            >
              <Layers className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
              <span>Browse Visual Diagrams</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0b101b] shadow-2xl shadow-cyan-500/10 lg:ml-auto lg:max-w-lg">
            <Image
              src="/images/heroes/dictionary-hero.webp"
              alt="Open encyclopedia book surrounded by glowing cybersecurity icons, shields, keys, and reference cards"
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

      <DictionaryExplorer />
    </div>
  );
}
