import type { Metadata } from "next";
import { Compass } from "lucide-react";
import { CurriculumRoadmapBrowser } from "@/components/CurriculumRoadmapBrowser";
import { JsonLdScript, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { PrimaryCtaLink, SecondaryCtaLink } from "@/components/ui/Button";
import { HubHero } from "@/components/ui/HubHero";
import { PAGE_CONTAINER } from "@/lib/ui-tokens";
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

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://cyberwallah.in/" },
    { name: "Lessons", url: "https://cyberwallah.in/learn" },
  ]);

  return (
    <div className={PAGE_CONTAINER.hub}>
      <JsonLdScript data={breadcrumbJsonLd} />
      <HubHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Lessons" }]}
        eyebrow={
          <>
            <span className="sm:hidden">
              {totalLessons} Lessons · {totalLabs} Labs
            </span>
            <span className="hidden sm:inline">
              Cyberwallah Curriculum · {totalLessons} Lessons · {totalLabs} Interactive Labs
            </span>
          </>
        }
        title="Computer Networks, DNS & HTTP Protocols"
        subtitle="Beginner-first, purely interactive, zero logins. Trace a browser fetch() down to physical bits in Module 1, then master TCP congestion, Wireshark, DNS security, HTTP/2, and QUIC in Module 2."
        actions={
          <>
            {firstLesson && (
              <PrimaryCtaLink href={`/learn/${firstLesson.slug}`}>
                Start Lesson 1.1
              </PrimaryCtaLink>
            )}
            <SecondaryCtaLink
              href="/basics/networks"
              leadingIcon={<Compass className="h-4 w-4 text-cyan-300" aria-hidden="true" />}
            >
              Start With Networks Basics
            </SecondaryCtaLink>
          </>
        }
        image={{
          src: "/images/heroes/learn-hero.webp",
          alt: "Interactive illustration of computer networks, layered protocols, routers, and developers tracing data packets",
          width: 2688,
          height: 1512,
        }}
      />

      <CurriculumRoadmapBrowser />
    </div>
  );
}
