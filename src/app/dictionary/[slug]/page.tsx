import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TermDetailContent } from "@/components/TermDetailContent";
import {
  GLOSSARY_TERMS,
  getNeighborTerms,
  getTermBySlug,
} from "@/data/glossary";

export const dynamicParams = false;

export function generateStaticParams() {
  return GLOSSARY_TERMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const term = getTermBySlug(slug);
  if (!term) {
    return { title: "Term Not Found" };
  }
  return {
    title: `${term.term}${term.acronym ? ` (${term.acronym})` : ""} — Definition, Example & Use Case`,
    description: term.plainEnglish,
    alternates: {
      canonical: `https://cyberwallah.in/dictionary/${term.slug}`,
    },
  };
}

async function DictionaryTermBody({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const term = getTermBySlug(slug);

  if (!term) {
    notFound();
  }

  const { prev, next } = getNeighborTerms(term.slug);

  return (
    <>
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#6a6b6c]"
      >
        <Link
          href="/dictionary"
          className="inline-flex items-center gap-1 text-[#9c9c9d] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Dictionary</span>
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href={`/dictionary?letter=${term.letter}`}
          className="font-mono text-[#9c9c9d] transition-colors hover:text-white"
        >
          Letter {term.letter}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-white">{term.term}</span>
      </nav>

      <div className="ray-card p-6 sm:p-8">
        <TermDetailContent term={term} />
      </div>

      {/* Previous / Next Navigation */}
      <nav
        aria-label="Adjacent dictionary terms"
        className="mt-8 grid gap-4 border-t border-[#1b1c1e] pt-6 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            href={`/dictionary/${prev.slug}`}
            className="ray-card-edge flex items-center gap-3 p-4 transition-colors hover:border-[#565759]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[#22d3ee]" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs text-[#6a6b6c]">Previous Term</p>
              <p className="truncate font-medium text-white">{prev.term}</p>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            href={`/dictionary/${next.slug}`}
            className="ray-card-edge flex items-center justify-end gap-3 p-4 text-right transition-colors hover:border-[#565759]"
          >
            <div className="min-w-0">
              <p className="text-xs text-[#6a6b6c]">Next Term</p>
              <p className="truncate font-medium text-white">{next.term}</p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#ff3d8b]" aria-hidden="true" />
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </>
  );
}

export default function DictionaryTermPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <article className="mx-auto w-full px-4 pt-24 pb-8 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <div className="ray-card p-8 text-sm text-[#9c9c9d]">
            Loading dictionary entry...
          </div>
        }
      >
        <DictionaryTermBody params={params} />
      </Suspense>
    </article>
  );
}
