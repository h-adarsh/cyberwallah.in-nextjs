"use client";

import { useEffect, useState } from "react";
import { Check, Link2 } from "lucide-react";

interface CopyLinkButtonProps {
  url?: string;
  label?: string;
  className?: string;
}

export default function CopyLinkButton({
  url,
  label = "Copy Link",
  className = "",
}: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    const targetUrl = url
      ? new URL(url, window.location.origin).toString()
      : window.location.href;

    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = targetUrl;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
      } finally {
        textarea.remove();
      }
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 font-sans text-xs font-medium text-slate-100 transition hover:border-white/25 hover:bg-white/[0.08] ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#59d499]" aria-hidden="true" />
          <span className="text-[#59d499]">Copied!</span>
        </>
      ) : (
        <>
          <Link2 className="h-3.5 w-3.5 text-[#9c9c9d]" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
