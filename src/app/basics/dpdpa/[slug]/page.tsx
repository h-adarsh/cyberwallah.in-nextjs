import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  BookOpen,
  Lightbulb,
  Scale,
  ShieldAlert,
} from "lucide-react";
import { DpdpaIllustration } from "@/components/DpdpaIllustration";
import {
  JsonLdScript,
  buildBreadcrumbJsonLd,
  buildLearningResourceJsonLd,
} from "@/components/JsonLd";
import { PrevNextNav, PrimaryCtaLink } from "@/components/ui/Button";
import { DetailPageHeader } from "@/components/ui/DetailPageHeader";
import {
  DPDPA_DISCLAIMER,
  DPDPA_MODULES,
  getDpdpaModuleBySlug,
  type DpdpaRuleTag,
} from "@/data/dpdpa-basics";
import { toOgImagePath } from "@/data/image-dimensions";
import {
  CALLOUT_TONES,
  EYEBROW_PILL,
  PAGE_CONTAINER,
  SURFACES,
} from "@/lib/ui-tokens";

export const dynamicParams = false;

export function generateStaticParams() {
  return DPDPA_MODULES.map((mod) => ({ slug: mod.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const mod = getDpdpaModuleBySlug(slug);
  if (!mod) {
    return { title: "Module Not Found" };
  }
  const ogImage = toOgImagePath(mod.image);
  const title = `Module ${mod.number}: ${mod.title} — DPDPA Basics`;
  return {
    title,
    description: mod.intro,
    alternates: {
      canonical: `https://cyberwallah.in/basics/dpdpa/${mod.slug}`,
    },
    openGraph: {
      title,
      description: mod.intro,
      url: `https://cyberwallah.in/basics/dpdpa/${mod.slug}`,
      images: [{ url: ogImage, width: 1200, height: 675, alt: mod.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: mod.intro,
      images: [ogImage],
    },
  };
}

function RuleTagBadge({ tag }: { tag: DpdpaRuleTag }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wider ${
        tag === "LAW"
          ? "border-[#22d3ee]/40 bg-[#22d3ee]/12 text-[#67e8f9]"
          : "border-[#59d499]/40 bg-[#59d499]/12 text-[#59d499]"
      }`}
    >
      {tag}
    </span>
  );
}

export default async function DpdpaModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = DPDPA_MODULES.findIndex((item) => item.slug === slug);
  if (currentIndex === -1) {
    notFound();
  }

  const mod = DPDPA_MODULES[currentIndex];
  const prevMod = currentIndex > 0 ? DPDPA_MODULES[currentIndex - 1] : null;
  const nextMod =
    currentIndex < DPDPA_MODULES.length - 1
      ? DPDPA_MODULES[currentIndex + 1]
      : null;

  const moduleUrl = `https://cyberwallah.in/basics/dpdpa/${mod.slug}`;
  const ogImageUrl = `https://cyberwallah.in${toOgImagePath(mod.image)}`;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "Basics", url: "https://cyberwallah.in/basics" },
    { name: "DPDPA Basics", url: "https://cyberwallah.in/basics/dpdpa" },
    { name: `Module ${mod.number} · ${mod.title}`, url: moduleUrl },
  ]);
  const learningResourceJsonLd = buildLearningResourceJsonLd({
    name: `Module ${mod.number} — ${mod.title}`,
    description: mod.intro,
    url: moduleUrl,
    imageUrl: ogImageUrl,
  });

  return (
    <article className={`${PAGE_CONTAINER.detail} space-y-8`}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <JsonLdScript data={learningResourceJsonLd} />

      <DetailPageHeader
        accent="amber"
        breadcrumbs={[
          { label: "Basics", href: "/basics" },
          { label: "DPDPA Basics", href: "/basics/dpdpa" },
          { label: `Module ${mod.number} of ${DPDPA_MODULES.length}` },
        ]}
        metaLeft={
          <>
            <span className={EYEBROW_PILL.amber}>
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
              {mod.badge}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-sans text-[11px] font-medium text-slate-300">
              <RuleTagBadge tag="LAW" /> Statutory duty
              <span className="text-slate-500">·</span>
              <RuleTagBadge tag="PRACTICE" /> Engineering control
            </span>
          </>
        }
        copyUrl={moduleUrl}
        title={`Module ${mod.number} — ${mod.title}`}
        intro={mod.intro}
      />

      {/* 2. Hero Illustration Container */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b101b] shadow-2xl shadow-black/40">
        <DpdpaIllustration
          mod={mod}
          priority
          zoomable
          caption={`Module ${mod.number} — ${mod.title}`}
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="object-cover"
        />
      </div>

      {/* 3. Key Points Breakdown */}
      <section aria-labelledby="dpdpa-keypoints-heading" className="space-y-4">
        <h2
          id="dpdpa-keypoints-heading"
          className="font-sans text-lg font-semibold tracking-tight text-white sm:text-xl"
        >
          Core Concepts (LAW vs. PRACTICE)
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {mod.keyPoints.map((point) => (
            <div
              key={point.stepNumber}
              className={`${SURFACES.primaryCardHover} p-5 hover:border-amber-400/40`}
            >
              <div className="flex items-start gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-amber-400/35 bg-amber-500/10 font-sans text-xs font-semibold text-amber-300">
                  {point.stepNumber}
                </span>
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <RuleTagBadge tag={point.tag} />
                    {point.statutoryRef && (
                      <span className="font-sans text-[11px] font-medium text-slate-400">
                        {point.statutoryRef}
                      </span>
                    )}
                  </div>
                  <h3 className="font-sans text-base font-semibold text-white">
                    {point.title}
                  </h3>
                  <p className="text-sm leading-[1.7] text-slate-300">
                    {point.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Optional Reference Tables */}
      {mod.tables?.map((table) => (
        <section
          key={table.title}
          className={`${SURFACES.primaryCard} overflow-hidden p-5 sm:p-6`}
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-sans text-base font-semibold text-white sm:text-lg">
              {table.title}
            </h2>
            {table.tag && <RuleTagBadge tag={table.tag} />}
          </div>

          <div className="-mx-2 overflow-x-auto px-2">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {table.headers.map((header) => (
                    <th key={header} className="py-2.5 pr-4 font-sans">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-slate-200">
                {table.rows.map((row, idx) => (
                  <tr key={idx} className="align-top">
                    {row.cells.map((cell, cellIdx) => (
                      <td
                        key={cellIdx}
                        className={`py-3 pr-4 leading-relaxed ${
                          cellIdx === 0
                            ? "font-semibold text-white"
                            : "text-slate-300"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}

      {/* Optional Consent Register Schema Snippet */}
      {mod.codeSnippet && (
        <section className={`${SURFACES.primaryCard} overflow-hidden p-5 sm:p-6`}>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-sans text-base font-semibold text-white">
              {mod.codeSnippet.title}
            </h2>
            <RuleTagBadge tag={mod.codeSnippet.tag} />
          </div>
          <pre
            style={{ fontVariantLigatures: "none" }}
            className="overflow-x-auto rounded-xl border border-white/10 bg-[#05080f] p-4 font-mono text-xs leading-relaxed text-slate-200 sm:text-[13px]"
          >
            <code>{mod.codeSnippet.code}</code>
          </pre>
        </section>
      )}

      {/* Memory Trick Callout */}
      <section
        aria-labelledby="dpdpa-mnemonic-heading"
        className={`${CALLOUT_TONES.amber} p-5`}
      >
        <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.07em] text-amber-300">
          <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
          <h2 id="dpdpa-mnemonic-heading">
            Memory Trick · {mod.mnemonic.title}
          </h2>
        </div>
        <p className="mt-2 font-sans text-base font-semibold text-white">
          {mod.mnemonic.phrase}
        </p>
        <p className="mt-1.5 text-sm leading-[1.7] text-slate-300">
          {mod.mnemonic.breakdown}
        </p>
      </section>

      {/* Exam & Interview Traps */}
      <section
        aria-labelledby="dpdpa-traps-heading"
        className={`${CALLOUT_TONES.rose} p-5 sm:p-6`}
      >
        <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.07em] text-rose-300">
          <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <h2 id="dpdpa-traps-heading">Exam &amp; Interview Traps</h2>
        </div>
        <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-200">
          {mod.examTraps.map((trap) => (
            <li key={trap} className="flex items-start gap-2.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400"
                aria-hidden="true"
              />
              <span>{trap}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Security Takeaway */}
      <section
        aria-labelledby="dpdpa-takeaway-heading"
        className={`${CALLOUT_TONES.cyan} p-6`}
      >
        <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.07em] text-cyan-300">
          <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          <h2 id="dpdpa-takeaway-heading">Engineering &amp; Security Takeaway</h2>
        </div>
        <p className="mt-2.5 text-base leading-[1.7] text-slate-100">
          {mod.securityTakeaway}
        </p>
      </section>

      {/* Connected Dictionary & Standard Links */}
      <section className={`${SURFACES.primaryCard} p-5 sm:p-6`}>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-indigo-300">
              Connected Concepts &amp; Compliance Profile
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {mod.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/40 hover:text-amber-300"
                >
                  <BookOpen className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                  <span>{link.label}</span>
                </Link>
              ))}
            </div>
          </div>

          <PrimaryCtaLink
            href="/standards/dpdp-act"
            accent="amber"
            leadingIcon={<Scale className="h-4 w-4" aria-hidden="true" />}
            className="shrink-0"
          >
            Open Standard Profile
          </PrimaryCtaLink>
        </div>
      </section>

      <PrevNextNav
        ariaLabel="Module navigation"
        accent="amber"
        prev={
          prevMod
            ? {
                href: `/basics/dpdpa/${prevMod.slug}`,
                kicker: "Previous Module",
                title: `Module ${prevMod.number} — ${prevMod.title}`,
              }
            : {
                href: "/basics/dpdpa",
                kicker: "Overview",
                title: "Back to DPDPA Basics",
              }
        }
        next={
          nextMod
            ? {
                href: `/basics/dpdpa/${nextMod.slug}`,
                kicker: "Next Module",
                title: `Module ${nextMod.number} — ${nextMod.title}`,
              }
            : {
                href: "/basics/dpdpa",
                kicker: "All 6 DPDPA Modules Complete!",
                title: "Back to DPDPA Basics",
                highlight: true,
              }
        }
      />

      <p className={`border-t ${SURFACES.divider} pt-5 text-center text-xs text-slate-400`}>
        {DPDPA_DISCLAIMER}
      </p>
    </article>
  );
}
