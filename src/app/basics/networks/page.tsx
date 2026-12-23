import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, ShieldCheck } from "lucide-react";
import {
  JsonLdScript,
  buildBreadcrumbJsonLd,
  buildLearningResourceJsonLd,
} from "@/components/JsonLd";
import { NetworkIllustration } from "@/components/NetworkIllustration";
import { BreadcrumbBar } from "@/components/ui/BreadcrumbBar";
import { PrimaryCtaLink, SecondaryCtaLink } from "@/components/ui/Button";
import {
  NETWORK_HERO_META,
  NETWORK_MODULES,
  NETWORK_MODULE_1_SECTIONS,
} from "@/data/networks";
import { EYEBROW_PILL, PAGE_CONTAINER, SURFACES } from "@/lib/ui-tokens";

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
    <div className={`${PAGE_CONTAINER.hub} space-y-14`}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <JsonLdScript data={learningResourceJsonLd} />
      {/* Hero */}
      <header className="max-w-3xl">
        <BreadcrumbBar
          items={[
            { label: "Basics", href: "/basics" },
            { label: "Networking Basics" },
          ]}
        />

        <span className={`${EYEBROW_PILL.cyan} mb-4`}>
          <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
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
            <PrimaryCtaLink href={`/basics/networks/${firstSection.slug}`}>
              Start Section 1.1
            </PrimaryCtaLink>
          )}
          <SecondaryCtaLink
            href="/learn"
            leadingIcon={<Compass className="h-4 w-4 text-indigo-300" aria-hidden="true" />}
          >
            Engineering Deep-Dives
          </SecondaryCtaLink>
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
              <div className={`flex flex-wrap items-center justify-between gap-3 border-b ${SURFACES.divider} pb-4`}>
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
                    className="h-3.5 w-3.5 text-cyan-300"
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
                    className={`group flex flex-col justify-between ${SURFACES.primaryCard} p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:shadow-lg hover:shadow-cyan-500/10`}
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
                        <span className="inline-flex items-center rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold uppercase tracking-[0.06em] text-cyan-300">
                          {section.badge}
                        </span>

                        <h3 className="font-sans text-lg font-semibold leading-snug text-white transition-colors group-hover:text-cyan-300">
                          {section.title}
                        </h3>

                        <p className="line-clamp-3 text-sm leading-relaxed text-slate-300">
                          {section.cardSummary}
                        </p>
                      </div>
                    </div>

                    <div className={`mt-5 flex items-center justify-between border-t ${SURFACES.divider} px-1 pt-3.5 font-sans text-sm font-semibold text-cyan-300`}>
                      <span className="inline-flex items-center gap-1.5">
                        <span>Start Lesson</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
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
