import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { FormattedText } from "@/components/FormattedText";
import { JsonLdScript, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { PrevNextNav } from "@/components/ui/Button";
import { DetailPageHeader } from "@/components/ui/DetailPageHeader";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";
import { getTermBySlug } from "@/data/glossary";
import {
  OWASP_DOCKER_CONTROLS,
  getOwaspDockerControlBySlug,
} from "@/data/owasp-docker";
import { PAGE_CONTAINER, SURFACES } from "@/lib/ui-tokens";

export const dynamicParams = false;

export function generateStaticParams() {
  return OWASP_DOCKER_CONTROLS.map((control) => ({ code: control.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code } = await params;
  const control = getOwaspDockerControlBySlug(code);
  if (!control) {
    return { title: "OWASP Docker Control Not Found" };
  }
  return {
    title: `${control.code}: ${control.title} — OWASP Docker Top 10`,
    description: `${control.code} (${control.title}): ${control.oneLine}`,
  };
}

export default async function OwaspDockerControlDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const control = getOwaspDockerControlBySlug(code);
  if (!control) {
    notFound();
  }

  const currentIdx = OWASP_DOCKER_CONTROLS.findIndex(
    (item) => item.slug === control.slug,
  );
  const prev = currentIdx > 0 ? OWASP_DOCKER_CONTROLS[currentIdx - 1] : null;
  const next =
    currentIdx < OWASP_DOCKER_CONTROLS.length - 1
      ? OWASP_DOCKER_CONTROLS[currentIdx + 1]
      : null;

  const relatedGlossaryTerms = control.relatedGlossarySlugs
    .map((slug) => getTermBySlug(slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "OWASP", url: "https://cyberwallah.in/owasp" },
    {
      name: "Docker Top 10",
      url: "https://cyberwallah.in/owasp/docker",
    },
    {
      name: `${control.code}: ${control.title}`,
      url: `https://cyberwallah.in/owasp/docker/${control.slug}`,
    },
  ]);

  return (
    <div className={`${PAGE_CONTAINER.detail} space-y-10`}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <DetailPageHeader
        breadcrumbs={[
          { label: "OWASP", href: "/owasp" },
          { label: "Docker Top 10", href: "/owasp/docker" },
          { label: `${control.code}: ${control.title}` },
        ]}
        copyUrl={`https://cyberwallah.in/owasp/docker/${control.slug}`}
        metaLeft={
          <>
            <span className="inline-flex items-center rounded-md border border-rose-500/35 bg-rose-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-white">
              {control.code} · Control #{control.rank}
            </span>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-sans text-xs font-medium text-cyan-300">
              Severity: {control.severity}
            </span>
            <span className="inline-flex items-center rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-sans text-xs font-medium text-emerald-300">
              OWASP Docker Top 10
            </span>
          </>
        }
        title={`${control.code}: ${control.title}`}
      >
        <div className="grid gap-4 pt-2 lg:grid-cols-2">
          <div className={`${SURFACES.primaryCard} p-5 sm:p-6`}>
            <p className="font-sans text-xs font-semibold tracking-[0.06em] text-cyan-300 uppercase">
              In One Line
            </p>
            <p className="mt-2 text-[15px] leading-[1.68] text-slate-200 sm:text-base">
              <FormattedText text={control.oneLine} />
            </p>
          </div>
          <div className={`${SURFACES.primaryCard} p-5 sm:p-6`}>
            <p className="font-sans text-xs font-semibold tracking-[0.06em] text-emerald-300 uppercase">
              Main Fix
            </p>
            <p className="mt-2 text-[15px] leading-[1.68] text-slate-200 sm:text-base">
              <FormattedText text={control.mainFix} />
            </p>
          </div>
        </div>
      </DetailPageHeader>

      {/* Threat Scenarios & How to Prevent */}
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="ray-card-edge p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-medium text-white">
            <AlertTriangle className="h-4 w-4 text-[#ff3d8b]" aria-hidden="true" />
            <span>Threat Scenarios</span>
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-[#e6e6e6] sm:text-[15px]">
            {control.threatScenarios.map((scenario) => (
              <li
                key={scenario}
                className="rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] px-3.5 py-2.5 leading-relaxed"
              >
                <FormattedText text={scenario} />
              </li>
            ))}
          </ul>
        </div>

        <div className="ray-card-edge p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-medium text-white">
            <ShieldCheck className="h-4 w-4 text-[#59d499]" aria-hidden="true" />
            <span>How Do I Prevent?</span>
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-[#e6e6e6] sm:text-[15px]">
            {control.howToPrevent.map((step) => (
              <li
                key={step}
                className="flex items-start gap-2.5 rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] px-3.5 py-2.5 leading-relaxed"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#59d499]"
                  aria-hidden="true"
                />
                <span>
                  <FormattedText text={step} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How Can I Find Out? (Audit CLI Commands) */}
      <section className="ray-card-edge space-y-3 p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-base font-medium text-white">
          <Terminal className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
          <span>How Can I Audit It? (Runtime &amp; Host Commands)</span>
        </h2>
        <div className="space-y-2">
          {control.howToAuditCommands.map((cmd) => (
            <pre
              key={cmd}
              className="overflow-x-auto rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] px-3.5 py-2.5 font-mono text-xs text-[#67e8f9] sm:text-sm"
            >
              <code>{cmd}</code>
            </pre>
          ))}
        </div>
      </section>

      {/* Connected Dictionary Concepts */}
      {relatedGlossaryTerms.length > 0 && (
        <section className="ray-card-edge space-y-4 p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-medium text-white">
            <BookOpen className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
            <span>Connected Dictionary Concepts</span>
          </h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {relatedGlossaryTerms.map((term) => (
              <Link
                key={term.slug}
                href={getDictionaryTermHref(term.slug)}
                className="group rounded-[8px] border border-[#1b1c1e] bg-[#0b0c0e] p-3.5 transition hover:border-[#22d3ee]/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-white transition group-hover:text-[#67e8f9]">
                    {term.term}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-[#808285] transition group-hover:translate-x-0.5 group-hover:text-[#67e8f9]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-[#9c9c9d]">
                  {term.plainEnglish}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <PrevNextNav
        ariaLabel="Other Docker controls"
        prev={
          prev
            ? {
                href: `/owasp/docker/${prev.slug}`,
                kicker: "Previous Control",
                title: `${prev.code}: ${prev.title}`,
              }
            : {
                href: "/owasp/docker",
                kicker: "Overview",
                title: "Back to Docker Top 10",
              }
        }
        next={
          next
            ? {
                href: `/owasp/docker/${next.slug}`,
                kicker: "Next Control",
                title: `${next.code}: ${next.title}`,
              }
            : null
        }
      />
    </div>
  );
}
