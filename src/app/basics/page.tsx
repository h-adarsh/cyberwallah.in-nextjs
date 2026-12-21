import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Network, ShieldCheck } from "lucide-react";
import { ImageLightbox } from "@/components/ImageLightbox";
import {
  JsonLdScript,
  buildBreadcrumbJsonLd,
  buildLearningResourceJsonLd,
} from "@/components/JsonLd";
import { NETWORK_BEGINNER_SECTIONS, NETWORK_MODULES } from "@/data/networks";
import {
  SECURITY_BEGINNER_SECTIONS,
  SECURITY_MODULES,
} from "@/data/security-basics";

export const metadata: Metadata = {
  title: "Learn the Basics — Networking & Security for Beginners | Cyberwallah",
  description:
    "Zero heavy jargon—choose between Networking Basics (18 visual lessons across 3 modules) and Security Basics (18 visual lessons across 3 modules covering foundations, defense, and everyday app, browser & cloud safety).",
  alternates: {
    canonical: "https://cyberwallah.in/basics",
  },
  openGraph: {
    title: "Learn the Basics — Networking & Security for Beginners | Cyberwallah",
    description:
      "Plain-English Networking Basics & Security Basics with visual diagrams, memory tricks, and real-world takeaways.",
    url: "https://cyberwallah.in/basics",
    images: [{ url: "/og/basics-hero.jpg", width: 1024, height: 576 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Learn the Basics — Networking & Security for Beginners | Cyberwallah",
    description:
      "Plain-English Networking Basics & Security Basics with visual diagrams, memory tricks, and real-world takeaways.",
    images: ["/og/basics-hero.jpg"],
  },
};

export default function BasicsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "Basics", url: "https://cyberwallah.in/basics" },
  ]);

  const learningResourceJsonLd = buildLearningResourceJsonLd({
    name: "Learn the Basics — Networking & Security for Beginners",
    description:
      "Plain-English Networking Basics and Security Basics tracks with visual diagrams, memory tricks, and cybersecurity takeaways.",
    url: "https://cyberwallah.in/basics",
    imageUrl: "https://cyberwallah.in/og/basics-hero.jpg",
    learningResourceType: "Curriculum Hub",
  });

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-5 pb-14 sm:px-6 lg:px-8">
      <JsonLdScript data={breadcrumbJsonLd} />
      <JsonLdScript data={learningResourceJsonLd} />
      {/* Compact Side-by-Side Hero */}
      <header className="mb-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-3.5 flex flex-wrap items-center gap-2 text-xs text-slate-400"
          >
            <Link href="/" className="transition-colors hover:text-cyan-300">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white">Basics</span>
          </nav>

          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]"
              aria-hidden="true"
            />
            <span>START HERE · BEGINNER TRACKS</span>
          </span>

          <h1 className="mb-3 font-sans text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px]">
            Learn the Basics, Visually.
          </h1>

          <p className="max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Zero heavy jargon—choose a beginner track below to explore plain-English
            networking and cybersecurity with cute isometric diagrams, memory tricks,
            and real-world security takeaways.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0b101b] shadow-2xl shadow-cyan-500/10 lg:ml-auto lg:max-w-[440px]">
            <ImageLightbox
              src="/images/basics-hero.webp"
              alt="Students learning networking and cybersecurity visually on Cyberwallah"
              width={1024}
              height={576}
              caption="Learn Networking & Cybersecurity Visually on Cyberwallah"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              imageClassName="h-auto w-full object-cover"
              buttonAriaLabel="Zoom Basics hero illustration"
            />
          </div>
        </div>
      </header>

      {/* Two Big Track Cards */}
      <section
        aria-label="Beginner curriculum tracks"
        className="grid grid-cols-1 gap-5 md:grid-cols-2"
      >
        {/* Networking Basics Card */}
        <article className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b101b]/80 p-5 backdrop-blur-xl transition-colors hover:border-cyan-500/30 sm:p-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-300">
                <Network className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wide text-cyan-300">
                {NETWORK_MODULES.length} Modules · {NETWORK_BEGINNER_SECTIONS.length}{" "}
                Visual Lessons
              </span>
            </div>

            <h2 className="font-sans text-2xl font-bold tracking-tight text-white">
              Networking Basics
            </h2>

            <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
              Follow how data actually travels—from packets, IP/MAC addresses, ports,
              TCP vs. UDP, and OSI layers to DNS, firewalls, VPNs, Wi-Fi locks, and
              the full URL journey.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/basics/networks"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
            >
              <span>Open Networking Basics</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </article>

        {/* Security Basics Card */}
        <article className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b101b]/80 p-5 backdrop-blur-xl transition-colors hover:border-cyan-500/30 sm:p-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#818cf8]/30 bg-[#6366f1]/15 text-[#a5b4fc]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center rounded-full border border-[#59d499]/25 bg-[#59d499]/10 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wide text-[#59d499]">
                {SECURITY_MODULES.length} Modules · {SECURITY_BEGINNER_SECTIONS.length}{" "}
                Visual Lessons
              </span>
            </div>

            <h2 className="font-sans text-2xl font-bold tracking-tight text-white">
              Security Basics
            </h2>

            <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
              Understand core cybersecurity foundations—the CIA Triad, Encoding vs.
              Hashing vs. Encryption, Phishing, Malware types, AuthN vs. AuthZ, and
              CWE/CVE/CVSS.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/basics/security"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-cyan-500/30 hover:bg-white/[0.08] hover:text-white"
            >
              <span>Open Security Basics</span>
              <ArrowRight className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
}
