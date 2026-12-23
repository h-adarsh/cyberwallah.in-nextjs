import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  PREV_NEXT_CARD_CLASS,
  primaryCtaClass,
  secondaryCtaClass,
  type UiAccent,
} from "@/lib/ui-tokens";

interface PrimaryCtaLinkProps {
  href: string;
  children: ReactNode;
  accent?: UiAccent;
  leadingIcon?: ReactNode;
  showArrow?: boolean;
  className?: string;
}

export function PrimaryCtaLink({
  href,
  children,
  accent = "cyan",
  leadingIcon,
  showArrow = true,
  className = "",
}: PrimaryCtaLinkProps) {
  const classes = primaryCtaClass(accent, className);
  const content = (
    <>
      {leadingIcon}
      <span>{children}</span>
      {showArrow && <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
    </>
  );

  if (href.startsWith("#")) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

interface SecondaryCtaLinkProps {
  href: string;
  children: ReactNode;
  leadingIcon?: ReactNode;
  className?: string;
}

export function SecondaryCtaLink({
  href,
  children,
  leadingIcon,
  className = "",
}: SecondaryCtaLinkProps) {
  const classes = secondaryCtaClass(className);
  const content = (
    <>
      {leadingIcon}
      <span>{children}</span>
    </>
  );

  if (href.startsWith("#")) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

interface PrevNextNavProps {
  ariaLabel?: string;
  prev?: { href: string; kicker: string; title: string } | null;
  next?: { href: string; kicker: string; title: string; highlight?: boolean } | null;
  accent?: UiAccent;
}

const ACCENT_NEXT_TEXT: Record<UiAccent, string> = {
  cyan: "text-cyan-300",
  indigo: "text-indigo-300",
  amber: "text-amber-300",
};

const ACCENT_HOVER_BORDER: Record<UiAccent, string> = {
  cyan: "hover:border-cyan-400/40",
  indigo: "hover:border-violet-400/40",
  amber: "hover:border-amber-400/40",
};

export function PrevNextNav({
  ariaLabel = "Sequence navigation",
  prev,
  next,
  accent = "cyan",
}: PrevNextNavProps) {
  return (
    <nav
      aria-label={ariaLabel}
      className="grid gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-2"
    >
      {prev ? (
        <Link
          href={prev.href}
          className={`${PREV_NEXT_CARD_CLASS} ${ACCENT_HOVER_BORDER[accent]}`}
        >
          <span className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-slate-400">
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{prev.kicker}</span>
          </span>
          <span className="mt-1.5 font-sans text-sm font-semibold text-white">
            {prev.title}
          </span>
        </Link>
      ) : (
        <div />
      )}

      {next ? (
        <Link
          href={next.href}
          className={`${PREV_NEXT_CARD_CLASS} ${
            next.highlight
              ? "border-cyan-400/35 bg-cyan-500/[0.07] hover:border-cyan-400/55"
              : ACCENT_HOVER_BORDER[accent]
          } text-left sm:text-right`}
        >
          <span
            className={`inline-flex items-center gap-1.5 font-sans text-xs font-semibold sm:justify-end ${ACCENT_NEXT_TEXT[accent]}`}
          >
            <span>{next.kicker}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </span>
          <span className="mt-1.5 font-sans text-sm font-semibold text-white">
            {next.title}
          </span>
        </Link>
      ) : (
        <div />
      )}
    </nav>
  );
}
