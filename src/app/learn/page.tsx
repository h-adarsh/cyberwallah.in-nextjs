import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CurriculumRoadmapBrowser } from "@/components/CurriculumRoadmapBrowser";
import { CURRICULUM_MODULES, MODULE_1_LESSONS, MODULE_2_LESSONS } from "@/data/curriculum";

export const metadata: Metadata = {
  title: "Learn Computer Networks, DNS, HTTP & QUIC — Interactive Modules | Cyberwallah",
  description:
    "Trace fetch() end-to-end across Module 1 (15 lessons: DNS, TCP/UDP, IPv4, MAC, DHCP, CIDR, 3D ARP, Routing & NAT, ICMP, MTU/MSS, Netcat) and Module 2 (10 lessons: Flow & Congestion Control, Wireshark, DNS & PTR/SPF/DKIM/DMARC, HTTP/1.1 HoL Blocking, Slowloris, HTTP/2 Binary Framing & HPACK, and QUIC/HTTP/3).",
  alternates: {
    canonical: "https://cyberwallah.in/learn",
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
    <div className="mx-auto w-full space-y-10 px-4 pt-24 pb-16 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="space-y-6">
        <div className="max-w-4xl">
          <span className="ray-badge inline-flex items-center gap-2 border border-[#2f3031] px-2.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#22d3ee]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]"
              aria-hidden="true"
            />
            CYBERWALLAH CURRICULUM · {totalLessons} LESSONS · {totalLabs} INTERACTIVE LABS
          </span>

          <h1 className="mt-4 text-3xl font-normal tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
            Computer Networks, DNS &amp; HTTP Protocols
          </h1>

          <p className="mt-4 text-base leading-[1.7] text-[#d4d4d8] sm:text-lg">
            Beginner-first, purely interactive, zero logins or cookies. Start at Module 1 to trace a browser fetch() down to physical bits, then master TCP congestion, Wireshark, DNS spoofing defenses, HTTP/2 multiplexing, and QUIC in Module 2.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {firstLesson && (
              <Link
                href={`/learn/${firstLesson.slug}`}
                className="ray-btn-mist inline-flex min-h-[42px] items-center gap-2 px-5 text-sm font-medium"
              >
                <span>Start Lesson 1.1</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </header>

      <CurriculumRoadmapBrowser />
    </div>
  );
}
