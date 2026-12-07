import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GlossaryRedirectClient } from "@/components/GlossaryRedirectClient";
import { GLOSSARY_TERMS } from "@/data/glossary";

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
  return {
    title: "Moved to Dictionary — Cyberwallah",
    robots: { index: false, follow: true },
    alternates: {
      canonical: `https://cyberwallah.in/dictionary/${slug}`,
    },
  };
}

export default async function GlossaryRedirectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const targetHref = `/dictionary/${slug}`;

  return (
    <div className="mx-auto max-w-xl px-4 pt-28 pb-16 text-center sm:px-6">
      <meta httpEquiv="refresh" content={`0;url=${targetHref}`} />
      <GlossaryRedirectClient to={targetHref} />
      <div className="ray-card p-8">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#22d3ee]">
          301 Moved Permanently
        </p>
        <h1 className="mt-2 text-2xl font-medium text-white">
          This term moved to /dictionary
        </h1>
        <p className="mt-2 text-sm text-[#9c9c9d]">
          Redirecting you to the updated dictionary entry...
        </p>
        <Link
          href={targetHref}
          className="ray-btn-mist mt-6 inline-flex min-h-[40px] items-center gap-2 px-5 text-sm font-medium"
        >
          <span>Open Dictionary Entry</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
