import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock,
  HelpCircle,
  Lightbulb,
  ShieldAlert,
} from "lucide-react";
import CopyLinkButton from "@/components/CopyLinkButton";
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
import { getCaseBySlug } from "@/data/cases";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";
import {
  ALL_CURRICULUM_LESSONS,
  getLessonBySlug,
  getModuleForLessonSlug,
} from "@/data/curriculum";
import { getTermBySlug } from "@/data/glossary";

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

  return (
    <article className="mx-auto w-full max-w-5xl space-y-10 px-4 pt-8 pb-20 sm:px-6 lg:px-8">
      {/* Breadcrumb + Quick Lesson Switcher */}
      <div className="mb-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-slate-400"
        >
          <Link
            href="/learn"
            className="transition-colors hover:text-cyan-300"
          >
            Learn
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={currentModule ? `/learn#${currentModule.id}-roadmap` : "/learn"}
            className="transition-colors hover:text-cyan-300"
          >
            {currentModule ? currentModule.badge.split(" · ")[0] : "Module 1"}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-white">
            Lesson {lesson.number}
          </span>
        </nav>

        <LessonSwitcher
          currentSlug={lesson.slug}
          currentNumber={lesson.number}
        />
      </div>

      {/* Story Header */}
      <header className="ray-card ray-card-edge p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
              Lesson {lesson.number}
            </span>
            <span className="inline-flex items-center gap-1 text-[#9c9c9d]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {lesson.readTime}
            </span>
          </div>

          <CopyLinkButton
            url={`/learn/${lesson.slug}`}
            label="Copy Lesson Link"
            className="rounded-lg px-3 py-2 text-xs font-medium"
          />
        </div>

        <h1 className="mt-5 text-3xl font-normal leading-[1.14] tracking-tight text-white sm:text-4xl">
          {lesson.title}
        </h1>

        <p className="mt-3 text-base leading-[1.7] text-[#d4d4d8]">
          {lesson.hook}
        </p>

        {/* Everyday Society / Postal Analogy */}
        <div className="mt-6 rounded-2xl border border-[#ff3d8b]/25 bg-[#ff3d8b]/[0.06] p-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#ff86b7]">
            <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{lesson.analogy.title}</span>
          </div>
          <p className="mt-2 text-sm leading-[1.7] text-[#e4e4e7]">
            {lesson.analogy.body}
          </p>
        </div>
      </header>

      {/* 30-Second Jargon Decoder */}
      <section aria-labelledby="jargon-heading" className="ray-card p-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#22d3ee]">
          <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <h2 id="jargon-heading">30-Second Jargon Decoder</h2>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {lesson.jargonDecoder.map((entry) => (
            <div
              key={entry.term}
              className="rounded-xl border border-[#1b1c1e] bg-[#0b0c0e] p-4"
            >
              <h3 className="text-sm font-semibold text-white">{entry.term}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#b4b4b8]">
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
        <section className="rounded-2xl border border-[#59d499]/30 bg-[#59d499]/[0.07] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#59d499]">
            Key Takeaway
          </p>
          <p className="mt-2 text-sm font-medium leading-relaxed text-white">
            {lesson.keyTakeaway}
          </p>
        </section>

        <section className="ray-card p-6">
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
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#e4e4e7] transition-colors hover:border-[#22d3ee]/40 hover:text-[#22d3ee]"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#22d3ee]" />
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
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#ff3d8b]/30 bg-[#ff3d8b]/10 px-3 py-1.5 text-xs font-medium text-[#ff86b7] transition-colors hover:border-[#ff3d8b]/50 hover:text-white"
                >
                  <ShieldAlert className="h-3.5 w-3.5" />
                  {item?.title ?? caseSlug}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      {/* Stateless 3-Question Self-Check Quiz */}
      <LessonQuiz questions={lesson.quiz} />

      {/* Previous / Next Lesson Navigation */}
      <nav
        aria-label="Lesson navigation"
        className="grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2"
      >
        {prevLesson ? (
          <Link
            href={`/learn/${prevLesson.slug}`}
            className="ray-card group flex flex-col justify-between p-5 transition-colors hover:border-[#22d3ee]/40"
          >
            <span className="inline-flex items-center gap-1 text-xs text-[#9c9c9d]">
              <ArrowLeft className="h-3.5 w-3.5" />
              Previous Lesson
            </span>
            <span className="mt-1.5 text-sm font-medium text-white group-hover:text-[#22d3ee]">
              Lesson {prevLesson.number}: {prevLesson.title}
            </span>
          </Link>
        ) : (
          <Link
            href="/learn"
            className="ray-card group flex flex-col justify-between p-5 transition-colors hover:border-[#22d3ee]/40"
          >
            <span className="inline-flex items-center gap-1 text-xs text-[#9c9c9d]">
              <ArrowLeft className="h-3.5 w-3.5" />
              Module Overview
            </span>
            <span className="mt-1.5 text-sm font-medium text-white group-hover:text-[#22d3ee]">
              Back to Module 1 Roadmap
            </span>
          </Link>
        )}

        {nextLesson ? (
          <Link
            href={`/learn/${nextLesson.slug}`}
            className="ray-card ray-card-edge group flex flex-col justify-between gap-3 p-5 text-left transition-colors hover:border-[#22d3ee]/45"
          >
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold uppercase tracking-[0.05em] text-[#22d3ee]">
                {currentModule && !currentModule.lessons.some((l) => l.slug === nextLesson.slug)
                  ? "Up Next · Start Module 2"
                  : "Up Next"}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[#22d3ee] transition-transform group-hover:translate-x-1" />
            </div>
            <div>
              <p className="text-sm font-medium text-white group-hover:text-[#22d3ee]">
                Lesson {nextLesson.number}: {nextLesson.title}
              </p>
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#9c9c9d]">
                {nextLesson.subtitle}
              </p>
            </div>
            {nextLesson.labTitle && (
              <span className="w-fit rounded-md border border-[#ff3d8b]/30 bg-[#ff3d8b]/10 px-2 py-0.5 text-[11px] font-medium text-[#ff86b7]">
                {nextLesson.labTitle}
              </span>
            )}
          </Link>
        ) : (
          <Link
            href="/learn"
            className="ray-card group flex flex-col justify-between p-5 text-right transition-colors hover:border-[#59d499]/40"
          >
            <span className="inline-flex items-center justify-end gap-1 text-xs text-[#59d499]">
              Curriculum Complete · All 25 Lessons
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <span className="mt-1.5 text-sm font-medium text-white group-hover:text-[#59d499]">
              Review Full Module 1 &amp; 2 Roadmap
            </span>
          </Link>
        )}
      </nav>

      {/* Final Lesson Completion Card */}
      {!nextLesson && (
        <section
          aria-label="Curriculum completion next steps"
          className="ray-card ray-card-edge space-y-4 p-6 sm:p-8"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#59d499]">
            CURRICULUM MILESTONE · 25 / 25 LESSONS COMPLETE
          </p>
          <h2 className="text-2xl font-medium tracking-tight text-white">
            Apply Your Networking &amp; Protocol Skills to Real Breaches
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-[#d4d4d8]">
            You have traced packets from browser fetch() and CIDR masks through Wireshark, DNS records, HTTP/2 binary frames, HPACK compression, and QUIC. Put those mental models to work inside real breach post-mortems and A–Z security terminology.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/cases"
              className="ray-btn-mist inline-flex min-h-[42px] items-center gap-2 px-5 text-sm font-medium"
            >
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              <span>Explore Real-World Breach Lab</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/dictionary"
              className="ray-btn-dark inline-flex min-h-[42px] items-center gap-2 border border-[#2f3031] px-5 text-sm font-medium text-[#e4e4e7] transition hover:text-white"
            >
              <BookOpen className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
              <span>Browse A–Z Dictionary</span>
            </Link>
          </div>
        </section>
      )}
    </article>
  );
}
