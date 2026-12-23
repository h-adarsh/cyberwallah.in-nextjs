import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Network, Scale, ShieldCheck } from "lucide-react";
import {
  JsonLdScript,
  buildBreadcrumbJsonLd,
  buildLearningResourceJsonLd,
} from "@/components/JsonLd";
import { HubHero } from "@/components/ui/HubHero";
import { PAGE_CONTAINER, SURFACES } from "@/lib/ui-tokens";
import { DPDPA_MODULES } from "@/data/dpdpa-basics";
import { NETWORK_BEGINNER_SECTIONS, NETWORK_MODULES } from "@/data/networks";
import {
  SECURITY_BEGINNER_SECTIONS,
  SECURITY_MODULES,
} from "@/data/security-basics";

export const metadata: Metadata = {
  title: "Learn the Basics — Networking, Security & DPDPA",
  description:
    "Zero heavy jargon—choose between Networking Basics (18 visual lessons), Security Basics (18 visual lessons), and DPDPA Basics (6 visual modules covering India's DPDP Act 2023 & Rules 2025).",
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
    name: "Learn the Basics — Networking, Security & DPDPA",
    description:
      "Plain-English Networking Basics, Security Basics, and India DPDPA privacy law tracks with isometric diagrams, memory tricks, and real-world takeaways.",
    url: "https://cyberwallah.in/basics",
    imageUrl: "https://cyberwallah.in/og/basics-hero.jpg",
    learningResourceType: "Curriculum Hub",
  });

  return (
    <div className={PAGE_CONTAINER.hub}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <JsonLdScript data={learningResourceJsonLd} />

      <HubHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Basics" }]}
        eyebrow="Start Here · Beginner Tracks"
        title="Learn the Basics, Visually."
        subtitle="Zero heavy jargon—choose a beginner track below to explore plain-English networking, cybersecurity, and India's DPDPA privacy law with isometric diagrams, memory tricks, and real-world takeaways."
        image={{
          src: "/images/basics-hero.webp",
          alt: "Students learning networking and cybersecurity visually on Cyberwallah",
          width: 1024,
          height: 576,
          zoomable: true,
          caption: "Learn Networking & Cybersecurity Visually on Cyberwallah",
          buttonAriaLabel: "Zoom Basics hero illustration",
        }}
      />

      {/* Three Beginner Track Cards */}
      <section
        aria-label="Beginner curriculum tracks"
        className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {/* Networking Basics Card */}
        <article
          className={`${SURFACES.primaryCard} flex flex-col justify-between p-5 transition-all hover:border-cyan-400/40 hover:shadow-lg hover:shadow-cyan-500/10 sm:p-6`}
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-300">
                <Network className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wide text-cyan-300">
                {NETWORK_MODULES.length} Modules · {NETWORK_BEGINNER_SECTIONS.length}{" "}
                Visual Lessons
              </span>
            </div>

            <h2 className="font-sans text-2xl font-bold tracking-tight text-white">
              Networking Basics
            </h2>

            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Follow how data actually travels—from packets, IP/MAC addresses, ports,
              TCP vs. UDP, and OSI layers to DNS, firewalls, VPNs, Wi-Fi locks, and
              the full URL journey.
            </p>
          </div>

          <div className="mt-6 pt-2">
            <Link
              href="/basics/networks"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-5 py-2.5 font-sans text-sm font-semibold text-cyan-200 transition hover:border-transparent hover:bg-gradient-to-r hover:from-cyan-400 hover:to-sky-500 hover:text-slate-950 hover:shadow-lg hover:shadow-cyan-500/25"
            >
              <span>Open Networking Basics</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </article>

        {/* Security Basics Card */}
        <article
          className={`${SURFACES.primaryCard} flex flex-col justify-between p-5 transition-all hover:border-violet-400/45 hover:shadow-lg hover:shadow-violet-500/15 sm:p-6`}
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-300">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wide text-indigo-300">
                {SECURITY_MODULES.length} Modules · {SECURITY_BEGINNER_SECTIONS.length}{" "}
                Visual Lessons
              </span>
            </div>

            <h2 className="font-sans text-2xl font-bold tracking-tight text-white">
              Security Basics
            </h2>

            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Understand core cybersecurity foundations—the CIA Triad, Encoding vs.
              Hashing vs. Encryption, Phishing, Malware types, AuthN vs. AuthZ, and
              CWE/CVE/CVSS.
            </p>
          </div>

          <div className="mt-6 pt-2">
            <Link
              href="/basics/security"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-indigo-400/35 bg-indigo-500/10 px-5 py-2.5 font-sans text-sm font-semibold text-indigo-200 transition hover:border-transparent hover:bg-gradient-to-r hover:from-indigo-400 hover:to-violet-400 hover:text-slate-950 hover:shadow-lg hover:shadow-violet-500/25"
            >
              <span>Open Security Basics</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </article>

        {/* DPDPA Basics Card */}
        <article
          className={`${SURFACES.primaryCard} flex flex-col justify-between p-5 transition-all hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-500/10 sm:p-6 md:col-span-2 lg:col-span-1`}
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-300">
                <Scale className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wide text-amber-300">
                {DPDPA_MODULES.length} Modules · India Privacy Law
              </span>
            </div>

            <h2 className="font-sans text-2xl font-bold tracking-tight text-white">
              DPDPA Basics
            </h2>

            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Learn India&apos;s DPDP Act 2023 &amp; Rules 2025 plainly—4 characters
              (P-F-P-C), consent &amp; rights, SDF governance, 0-6-72 breach clocks,
              Rule 6 security, and AI compliance.
            </p>
          </div>

          <div className="mt-6 pt-2">
            <Link
              href="/basics/dpdpa"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-amber-400/35 bg-amber-500/10 px-5 py-2.5 font-sans text-sm font-semibold text-amber-200 transition hover:border-transparent hover:bg-gradient-to-r hover:from-amber-400 hover:to-orange-400 hover:text-slate-950 hover:shadow-lg hover:shadow-amber-500/25"
            >
              <span>Open DPDPA Basics</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
}
