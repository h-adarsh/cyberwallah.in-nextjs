"use client";

import { useState } from "react";
import { GraduationCap, Scale } from "lucide-react";
import { COMPARISON_PAIRS } from "@/data/comparisons";

interface CompareTrapsProps {
  onOpenTermSlug: (slug: string) => void;
}

export function CompareTraps({ onOpenTermSlug }: CompareTrapsProps) {
  const [selectedId, setSelectedId] = useState(COMPARISON_PAIRS[0].id);
  const active =
    COMPARISON_PAIRS.find((pair) => pair.id === selectedId) ?? COMPARISON_PAIRS[0];

  return (
    <div className="space-y-5">
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Commonly confused cybersecurity topics"
      >
        {COMPARISON_PAIRS.map((pair) => {
          const isSelected = pair.id === active.id;
          return (
            <button
              key={pair.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(pair.id)}
              className={`min-h-[36px] px-3.5 text-[13px] ${
                isSelected ? "ray-btn-mist" : "ray-btn-dark"
              }`}
            >
              {pair.title}
            </button>
          );
        })}
      </div>

      <section className="ray-card overflow-hidden">
        <div className="border-b border-[#1b1c1e] px-6 py-5">
          <h3 className="flex items-center gap-2.5 text-xl font-medium text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111214] ring-1 ring-[#242527]">
              <Scale className="h-4 w-4 text-[#ff3d8b]" aria-hidden="true" />
            </span>
            <span>{active.title}</span>
          </h3>
          <p className="mt-1.5 text-sm text-[#9c9c9d]">{active.tagline}</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#1b1c1e] bg-[#0b0c0e] text-xs font-medium text-[#9c9c9d]">
                <th scope="col" className="px-6 py-3">
                  Dimension
                </th>
                <th scope="col" className="px-6 py-3 text-[#22d3ee]">
                  {active.leftTitle}
                </th>
                <th scope="col" className="px-6 py-3 text-[#ff3d8b]">
                  {active.rightTitle}
                </th>
              </tr>
            </thead>
            <tbody>
              {active.rows.map((row) => (
                <tr
                  key={row.aspect}
                  className="border-b border-[#16171a] last:border-b-0"
                >
                  <th scope="row" className="px-6 py-3.5 font-medium text-white">
                    {row.aspect}
                  </th>
                  <td className="px-6 py-3.5 text-[#e6e6e6]">{row.left}</td>
                  <td className="px-6 py-3.5 text-[#e6e6e6]">{row.right}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t border-[#1b1c1e] bg-[#111214] px-6 py-4">
          <p className="flex items-center gap-2 text-[12px] font-medium text-white">
            <GraduationCap className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
            <span>Exam &amp; Viva Takeaway</span>
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#9c9c9d]">
            {active.examTakeaway}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#6a6b6c]">Jump to full entry:</span>
            {active.relatedSlugs.map((slug) => (
              <button
                key={slug}
                type="button"
                onClick={() => onOpenTermSlug(slug)}
                className="ray-btn-dark px-2.5 py-1 font-sans text-[11px] font-semibold tracking-wide"
              >
                {slug}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
