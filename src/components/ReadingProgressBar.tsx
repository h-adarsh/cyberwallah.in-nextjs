"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const DETAIL_ROUTE_PREFIXES = [
  "/cases/",
  "/basics/networks/",
  "/basics/security/",
  "/basics/dpdpa/",
  "/learn/",
  "/owasp/web/",
  "/owasp/api/",
  "/owasp/llm/",
  "/owasp/mobile/",
  "/owasp/cicd/",
  "/owasp/docker/",
  "/owasp/asvs/",
  "/standards/",
  "/dictionary/",
  "/security-uncovered/",
];

function getProgressBarGradient(pathname: string): string {
  if (pathname.startsWith("/basics/security/")) {
    return "from-indigo-400 via-violet-400 to-indigo-300";
  }
  if (pathname.startsWith("/basics/dpdpa/")) {
    return "from-amber-400 via-orange-400 to-amber-300";
  }
  return "from-cyan-400 via-sky-400 to-cyan-300";
}

export function ReadingProgressBar() {
  const pathname = usePathname() || "/";
  const cleanPath =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  const isDetailRoute = DETAIL_ROUTE_PREFIXES.some((prefix) =>
    cleanPath.startsWith(prefix),
  );

  const [progress, setProgress] = useState(0);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    if (!isDetailRoute) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 8) {
        setScrollable(false);
        setProgress(0);
        return;
      }
      setScrollable(true);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setProgress(ratio);
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [isDetailRoute, cleanPath]);

  if (!isDetailRoute || !scrollable) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2.5px] overflow-hidden bg-white/[0.04]"
    >
      <div
        className={`h-full w-full origin-left bg-gradient-to-r ${getProgressBarGradient(cleanPath)}`}
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
