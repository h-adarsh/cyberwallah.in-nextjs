import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Network } from "lucide-react";
import { TermDiagram } from "@/components/TermDiagram";
import { DIAGRAM_LIST } from "@/data/diagrams";

export const metadata: Metadata = {
  title: "Visual Architecture & Protocol Diagrams",
  description:
    "Step-by-step cybersecurity and networking diagrams covering CIA Triad, OSI Model, TCP 3-Way Handshake, DNS, TLS, DMZ, SQL Injection, API, LLM, and Mobile SSL Pinning.",
};

export default function DiagramsPage() {
  return (
    <div className="mx-auto w-full px-4 pt-24 pb-10 sm:px-6 lg:px-8">
      <header className="mb-8 max-w-3xl">
        <span className="ray-badge inline-flex items-center gap-2 border border-[#2f3031] px-2.5 py-1 text-[11px] font-medium tracking-[0.07em] text-[#9c9c9d] uppercase">
          <Network className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />
          <span>{DIAGRAM_LIST.length} Interactive Diagrams</span>
        </span>
        <h1 className="mt-3 text-3xl font-normal tracking-tight text-white sm:text-[42px] sm:leading-[1.12]">
          Visual Cybersecurity &amp; Networking Diagrams
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#9c9c9d] sm:text-base">
          Every complex protocol or security model clicks faster when you can
          step through packets, keys, and defenses visually.
        </p>
      </header>

      <div className="grid gap-8 xl:grid-cols-2">
        {DIAGRAM_LIST.map((diag) => (
          <div key={diag.id} className="space-y-2.5">
            <TermDiagram diagramId={diag.id} />
            <div className="flex justify-end">
              <Link
                href={`/dictionary/${diag.primaryTermSlug}`}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#9c9c9d] transition-colors hover:text-white"
              >
                <span>Open full entry for {diag.title}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
