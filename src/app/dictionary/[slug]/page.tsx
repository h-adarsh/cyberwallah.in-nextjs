import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  TermDetailContent,
  type MatchingCaseSummary,
} from "@/components/TermDetailContent";
import { CYBER_CASES } from "@/data/cases";
import {
  getDictionaryTermHref,
  isRedirectedDictionarySlug,
} from "@/data/dictionary-redirects";
import {
  GLOSSARY_TERMS,
  getNeighborTerms,
  getTermBySlug,
} from "@/data/glossary";
import type { GlossaryTerm } from "@/types/glossary";

export const dynamicParams = false;

function getTermFullForm(term: GlossaryTerm): string | undefined {
  if (term.fullForm) return term.fullForm;
  if (term.acronym && !term.term.includes(term.acronym)) {
    return term.acronym;
  }
  return undefined;
}

function buildTermDescription(term: GlossaryTerm): string {
  const cleanPlain = term.plainEnglish.replace(/`/g, "").trim();
  const suffix = " Includes real-world examples, plain-English tips, and exam traps.";
  const maxBodyLen = 160 - suffix.length;
  if (cleanPlain.length <= maxBodyLen) {
    return `${cleanPlain}${suffix}`;
  }
  const clipped = cleanPlain.slice(0, maxBodyLen - 1);
  const lastSpace = clipped.lastIndexOf(" ");
  const safeBody = lastSpace > 60 ? clipped.slice(0, lastSpace) : clipped;
  return `${safeBody}…${suffix}`;
}

function getMatchingCasesForTerm(term: GlossaryTerm): MatchingCaseSummary[] {
  const direct = CYBER_CASES.filter((item) =>
    item.relatedGlossarySlugs.includes(term.slug),
  );
  if (direct.length > 0) {
    return direct.slice(0, 2).map((item) => ({
      slug: item.slug,
      title: item.title,
      vector: item.vector,
    }));
  }

  const viaRelated = CYBER_CASES.filter((item) =>
    item.relatedGlossarySlugs.some((slug) => term.relatedSlugs.includes(slug)),
  );
  return viaRelated.slice(0, 2).map((item) => ({
    slug: item.slug,
    title: item.title,
    vector: item.vector,
  }));
}

const DICTIONARY_SEO_OVERRIDES: Record<
  string,
  { title: string; description: string }
> = {
  jwt: {
    title: "What Is JWT? Structure, Flow & Auth Traps | Cyberwallah",
    description:
      "JSON Web Tokens explained simply: Header, Payload, Signature, Base64URL vs encryption, alg:none traps, and interactive flow diagrams for web security.",
  },
  spoofing: {
    title: "Spoofing Attacks: Types, Examples & Defense | Cyberwallah",
    description:
      "Understand IP, DNS, ARP, email, and caller ID spoofing in plain English—real attack examples, cryptographic defenses, and STRIDE exam tips.",
  },
  pam: {
    title: "What Is PAM? Privileged Access Explained | Cyberwallah",
    description:
      "Privileged Access Management (PAM) made simple: credential vaulting, just-in-time access, session recording, rotation, and root-key risks.",
  },
  "iv-nonce": {
    title: "IV vs Nonce in Cryptography Explained | Cyberwallah",
    description:
      "Initialization Vector (IV) vs nonce without the jargon: why reusing a nonce breaks AES-GCM, cipher randomness rules, and cryptography exam tips.",
  },
};

export function generateStaticParams() {
  return GLOSSARY_TERMS.filter(
    (item) => !isRedirectedDictionarySlug(item.slug),
  ).map((item) => ({ slug: item.slug }));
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

  const override = DICTIONARY_SEO_OVERRIDES[term.slug];
  const fullForm = getTermFullForm(term);
  const title =
    override?.title ??
    (fullForm
      ? `${term.term} (${fullForm}) — Meaning, Examples & Exam Traps | Cyberwallah`
      : `${term.term} Explained — Definition, Real Examples & Plain English Guide | Cyberwallah`);
  const description = override?.description ?? buildTermDescription(term);
  const canonicalUrl = `https://cyberwallah.in/dictionary/${term.slug}`;

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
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
  const matchingCases = getMatchingCasesForTerm(term);
  const definedTermJsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: term.term,
    ...(term.acronym ? { termCode: term.acronym } : {}),
    description: term.plainEnglish.replace(/`/g, ""),
    url: `https://cyberwallah.in/dictionary/${term.slug}`,
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: "Cyberwallah Cybersecurity & Networking Dictionary",
      url: "https://cyberwallah.in/dictionary",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(definedTermJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-400"
      >
        <Link
          href="/dictionary"
          className="inline-flex items-center gap-1 transition-colors hover:text-cyan-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Dictionary</span>
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href={`/dictionary?letter=${term.letter}`}
          className="transition-colors hover:text-cyan-300"
        >
          {term.category}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-white">{term.term}</span>
      </nav>

      <div className="ray-card p-6 sm:p-8">
        <TermDetailContent term={term} matchingCases={matchingCases} />
      </div>

      {/* Previous / Next Navigation */}
      <nav
        aria-label="Adjacent dictionary terms"
        className="mt-8 grid gap-4 border-t border-[#1b1c1e] pt-6 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            href={getDictionaryTermHref(prev.slug)}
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
            href={getDictionaryTermHref(next.slug)}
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
    <article className="mx-auto w-full max-w-5xl px-4 pt-8 pb-20 sm:px-6 lg:px-8">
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
