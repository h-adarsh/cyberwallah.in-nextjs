import type { ReactNode } from "react";
import { CyberwallahImage } from "@/components/CyberwallahImage";
import { ImageLightbox } from "@/components/ImageLightbox";
import {
  BreadcrumbBar,
  type BreadcrumbItem,
} from "@/components/ui/BreadcrumbBar";
import { EYEBROW_PILL, type UiAccent } from "@/lib/ui-tokens";

interface HubHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: ReactNode;
  accent?: UiAccent;
  title: ReactNode;
  subtitle: ReactNode;
  actions?: ReactNode;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    zoomable?: boolean;
    caption?: string;
    buttonAriaLabel?: string;
  };
}

export function HubHero({
  breadcrumbs,
  eyebrow,
  accent = "cyan",
  title,
  subtitle,
  actions,
  image,
}: HubHeroProps) {
  return (
    <div className="mb-8 sm:mb-10">
      <BreadcrumbBar items={breadcrumbs} accentHover={accent} />

      <header className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <span className={`mb-3 max-w-full whitespace-nowrap ${EYEBROW_PILL[accent]}`}>
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-current"
              aria-hidden="true"
            />
            <span>{eyebrow}</span>
          </span>

          <h1 className="font-sans text-3xl font-bold leading-[1.12] tracking-tight text-white text-balance sm:text-4xl lg:text-[2.75rem]">
            {title}
          </h1>

          <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-slate-300 sm:text-base">
            {subtitle}
          </p>

          {actions && (
            <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center [&>*]:w-full sm:[&>*]:w-auto">
              {actions}
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0b101b] shadow-2xl shadow-black/40">
            {image.zoomable ? (
              <ImageLightbox
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                caption={image.caption}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                imageClassName="h-full w-full object-cover"
                buttonAriaLabel={image.buttonAriaLabel ?? "Zoom hero illustration"}
              />
            ) : (
              <CyberwallahImage
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                fallbackIcon="shield"
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </header>
    </div>
  );
}
