import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { CurriculumRoadmapBrowser } from "@/components/CurriculumRoadmapBrowser";
import { CURRICULUM_MODULES, MODULE_1_LESSONS, MODULE_2_LESSONS } from "@/data/curriculum";

export const metadata: Metadata = {
  title: "Learn Computer Networks, DNS, HTTP & QUIC — Interactive Modules | Cyberwallah",
  description:
    "Trace fetch() end-to-end across Module 1 (15 lessons: DNS, TCP/UDP, IPv4, MAC, DHCP, CIDR, 3D ARP, Routing & NAT, ICMP, MTU/MSS, Netcat) and Module 2 (10 lessons: Flow & Congestion Control, Wireshark, DNS & PTR/SPF/DKIM/DMARC, HTTP/1.1 HoL Blocking, Slowloris, HTTP/2 Binary Framing & HPACK, and QUIC/HTTP/3).",
  alternates: {
    canonical: "https://cyberwallah.in/learn",
  },
  openGraph: {
    title: "Learn Computer Networks, DNS, HTTP & QUIC — Interactive Modules | Cyberwallah",
    description:
      "Interactive computer networks & protocols curriculum from fetch() to QUIC.",
    url: "https://cyberwallah.in/learn",
    images: [{ url: "/og/heroes/learn-hero.jpg", width: 1200, height: 675 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Learn Computer Networks, DNS, HTTP & QUIC — Interactive Modules | Cyberwallah",
    images: ["/og/heroes/learn-hero.jpg"],
  },
};

export default function LearnPage() {
  const firstLesson = MODULE_1_LESSONS[0];
  const totalLessons = MODULE_1_LESSONS.length + MODULE_2_LESSONS.length;
  const totalLabs = CURRICULUM_MODULES.reduce(
    (sum, mod) => sum + mod.lessons.filter((l) => Boolean(l.labId)).length,
    0,
  );

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-6 pb-16 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-400"
      >
        <Link href="/" className="transition-colors hover:text-cyan-300">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-white">Learn</span>
      </nav>

      {/* Split Hero */}
      <header className="mb-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]"
              aria-hidden="true"
            />
            CYBERWALLAH CURRICULUM · {totalLessons} LESSONS · {totalLabs} INTERACTIVE LABS
          </span>

          <h1 className="mb-4 font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Computer Networks, DNS &amp; HTTP Protocols
          </h1>

          <p className="mb-7 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Beginner-first, purely interactive, zero logins or cookies. Start at Module 1 to trace a browser fetch() down to physical bits, then master TCP congestion, Wireshark, DNS spoofing defenses, HTTP/2 multiplexing, and QUIC in Module 2.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {firstLesson && (
              <Link
                href={`/learn/${firstLesson.slug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
              >
                <span>Start Lesson 1.1</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            <Link
              href="/basics/networks"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.08]"
            >
              <Compass className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
              <span>Start With Networks Basics</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0b101b] shadow-2xl shadow-cyan-500/10 lg:ml-auto lg:max-w-lg">
            <Image
              src="/images/heroes/learn-hero.webp"
              alt="Interactive illustration of computer networks, layered protocols, routers, and developers tracing data packets"
              width={2688}
              height={1512}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </header>

      <CurriculumRoadmapBrowser />
    </div>
  );
}
