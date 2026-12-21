import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, ShieldCheck } from "lucide-react";
import {
  JsonLdScript,
  buildBreadcrumbJsonLd,
  buildLearningResourceJsonLd,
} from "@/components/JsonLd";
import { NetworkIllustration } from "@/components/NetworkIllustration";
import {
  NETWORK_HERO_META,
  NETWORK_MODULES,
  NETWORK_MODULE_1_SECTIONS,
} from "@/data/networks";

export const metadata: Metadata = {
  title: "Networks for Beginners — How the Internet & Security Work | Cyberwallah",
  description:
    "Learn how the internet actually works in plain English—with simple pictures across Module 1 (packets, IP/MAC, ports, TCP/UDP, OSI, HTTPS), Module 2 (DNS, NAT, firewalls, VPNs, Ping/Traceroute, attacks), and Module 3 (public/private IP, WPA2/WPA3, bandwidth/latency, cookies, encryption, URL journey).",
  alternates: {
    canonical: "https://cyberwallah.in/basics/networks",
  },
  openGraph: {
    title: "Networks for Beginners — How the Internet & Security Work | Cyberwallah",
    description:
      "Learn how the internet works in plain English across 18 visual lessons and 3 modules.",
    url: "https://cyberwallah.in/basics/networks",
    images: [{ url: "/og/networks/how-data-travels.jpg", width: 1200, height: 675 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Networks for Beginners — How the Internet & Security Work | Cyberwallah",
    images: ["/og/networks/how-data-travels.jpg"],
  },
};

export default function NetworksPage() {
  const firstSection = NETWORK_MODULE_1_SECTIONS[0];
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "Basics", url: "https://cyberwallah.in/basics" },
    { name: "Networking Basics", url: "https://cyberwallah.in/basics/networks" },
  ]);
  const learningResourceJsonLd = buildLearningResourceJsonLd({
    name: NETWORK_HERO_META.title,
    description: NETWORK_HERO_META.subtitle,
    url: "https://cyberwallah.in/basics/networks",
    imageUrl: "https://cyberwallah.in/og/networks/how-data-travels.jpg",
    learningResourceType: "Course Module Collection",
  });

  return (
    <div className="mx-auto w-full max-w-7xl space-y-14 px-4 pt-10 pb-20 sm:px-6 lg:px-8">
      <JsonLdScript data={breadcrumbJsonLd} />
      <JsonLdScript data={learningResourceJsonLd} />
      {/* Hero */}
      <header className="max-w-3xl">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-400"
        >
          <Link href="/" className="transition-colors hover:text-cyan-300">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/basics" className="transition-colors hover:text-cyan-300">
            Basics
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-white">Networking Basics</span>
        </nav>

        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]"
            aria-hidden="true"
          />
          {NETWORK_HERO_META.badge}
        </span>

        <h1 className="mb-4 font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {NETWORK_HERO_META.title}
        </h1>

        <p className="mb-7 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          {NETWORK_HERO_META.subtitle}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {firstSection && (
            <Link
              href={`/basics/networks/${firstSection.slug}`}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
            >
              <span>Start Section 1.1</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.08]"
          >
            <Compass className="h-4 w-4 text-[#818cf8]" aria-hidden="true" />
            <span>Engineering Deep-Dives (/learn)</span>
          </Link>
        </div>
      </header>

        {/* Module 1 & Module 2 Stacked Sections */}
        <div className="space-y-14">
          {NETWORK_MODULES.map((mod) => (
            <section
              key={mod.id}
              id={mod.id}
              aria-labelledby={`networks-${mod.id}-heading`}
              className="space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                <div>
                  <h2
                    id={`networks-${mod.id}-heading`}
                    className="font-sans text-xl font-semibold tracking-tight text-white sm:text-2xl"
                  >
                    {mod.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-400">{mod.subtitle}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-sans text-xs font-medium text-slate-300">
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-[#22d3ee]"
                    aria-hidden="true"
                  />
                  <span>{mod.lessonBadge}</span>
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {mod.sections.map((section) => (
                  <Link
                    key={section.slug}
                    href={`/basics/networks/${section.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b101b]/80 p-4 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-500/30"
                  >
                    <div className="space-y-4">
                      {/* Illustration Preview */}
                      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#070b14]">
                        <NetworkIllustration
                          section={section}
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>

                      {/* Section Badge & Text */}
                      <div className="space-y-2 px-1">
                        <span className="inline-flex items-center rounded-md border border-[#22d3ee]/30 bg-[#22d3ee]/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold uppercase tracking-[0.06em] text-[#67e8f9]">
                          {section.badge}
                        </span>

                        <h3 className="font-sans text-lg font-semibold leading-snug text-white transition-colors group-hover:text-[#67e8f9]">
                          {section.title}
                        </h3>

                        <p className="line-clamp-3 text-sm leading-relaxed text-slate-300">
                          {section.cardSummary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] px-1 pt-3.5 font-sans text-sm font-semibold text-[#22d3ee]">
                      <span>Start Lesson →</span>
                      <span className="text-xs font-medium text-slate-400">
                        {section.steps.length} steps
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
  );
}
