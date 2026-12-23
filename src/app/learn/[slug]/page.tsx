import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BookOpen,
  Clock,
  HelpCircle,
  Lightbulb,
  ShieldAlert,
} from "lucide-react";
import { JsonLdScript, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { GatewayArp3DLoader } from "@/components/GatewayArp3DLoader";
import { Http1VsHttp2Lab } from "@/components/Http1VsHttp2Lab";
import { IcmpTracerouteLab } from "@/components/IcmpTracerouteLab";
import { IpMacDhcpLab } from "@/components/IpMacDhcpLab";
import { LessonQuiz } from "@/components/LessonQuiz";
import { LessonSwitcher } from "@/components/LessonSwitcher";
import { OsiNetcatLab } from "@/components/OsiNetcatLab";
import { PacketEncapsulationLab } from "@/components/PacketEncapsulationLab";
import { RoutingNatLab } from "@/components/RoutingNatLab";
import { SubnetBitwiseLab } from "@/components/SubnetBitwiseLab";
import { UdpPlaygroundLab } from "@/components/UdpPlaygroundLab";
import { WiresharkCaptureLab } from "@/components/WiresharkCaptureLab";
import { PrevNextNav, PrimaryCtaLink, SecondaryCtaLink } from "@/components/ui/Button";
import { DetailPageHeader } from "@/components/ui/DetailPageHeader";
import { getCaseBySlug } from "@/data/cases";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";
import {
  ALL_CURRICULUM_LESSONS,
  getLessonBySlug,
  getModuleForLessonSlug,
} from "@/data/curriculum";
import { getTermBySlug } from "@/data/glossary";
import {
  CALLOUT_TONES,
  EYEBROW_PILL,
  PAGE_CONTAINER,
  SURFACES,
} from "@/lib/ui-tokens";

export const dynamicParams = false;

const LEARN_SEO_OVERRIDES: Record<
  string,
  { title: string; description: string }
> = {
  "tcp-four-way-termination": {
    title: "TCP Four-Way Termination (FIN-ACK) Explained | Cyberwallah",
    description:
      "See every step in TCP four-way termination (FIN, ACK, FIN, ACK): why teardown takes 4 packets instead of 3, full-duplex shutdown, and a quick quiz.",
  },
  "tcp-sequence-and-ack-numbers": {
    title: "TCP Sequence & ACK Numbers Step-by-Step | Cyberwallah",
    description:
      "Stop confusing TCP SEQ and ACK numbers. Walk through byte-counting math, ISN, packet reordering, retransmission, and a quick quiz step by step.",
  },
  "tcp-flow-and-congestion-control": {
    title: "TCP Flow Control (rwnd) & Congestion Guide | Cyberwallah",
    description:
      "Master rwnd vs cwnd in TCP: sliding window & scaling math, slow start, congestion avoidance, and Window Size = 0 pauses with a quick check quiz.",
  },
};

export function generateStaticParams() {
  return ALL_CURRICULUM_LESSONS.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);
  if (!lesson) {
    return { title: "Lesson Not Found" };
  }
  const override = LEARN_SEO_OVERRIDES[lesson.slug];
  const canonicalUrl = `https://cyberwallah.in/learn/${lesson.slug}`;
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
    title: `Lesson ${lesson.number}: ${lesson.title}`,
    description: lesson.subtitle,
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export default async function LearnLessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = ALL_CURRICULUM_LESSONS.findIndex((item) => item.slug === slug);
  if (currentIndex === -1) {
    notFound();
  }

  const lesson = ALL_CURRICULUM_LESSONS[currentIndex];
  const currentModule = getModuleForLessonSlug(slug);
  const prevLesson =
    currentIndex > 0 ? ALL_CURRICULUM_LESSONS[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < ALL_CURRICULUM_LESSONS.length - 1
      ? ALL_CURRICULUM_LESSONS[currentIndex + 1]
      : null;

  const moduleLabel = currentModule
    ? currentModule.badge.split(" · ")[0]
    : "Module 1";
  const modulePath = currentModule
    ? `/learn#${currentModule.id}-roadmap`
    : "/learn";
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "Lessons", url: "https://cyberwallah.in/learn" },
    { name: moduleLabel, url: `https://cyberwallah.in${modulePath}` },
    {
      name: `Lesson ${lesson.number}`,
      url: `https://cyberwallah.in/learn/${lesson.slug}`,
    },
  ]);

  return (
    <article className={`${PAGE_CONTAINER.detail} space-y-10`}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <DetailPageHeader
        breadcrumbs={[
          { label: "Lessons", href: "/learn" },
          {
            label: moduleLabel,
            href: modulePath,
          },
          { label: `Lesson ${lesson.number}` },
        ]}
        breadcrumbActions={
          <LessonSwitcher
            currentSlug={lesson.slug}
            currentNumber={lesson.number}
          />
        }
        metaLeft={
          <>
            <span className={EYEBROW_PILL.cyan}>
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
              Lesson {lesson.number}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-400">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {lesson.readTime}
            </span>
          </>
        }
        copyUrl={`/learn/${lesson.slug}`}
        copyLabel="Copy Lesson Link"
        title={lesson.title}
        intro={lesson.hook}
      >
        {/* Everyday Society / Postal Analogy */}
        <div className={`${CALLOUT_TONES.rose} mt-2 p-5`}>
          <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.06em] text-rose-300">
            <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{lesson.analogy.title}</span>
          </div>
          <p className="mt-2 text-sm leading-[1.7] text-slate-200">
            {lesson.analogy.body}
          </p>
        </div>
      </DetailPageHeader>

      {/* 30-Second Jargon Decoder */}
      <section aria-labelledby="jargon-heading" className={`${SURFACES.primaryCard} p-6`}>
        <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.06em] text-cyan-300">
          <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <h2 id="jargon-heading">30-Second Jargon Decoder</h2>
        </div>

        <div
          className={`mt-4 grid gap-4 ${
            lesson.jargonDecoder.length % 3 === 0
              ? "md:grid-cols-3"
              : "sm:grid-cols-2"
          }`}
        >
          {lesson.jargonDecoder.map((entry) => (
            <div
              key={entry.term}
              className={`${SURFACES.nestedCard} p-4`}
            >
              <h3 className="text-sm font-semibold text-white">{entry.term}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                {entry.plainEnglish}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Lab / 3D Scene */}
      {lesson.labId === "encapsulation" && <PacketEncapsulationLab />}
      {lesson.labId === "ip-mac-dhcp" && <IpMacDhcpLab />}
      {lesson.labId === "subnet-bitwise" && <SubnetBitwiseLab />}
      {lesson.labId === "gateway-arp-3d" && <GatewayArp3DLoader />}
      {lesson.labId === "osi-netcat" && <OsiNetcatLab />}
      {lesson.labId === "routing-nat" && <RoutingNatLab />}
      {lesson.labId === "icmp-traceroute" && <IcmpTracerouteLab />}
      {lesson.labId === "udp-playground" && <UdpPlaygroundLab />}
      {lesson.labId === "wireshark-capture" && <WiresharkCaptureLab />}
      {lesson.labId === "http1-vs-http2" && <Http1VsHttp2Lab />}

      {/* Plain-English Sections */}
      <div className="space-y-6">
        {lesson.sections.map((section) => (
          <section key={section.heading} className="ray-card p-6 sm:p-7">
            <h2 className="text-xl font-semibold tracking-tight text-white">
              {section.heading}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.75] text-[#d4d4d8]">
              {section.body}
            </p>

            {section.exampleCode && (
              <div className="mt-4 overflow-hidden rounded-xl border border-[#1b1c1e] bg-[#090a0c]">
                {section.exampleTitle && (
                  <div className="border-b border-[#1b1c1e] px-4 py-2 text-xs font-medium text-[#9c9c9d]">
                    {section.exampleTitle}
                  </div>
                )}
                <pre
                  style={{ fontVariantLigatures: "none" }}
                  className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#67e8f9] sm:text-[13px]"
                >
                  <code>{section.exampleCode}</code>
                </pre>
              </div>
            )}

            {section.highlight && (
              <div className="mt-4 rounded-xl border border-[#22d3ee]/25 bg-[#22d3ee]/[0.06] px-4 py-3 text-sm text-[#e4e4e7]">
                {section.highlight}
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Key Takeaway + Related Dictionary & Cases */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className={`${CALLOUT_TONES.emerald} p-6`}>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-emerald-300">
            Key Takeaway
          </p>
          <p className="mt-2 text-sm font-medium leading-relaxed text-white">
            {lesson.keyTakeaway}
          </p>
        </section>

        <section className={`${SURFACES.primaryCard} p-6`}>
          <h2 className="text-sm font-semibold text-white">
            Connected Dictionary Terms &amp; Real Breaches
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {lesson.relatedGlossarySlugs.map((termSlug) => {
              const term = getTermBySlug(termSlug);
              return (
                <Link
                  key={termSlug}
                  href={getDictionaryTermHref(termSlug)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  <BookOpen className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                  {term?.term ?? termSlug}
                </Link>
              );
            })}
            {lesson.relatedCaseSlugs.map((caseSlug) => {
              const item = getCaseBySlug(caseSlug);
              return (
                <Link
                  key={caseSlug}
                  href={`/cases/${caseSlug}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 transition-colors hover:border-rose-400/50 hover:text-white"
                >
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  {item?.title ?? caseSlug}
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      {/* Stateless 3-Question Self-Check Quiz */}
      <LessonQuiz questions={lesson.quiz} />

      <PrevNextNav
        ariaLabel="Lesson navigation"
        prev={
          prevLesson
            ? {
                href: `/learn/${prevLesson.slug}`,
                kicker: "Previous Lesson",
                title: `Lesson ${prevLesson.number}: ${prevLesson.title}`,
              }
            : {
                href: "/learn",
                kicker: "Module Overview",
                title: "Back to Module 1 Roadmap",
              }
        }
        next={
          nextLesson
            ? {
                href: `/learn/${nextLesson.slug}`,
                kicker:
                  currentModule && !currentModule.lessons.some((l) => l.slug === nextLesson.slug)
                    ? "Up Next · Start Module 2"
                    : "Next Lesson",
                title: `Lesson ${nextLesson.number}: ${nextLesson.title}`,
              }
            : {
                href: "/learn",
                kicker: "Curriculum Complete · All 25 Lessons",
                title: "Review Full Module 1 & 2 Roadmap",
                highlight: true,
              }
        }
      />

      {/* Final Lesson Completion Card */}
      {!nextLesson && (
        <section
          aria-label="Curriculum completion next steps"
          className={`${SURFACES.primaryCard} space-y-4 p-6 sm:p-8`}
        >
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-emerald-300">
            CURRICULUM MILESTONE · 25 / 25 LESSONS COMPLETE
          </p>
          <h2 className="font-sans text-2xl font-medium tracking-tight text-white">
            Apply Your Networking &amp; Protocol Skills to Real Breaches
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-300">
            You have traced packets from browser fetch() and CIDR masks through Wireshark, DNS records, HTTP/2 binary frames, HPACK compression, and QUIC. Put those mental models to work inside real breach post-mortems and A–Z security terminology.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <PrimaryCtaLink
              href="/cases"
              leadingIcon={<ShieldAlert className="h-4 w-4" aria-hidden="true" />}
            >
              Explore Real-World Breach Lab
            </PrimaryCtaLink>
            <SecondaryCtaLink
              href="/dictionary"
              leadingIcon={<BookOpen className="h-4 w-4 text-cyan-300" aria-hidden="true" />}
            >
              Browse A–Z Dictionary
            </SecondaryCtaLink>
          </div>
        </section>
      )}
    </article>
  );
}
