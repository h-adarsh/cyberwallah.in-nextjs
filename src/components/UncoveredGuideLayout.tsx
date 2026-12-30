import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Clock,
  ExternalLink,
  HelpCircle,
  Layers,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { InteractiveFlowPlayer } from "@/components/InteractiveFlowPlayer";
import { UncoveredCompletionToggle } from "@/components/UncoveredCompletionToggle";
import { UncoveredKnowledgeCheck } from "@/components/UncoveredKnowledgeCheck";
import { PrevNextNav } from "@/components/ui/Button";
import { DetailPageHeader } from "@/components/ui/DetailPageHeader";
import {
  getUncoveredCategoryName,
  type UncoveredGuide,
} from "@/data/security-uncovered";
import { CALLOUT_TONES, SURFACES } from "@/lib/ui-tokens";

interface UncoveredGuideLayoutProps {
  guide: UncoveredGuide;
  prevGuide: UncoveredGuide | null;
  nextGuide: UncoveredGuide | null;
}

export function UncoveredGuideLayout({
  guide,
  prevGuide,
  nextGuide,
}: UncoveredGuideLayoutProps) {
  const categoryName = getUncoveredCategoryName(guide.category);

  return (
    <article className="space-y-10">
      <DetailPageHeader
        breadcrumbs={[
          { label: "Security Uncovered", href: "/security-uncovered" },
          { label: categoryName, href: "/security-uncovered" },
          { label: guide.shortTitle },
        ]}
        copyUrl={`/security-uncovered/${guide.slug}`}
        metaLeft={
          <>
            <span className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/12 px-3 py-1 font-sans text-[11px] font-semibold text-cyan-200">
              {categoryName}
            </span>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-sans text-[11px] font-semibold text-slate-200">
              {guide.difficulty}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {guide.readTime}
            </span>
          </>
        }
        title={guide.title}
        actions={<UncoveredCompletionToggle slug={guide.slug} />}
      >
        <div className={`${CALLOUT_TONES.cyan} mt-2 max-w-4xl p-5 sm:p-6`}>
          <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
            Quick Answer · TL;DR
          </p>
          <p className="mt-2 font-sans text-base leading-[1.7] text-slate-100 sm:text-lg">
            {guide.directAnswer}
          </p>
        </div>
      </DetailPageHeader>

      {/* 01. Real-World Scenario */}
      <section className={`${SURFACES.primaryCard} space-y-3 p-5 sm:p-6`}>
        <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
          01 · Real-World Scenario
        </p>
        <h2 className="font-sans text-xl font-bold text-white">
          {guide.realWorldScenario.title}
        </h2>
        <p className="font-sans text-sm leading-relaxed text-slate-200 sm:text-base">
          {guide.realWorldScenario.narrative}
        </p>
      </section>

      {/* 02. What Is It? */}
      <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
        <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
          02 · Plain-English Foundation
        </p>
        <h2 className="flex items-center gap-2 font-sans text-xl font-bold text-white">
          <BookOpen className="h-5 w-5 text-cyan-300" aria-hidden="true" />
          <span>What Is It?</span>
        </h2>
        <p className="font-sans text-sm leading-relaxed text-slate-200 sm:text-base">
          {guide.whatIsIt.summary}
        </p>
        <div className={`${CALLOUT_TONES.cyan} p-4`}>
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
            {guide.whatIsIt.analogyTitle}
          </p>
          <p className="mt-1.5 font-sans text-sm leading-relaxed text-slate-100">
            {guide.whatIsIt.analogyBody}
          </p>
        </div>
      </section>

      {/* 03–04. Interactive Architecture & Step-by-Step Walkthrough */}
      <section className="space-y-4">
        <div>
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
            03–04 · Architecture &amp; Step-by-Step Flow
          </p>
          <h2 className="mt-1 flex items-center gap-2 font-sans text-2xl font-bold text-white">
            <Layers className="h-5 w-5 text-cyan-300" aria-hidden="true" />
            <span>Interactive Security Walkthrough</span>
          </h2>
        </div>

        <InteractiveFlowPlayer
          steps={guide.flowSteps}
          disclaimer={guide.architectureDisclaimer}
        />

        {/* Static SEO-accessible step summary list */}
        <details className={`${SURFACES.primaryCard} p-4 sm:p-5`}>
          <summary className="cursor-pointer font-sans text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white">
            View All {guide.flowSteps.length} Steps as a Printable List
          </summary>
          <ol className="mt-4 space-y-3">
            {guide.flowSteps.map((step) => (
              <li key={step.id} className={`${SURFACES.nestedCard} p-3.5`}>
                <p className="font-sans text-sm font-semibold text-white">
                  {step.stepNumber}. {step.title} ({step.actor})
                </p>
                <p className="mt-1 font-sans text-xs leading-relaxed text-slate-300">
                  {step.whatHappens}
                </p>
                <p className="mt-1 font-sans text-xs leading-relaxed text-cyan-200">
                  <strong className="font-semibold">Control:</strong> {step.securityMechanism}
                </p>
              </li>
            ))}
          </ol>
        </details>
      </section>

      {/* 05. Security Mechanisms */}
      <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
        <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
          05 · Built-In Safeguards
        </p>
        <h2 className="flex items-center gap-2 font-sans text-xl font-bold text-white">
          <ShieldCheck className="h-5 w-5 text-cyan-300" aria-hidden="true" />
          <span>Key Security Mechanisms</span>
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {guide.securityMechanisms.map((item) => (
            <div key={item.title} className={`${SURFACES.nestedCard} min-w-0 p-4`}>
              <h3 className="font-sans text-sm font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 font-sans text-xs leading-relaxed text-slate-300 sm:text-sm">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 06. Attack Surface */}
      <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
        <p className="font-sans text-xs font-semibold uppercase tracking-wider text-amber-300">
          06 · Attack Surface
        </p>
        <h2 className="flex items-center gap-2 font-sans text-xl font-bold text-white">
          <AlertTriangle className="h-5 w-5 text-amber-300" aria-hidden="true" />
          <span>What Could Go Wrong</span>
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {guide.attackSurface.map((item) => (
            <div key={item.title} className={`${CALLOUT_TONES.amber} min-w-0 p-4`}>
              <h3 className="font-sans text-sm font-semibold text-amber-200">
                {item.title}
              </h3>
              <p className="mt-1.5 font-sans text-xs leading-relaxed text-amber-100/90 sm:text-sm">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 07. Realistic Threat Scenarios */}
      <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
        <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
          07 · Threat Scenarios
        </p>
        <h2 className="flex items-center gap-2 font-sans text-xl font-bold text-white">
          <ShieldAlert className="h-5 w-5 text-amber-300" aria-hidden="true" />
          <span>How Incidents Happen in Practice</span>
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {guide.realWorldScenarios.map((sc) => (
            <div key={sc.title} className={`${SURFACES.nestedCard} min-w-0 space-y-2 p-4`}>
              <h3 className="font-sans text-sm font-semibold text-white">
                {sc.title}
              </h3>
              <p className="font-sans text-xs leading-relaxed text-slate-300 sm:text-sm">
                {sc.outcome}
              </p>
              <p className="font-sans text-xs leading-relaxed text-emerald-300">
                <strong className="font-semibold">Prevention:</strong> {sc.prevention}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 08. Defense Mechanisms & Limitations */}
      <section className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
        <p className="font-sans text-xs font-semibold uppercase tracking-wider text-emerald-300">
          08 · Defense &amp; Nuance
        </p>
        <h2 className="font-sans text-xl font-bold text-white">
          Defense Mechanisms &amp; Practical Limitations
        </h2>
        <div className="space-y-3">
          {guide.defenseMechanisms.map((def) => (
            <div key={def.title} className={`${SURFACES.nestedCard} p-4`}>
              <h3 className="font-sans text-sm font-semibold text-white">
                {def.title}
              </h3>
              <p className="mt-1 font-sans text-xs leading-relaxed text-slate-200 sm:text-sm">
                {def.detail}
              </p>
              {def.limitation && (
                <p className="mt-2 font-sans text-xs leading-relaxed text-amber-200">
                  <strong className="font-semibold">Limitation:</strong> {def.limitation}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 09. Practical Example / Mental Model */}
      <section className={`${SURFACES.primaryCard} space-y-3 p-5 sm:p-6`}>
        <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
          09 · Under the Hood
        </p>
        <h2 className="flex items-center gap-2 font-sans text-xl font-bold text-white">
          <Terminal className="h-5 w-5 text-cyan-300" aria-hidden="true" />
          <span>{guide.practicalExample.title}</span>
        </h2>
        <p className="font-sans text-sm leading-relaxed text-slate-300">
          {guide.practicalExample.summary}
        </p>
        {guide.practicalExample.codeSnippet && (
          <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#05080f] p-4 font-mono text-xs leading-relaxed text-cyan-200">
            <code>{guide.practicalExample.codeSnippet}</code>
          </pre>
        )}
      </section>

      {/* 10. Knowledge Check + FAQs + References + Cross-Links */}
      <section className="space-y-6">
        <div>
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-cyan-300">
            10 · Verify Your Understanding
          </p>
          <h2 className="mt-1 font-sans text-2xl font-bold text-white">
            Knowledge Check &amp; Deep Dive
          </h2>
        </div>

        <UncoveredKnowledgeCheck questions={guide.knowledgeCheck} />

        {/* FAQs */}
        <div className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
          <h3 className="flex items-center gap-2 font-sans text-lg font-bold text-white">
            <HelpCircle className="h-5 w-5 text-cyan-300" aria-hidden="true" />
            <span>Frequently Asked Questions</span>
          </h3>
          <div className="space-y-3">
            {guide.faqs.map((faq) => (
              <div key={faq.question} className={`${SURFACES.nestedCard} p-4`}>
                <p className="font-sans text-sm font-semibold text-white">
                  {faq.question}
                </p>
                <p className="mt-1.5 font-sans text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Official References */}
        <div className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
          <h3 className="font-sans text-lg font-bold text-white">
            Authoritative References
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {guide.references.map((ref) => (
              <a
                key={ref.href}
                href={ref.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${SURFACES.nestedCard} flex min-w-0 items-center justify-between gap-2 p-4 transition hover:border-cyan-400/50`}
              >
                <div className="min-w-0">
                  <p className="font-sans text-sm font-semibold text-white">
                    {ref.title}
                  </p>
                  <p className="font-sans text-xs text-slate-400">{ref.subtitle}</p>
                </div>
                <ExternalLink
                  className="h-4 w-4 shrink-0 text-cyan-300"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Related Cyberwallah Links */}
        <div className={`${SURFACES.primaryCard} space-y-4 p-5 sm:p-6`}>
          <h3 className="font-sans text-lg font-bold text-white">
            Continue Learning on Cyberwallah
          </h3>
          <div className="grid gap-3 sm:grid-cols-3">
            {guide.relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${SURFACES.nestedCard} group min-h-[44px] min-w-0 p-4 transition hover:border-cyan-400/50`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                    {link.badge}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-cyan-300"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1.5 font-sans text-sm font-semibold text-white transition group-hover:text-cyan-300">
                  {link.title}
                </p>
                <p className="mt-1 font-sans text-xs text-slate-400">
                  {link.subtitle}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PrevNextNav
        ariaLabel="Security Uncovered guides"
        prev={
          prevGuide
            ? {
                href: `/security-uncovered/${prevGuide.slug}`,
                kicker: "Previous Walkthrough",
                title: prevGuide.shortTitle,
              }
            : {
                href: "/security-uncovered",
                kicker: "Overview",
                title: "All Security Uncovered Guides",
              }
        }
        next={
          nextGuide
            ? {
                href: `/security-uncovered/${nextGuide.slug}`,
                kicker: "Next Walkthrough",
                title: nextGuide.shortTitle,
              }
            : null
        }
      />
    </article>
  );
}
