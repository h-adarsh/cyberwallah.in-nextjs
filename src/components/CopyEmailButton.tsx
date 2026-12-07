"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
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
      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#2f3031] bg-[#1E1E1E] px-3 text-xs font-medium text-[#e4e4e7] transition hover:border-[#22d3ee]/50 hover:text-white"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#59d499]" aria-hidden="true" />
          <span className="text-[#59d499]">Copied!</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-[#9c9c9d]" aria-hidden="true" />
          <span>Copy Email</span>
        </>
      )}
    </button>
  );
}
