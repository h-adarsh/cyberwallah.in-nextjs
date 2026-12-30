import { existsSync } from "node:fs";
import path from "node:path";
import { CyberwallahImage } from "@/components/CyberwallahImage";
import { ImageLightbox } from "@/components/ImageLightbox";
import type { DpdpaModule } from "@/data/dpdpa-basics";
import { getImageDimensions } from "@/data/image-dimensions";

export interface DpdpaIllustrationProps {
  mod: DpdpaModule;
  priority?: boolean;
  zoomable?: boolean;
  caption?: string;
  sizes: string;
  className?: string;
}

export function DpdpaIllustration({
  mod,
  priority = false,
  zoomable = false,
  caption,
  sizes,
  className = "object-cover",
}: DpdpaIllustrationProps) {
  const diskPath = path.join(
    process.cwd(),
    "public",
    mod.image.replace(/^\//, ""),
  );
  const fileExists = existsSync(diskPath);

  if (fileExists) {
    const { width, height } = getImageDimensions(mod.image);
    const loading = priority ? "eager" : "lazy";
    const fetchPriority = priority ? "high" : undefined;

    if (zoomable) {
      return (
        <ImageLightbox
          src={mod.image}
          alt={mod.imageAlt}
          width={width}
          height={height}
          caption={caption ?? `Module ${mod.number} — ${mod.title}`}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding="async"
          sizes={sizes}
          imageClassName={`h-auto w-full ${className}`}
          buttonAriaLabel={`Zoom diagram: ${mod.title}`}
        />
      );
    }

    return (
      <CyberwallahImage
        src={mod.image}
        alt={mod.imageAlt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        sizes={sizes}
        fallbackIcon="file"
        wrapperClassName="w-full"
        className={`h-auto w-full ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={mod.imageAlt}
      className="flex aspect-video w-full flex-col justify-between bg-[radial-gradient(circle_at_50%_20%,#1e293b_0%,#0f172a_65%,#060911_100%)] p-4 sm:p-5"
    >
      <div className="mx-auto w-fit rounded-xl border border-cyan-400/30 bg-[#0b101b]/90 px-4 py-1.5 text-center">
        <p className="font-sans text-xs font-bold tracking-wide text-cyan-300">
          {mod.badge} · {mod.title}
        </p>
      </div>
      <p className="mx-auto max-w-md text-center text-xs leading-relaxed text-slate-300">
        {mod.cardSummary}
      </p>
      <div className="mx-auto w-fit rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-200">
        {mod.mnemonic.phrase}
      </div>
    </div>
  );
}
