import { ExternalLink, Scale } from "lucide-react";

export function AsvsAttribution() {
  return (
    <footer
      aria-label="OWASP ASVS attribution and disclaimer"
      className="rounded-2xl border border-white/[0.08] bg-[#0b101b]/75 p-5 text-xs leading-relaxed text-slate-400 backdrop-blur-xl sm:p-6"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
          <Scale className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="space-y-2">
          <p className="font-sans text-[13px] font-semibold text-slate-200">
            Attribution &amp; License Notice (CC BY-SA 4.0)
          </p>
          <p>
            This plain-English interactive guide adapts concepts and requirement IDs from
            the{" "}
            <a
              href="https://owasp.org/www-project-application-security-verification-standard/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-cyan-300 underline decoration-cyan-500/40 underline-offset-2 hover:text-cyan-200"
            >
              <span>OWASP Application Security Verification Standard (ASVS) v5.0.0</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>{" "}
            (May 2025), Copyright © 2008–2025 The OWASP Foundation, released under the{" "}
            <a
              href="https://creativecommons.org/licenses/by-sa/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-cyan-300 underline decoration-cyan-500/40 underline-offset-2 hover:text-cyan-200"
            >
              <span>Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>{" "}
            license.
          </p>
          <p className="text-slate-400">
            <strong className="font-semibold text-slate-300">
              No Official Certification:
            </strong>{" "}
            OWASP is an independent, vendor-neutral nonprofit foundation and does{" "}
            <strong className="font-semibold text-slate-300">not</strong> certify or
            endorse any vendors, verifiers, courses, or software. Educational summaries on
            Cyberwallah.in are not formal audit attestations.
          </p>
        </div>
      </div>
    </footer>
  );
}
