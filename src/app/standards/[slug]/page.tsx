import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Scale, ShieldCheck } from "lucide-react";
import { JsonLdScript, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import ProgressiveStandardProfile from "@/components/ProgressiveStandardProfile";
import { PrevNextNav, PrimaryCtaLink, SecondaryCtaLink } from "@/components/ui/Button";
import { DetailPageHeader } from "@/components/ui/DetailPageHeader";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";
import { getTermBySlug } from "@/data/glossary";
import { STANDARD_PROFILES } from "@/data/standard-profiles";
import { STANDARD_ENRICHMENT } from "@/data/standards-discovery";
import { SECURITY_STANDARDS, getStandardBySlug } from "@/data/standards";
import { CALLOUT_TONES, PAGE_CONTAINER, SURFACES } from "@/lib/ui-tokens";

export const dynamicParams = false;

const STANDARDS_SEO_OVERRIDES: Record<
  string,
  { title: string; description: string }
> = {
  "pci-dss": {
    title: "PCI DSS Requirements & Controls Explained | Cyberwallah",
    description:
      "Learn the 12 PCI DSS requirements, scoping basics, cardholder data protection, penalties, and an interactive readiness checklist in plain English.",
  },
  "dpdp-act": {
    title: "DPDP Act 2023 & DPDP Rules 2025 Guide | Cyberwallah",
    description:
      "What is DPDP / DPDPA? Complete guide to India's DPDP Act 2023 & DPDP Rules 2025: 13 Nov 2025 to 13 May 2027 timeline, Data Fiduciary consent, Rule 6 security, ₹250 Cr fines & checklist.",
  },
  "soc-2": {
    title: "SOC 2 Certification & Trust Criteria Guide | Cyberwallah",
    description:
      "SOC 2 Type I vs Type II explained plainly: the 5 Trust Services Criteria, audit evidence checklist, costs, timelines, and who actually needs SOC 2.",
  },
};

export function generateStaticParams() {
  return SECURITY_STANDARDS.map((standard) => ({
    slug: standard.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const standard = getStandardBySlug(slug);
  if (!standard) {
    return { title: "Standard Not Found" };
  }

  const override = STANDARDS_SEO_OVERRIDES[standard.slug];
  const canonicalUrl = `https://cyberwallah.in/standards/${standard.slug}`;
  if (override) {
    return {
      title: {
        absolute: override.title,
      },
      description: override.description,
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        title: override.title,
        description: override.description,
        url: canonicalUrl,
      },
      twitter: {
        card: "summary_large_image",
        title: override.title,
        description: override.description,
      },
    };
  }

  return {
    title: `${standard.shortName} — Security Standard Profile & Checklist`,
    description: `${standard.name} (${standard.latestVersion}): overview, issuing body, where and how it is used, interactive readiness checklist, certification costs, and penalties.`,
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export default async function StandardProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const standard = getStandardBySlug(slug);
  if (!standard) {
    notFound();
  }

  const profile = STANDARD_PROFILES[standard.slug];
  if (!profile) {
    notFound();
  }

  const enrichment = STANDARD_ENRICHMENT[standard.slug];
  const currentIndex = SECURITY_STANDARDS.findIndex((s) => s.slug === standard.slug);
  const prevStandard = currentIndex > 0 ? SECURITY_STANDARDS[currentIndex - 1] : null;
  const nextStandard =
    currentIndex >= 0 && currentIndex < SECURITY_STANDARDS.length - 1
      ? SECURITY_STANDARDS[currentIndex + 1]
      : null;

  const relatedTerms = standard.relatedGlossarySlugs
    .map((termSlug) => getTermBySlug(termSlug))
    .filter((term): term is NonNullable<typeof term> => Boolean(term));

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "Standards", url: "https://cyberwallah.in/standards" },
    { name: standard.group, url: "https://cyberwallah.in/standards" },
    {
      name: standard.shortName,
      url: `https://cyberwallah.in/standards/${standard.slug}`,
    },
  ]);

  return (
    <div className={`${PAGE_CONTAINER.detail} space-y-10`}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <DetailPageHeader
        breadcrumbs={[
          { label: "Standards", href: "/standards" },
          { label: standard.group, href: "/standards" },
          { label: standard.shortName },
        ]}
        copyUrl={`/standards/${standard.slug}`}
        metaLeft={
          <>
            <span className="inline-flex items-center rounded-md border border-cyan-500/35 bg-cyan-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wide text-cyan-200">
              {standard.code}
            </span>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-sans text-[11px] font-semibold tracking-wide text-cyan-300">
              {enrichment?.classification ?? standard.group}
            </span>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-sans text-[11px] font-semibold tracking-wide text-slate-200">
              {standard.latestVersion}
            </span>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-sans text-[11px] font-semibold tracking-wide text-slate-300">
              {standard.regions.join(" / ")}
            </span>
          </>
        }
        title={
          standard.slug === "dpdp-act"
            ? "DPDP Act 2023 & DPDP Rules 2025: Complete Guide for Beginners & Devs"
            : standard.name
        }
        actions={
          <>
            <PrimaryCtaLink
              href="#checklist"
              showArrow={false}
              leadingIcon={<ShieldCheck className="h-4 w-4" aria-hidden="true" />}
            >
              Open Interactive Checklist
            </PrimaryCtaLink>
            <SecondaryCtaLink
              href={`/standards?left=${standard.slug}#compare`}
              leadingIcon={<Scale className="h-4 w-4 text-cyan-300" aria-hidden="true" />}
            >
              Compare Against Another Standard
            </SecondaryCtaLink>
            {standard.owaspHubHref && (
              <SecondaryCtaLink href={standard.owaspHubHref}>
                Explore OWASP
              </SecondaryCtaLink>
            )}
          </>
        }
      >
        <div className={`${CALLOUT_TONES.cyan} mt-2 max-w-4xl p-5 sm:p-6`}>
          <p className="font-sans text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
            Overview &amp; Purpose
          </p>
          <p className="mt-2 font-sans text-base leading-[1.7] text-slate-100 sm:text-lg">
            {standard.overview}
          </p>
        </div>
      </DetailPageHeader>

      <ProgressiveStandardProfile standard={standard} profile={profile} />

      {/* Related Glossary Concepts */}
      {relatedTerms.length > 0 && (
        <section
          aria-labelledby="related-terms-heading"
          className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}
        >
          <div>
            <h2
              id="related-terms-heading"
              className="font-sans text-base font-medium text-white"
            >
              Connected Dictionary Concepts
            </h2>
            <p className="mt-1 font-sans text-xs text-slate-400">
              Review the exact underlying cybersecurity concepts linked directly inside the
              Cyberwallah dictionary.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTerms.map((term) => (
              <Link
                key={term.slug}
                href={getDictionaryTermHref(term.slug)}
                className={`${SURFACES.nestedCard} group min-h-[44px] min-w-0 p-3.5 transition hover:border-cyan-400/50`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-sm font-medium text-white transition group-hover:text-cyan-300">
                    {term.term}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-cyan-300"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1 line-clamp-2 font-sans text-xs text-slate-400">
                  {term.plainEnglish}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <PrevNextNav
        ariaLabel="Other standards"
        prev={
          prevStandard
            ? {
                href: `/standards/${prevStandard.slug}`,
                kicker: "Previous Standard",
                title: prevStandard.shortName,
              }
            : {
                href: "/standards",
                kicker: "Overview",
                title: "Back to All Standards",
              }
        }
        next={
          nextStandard
            ? {
                href: `/standards/${nextStandard.slug}`,
                kicker: "Next Standard",
                title: nextStandard.shortName,
              }
            : null
        }
      />
    </div>
  );
}
