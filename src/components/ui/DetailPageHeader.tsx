import type { ReactNode } from "react";
import CopyLinkButton from "@/components/CopyLinkButton";
import {
  BreadcrumbBar,
  type BreadcrumbItem,
} from "@/components/ui/BreadcrumbBar";
import type { UiAccent } from "@/lib/ui-tokens";

interface DetailPageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  breadcrumbActions?: ReactNode;
  accent?: UiAccent;
  metaLeft: ReactNode;
  copyUrl?: string;
  copyLabel?: string;
  title: ReactNode;
  intro?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
}

export function DetailPageHeader({
  breadcrumbs,
  breadcrumbActions,
  accent = "cyan",
  metaLeft,
  copyUrl,
  copyLabel = "Copy Link",
  title,
  intro,
  actions,
  children,
}: DetailPageHeaderProps) {
  return (
    <header className="space-y-4 border-b border-white/[0.08] pb-8">
      <BreadcrumbBar
        items={breadcrumbs}
        actions={breadcrumbActions}
        accentHover={accent}
      />

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 min-w-0 flex-1 font-sans text-xs">
          {metaLeft}
        </div>

        {copyUrl && (
          <CopyLinkButton
            url={copyUrl}
            label={copyLabel}
            className="shrink-0 self-start min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-medium"
          />
        )}
      </div>

      <h1 className="font-sans text-3xl font-bold leading-[1.15] tracking-tight text-white text-balance sm:text-4xl">
        {title}
      </h1>

      {intro && (
        <p className="max-w-3xl font-sans text-base leading-relaxed text-slate-300">
          {intro}
        </p>
      )}

      {actions && (
        <div className="flex flex-wrap items-center gap-3 pt-1">{actions}</div>
      )}

      {children}
    </header>
  );
}
