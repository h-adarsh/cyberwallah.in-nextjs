import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { FormattedText } from "@/components/FormattedText";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";
import { getTermBySlug } from "@/data/glossary";
import {
  OWASP_DOCKER_CONTROLS,
  getOwaspDockerControlBySlug,
} from "@/data/owasp-docker";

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

  return (
    <div className="mx-auto w-full max-w-5xl space-y-10 px-4 pt-8 pb-20 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6a6b6c]"
      >
        <Link
          href="/owasp"
          className="text-[#9c9c9d] transition-colors hover:text-white"
        >
          OWASP Hub
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href="/owasp/docker"
          className="inline-flex items-center gap-1 text-[#9c9c9d] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Docker Top 10</span>
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-white">
          {control.code}: {control.title}
        </span>
      </nav>

      {/* Header + Summary */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-[6px] border border-[#ff3d8b]/45 bg-[#2a1220]/85 px-2.5 py-1 font-mono text-xs font-semibold text-white">
            {control.code} · Control #{control.rank}
          </span>
          <span className="ray-badge border border-[#2f3031] px-3 py-1 font-mono text-xs font-medium text-[#22d3ee]">
            Severity: {control.severity}
          </span>
          <span className="ray-badge border border-[#59d499]/35 bg-[#59d499]/10 px-3 py-1 font-mono text-xs font-medium text-[#59d499]">
            OWASP Docker Top 10
          </span>
        </div>

        <h1 className="text-3xl font-normal tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
          {control.code}: {control.title}
        </h1>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="ray-card p-5 sm:p-6">
            <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[#22d3ee] uppercase">
              In One Line
            </p>
            <p className="mt-2 text-[15px] leading-[1.68] text-[#e6e6e6] sm:text-base">
              <FormattedText text={control.oneLine} />
            </p>
          </div>
          <div className="ray-card p-5 sm:p-6">
            <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[#59d499] uppercase">
              Main Fix
            </p>
            <p className="mt-2 text-[15px] leading-[1.68] text-[#e6e6e6] sm:text-base">
              <FormattedText text={control.mainFix} />
            </p>
          </div>
        </div>
      </header>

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

      {/* Prev / Next Navigation */}
      <nav
        aria-label="Other Docker controls"
        className="flex flex-col gap-3 border-t border-[#1b1c1e] pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        {prev ? (
          <Link
            href={`/owasp/docker/${prev.slug}`}
            className="ray-card-edge inline-flex items-center gap-2.5 px-4 py-3 text-sm text-[#d4d4d8] transition hover:border-[#36393f] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
            <span>
              <span className="block text-[10px] uppercase tracking-wider text-[#808285]">
                Previous Control
              </span>
              <span className="font-medium text-white">
                {prev.code}: {prev.title}
              </span>
            </span>
          </Link>
        ) : (
          <Link
            href="/owasp/docker"
            className="ray-card-edge inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#d4d4d8] transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Docker Top 10</span>
          </Link>
        )}

        {next && (
          <Link
            href={`/owasp/docker/${next.slug}`}
            className="ray-card-edge inline-flex items-center justify-between gap-2.5 px-4 py-3 text-right text-sm text-[#d4d4d8] transition hover:border-[#36393f] hover:text-white sm:justify-end"
          >
            <span>
              <span className="block text-[10px] uppercase tracking-wider text-[#808285]">
                Next Control
              </span>
              <span className="font-medium text-white">
                {next.code}: {next.title}
              </span>
            </span>
            <ArrowRight className="h-4 w-4 text-[#59d499]" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </div>
  );
}
