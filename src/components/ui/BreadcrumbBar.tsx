import Link from "next/link";
import type { ReactNode } from "react";
import type { UiAccent } from "@/lib/ui-tokens";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbBarProps {
  items: BreadcrumbItem[];
  actions?: ReactNode;
  accentHover?: UiAccent;
}

const HOVER_CLASSES: Record<UiAccent, string> = {
  cyan: "hover:text-cyan-300",
  indigo: "hover:text-indigo-300",
  amber: "hover:text-amber-300",
};

export function BreadcrumbBar({
  items,
  actions,
  accentHover = "cyan",
}: BreadcrumbBarProps) {
  const normalizedItems: BreadcrumbItem[] =
    items[0]?.label === "Home"
      ? items
      : [{ label: "Home", href: "/" }, ...items];

  const hoverClass = HOVER_CLASSES[accentHover];

  return (
    <div className="mb-5 flex min-h-[32px] flex-wrap items-start justify-between gap-3 sm:mb-6">
      <nav
        aria-label="Breadcrumb"
        className="flex min-h-[32px] flex-wrap items-center gap-x-2 gap-y-1 font-sans text-xs font-medium text-slate-400"
      >
        {normalizedItems.map((item, idx) => {
          const isLast = idx === normalizedItems.length - 1;
          return (
            <span
              key={`${item.label}-${idx}`}
              className="inline-flex items-center gap-2"
            >
              {idx > 0 && (
                <span aria-hidden="true" className="text-slate-600">
                  /
                </span>
              )}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`py-1 transition-colors ${hoverClass}`}
                >
                  {item.label}
                </Link>
              ) : (
                <span className="py-1 text-white">{item.label}</span>
              )}
            </span>
          );
        })}
      </nav>

      {actions && (
        <div className="flex flex-wrap items-center gap-2">{actions}</div>
      )}
    </div>
  );
}
