import type { Metadata } from "next";
import Link from "next/link";
import { CyberwallahImage } from "@/components/CyberwallahImage";
import { OpenSearchButton } from "@/components/OpenSearchButton";
import { PrimaryCtaLink, SecondaryCtaLink } from "@/components/ui/Button";
import { getImageDimensions } from "@/data/image-dimensions";
import { EYEBROW_PILL, PAGE_CONTAINER } from "@/lib/ui-tokens";

export const metadata: Metadata = {
  title: {
    absolute: "Page Not Found | Cyberwallah.in",
  },
  description:
    "The page you requested could not be found. Explore Cyberwallah visual basics, breach lab case studies, OWASP guides, or search the entire site.",
  robots: {
    index: false,
    follow: true,
  },
};

const LOST_PACKET_SRC = "/images/heroes/not-found-lost-packet.webp";
const LOST_PACKET_DIMS = getImageDimensions(LOST_PACKET_SRC);

export default function NotFoundPage() {
  return (
    <div className={`${PAGE_CONTAINER.detail} flex flex-col items-center text-center`}>
      <span className={EYEBROW_PILL.cyan}>
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
        <span>404 · Page Not Found</span>
      </span>

      <div className="mx-auto mt-6 w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-[#0b101b] aspect-[16/9] shadow-2xl shadow-black/50">
        <CyberwallahImage
          src={LOST_PACKET_SRC}
          alt="Lost Packet — 404 illustration showing a confused cartoon data envelope holding a map near a friendly router"
          width={LOST_PACKET_DIMS.width}
          height={LOST_PACKET_DIMS.height}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          fallbackIcon="network"
          className="h-full w-full object-cover"
        />
      </div>

      <h1 className="mt-7 font-sans text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
        This Packet Got Lost Along the Way
      </h1>

      <p className="mt-3 max-w-xl font-sans text-base leading-relaxed text-slate-300">
        The page may have moved or the URL has a typo. Jump back to a track or search the
        whole site.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <PrimaryCtaLink href="/basics">Explore Visual Basics</PrimaryCtaLink>
        <SecondaryCtaLink href="/cases">Browse Breach Lab</SecondaryCtaLink>
        <OpenSearchButton />
        <Link
          href="/"
          className="inline-flex min-h-[42px] items-center px-3 font-sans text-sm font-medium text-slate-300 underline-offset-4 transition-colors hover:text-cyan-300 hover:underline"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
