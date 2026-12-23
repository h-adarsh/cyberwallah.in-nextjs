"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Container,
  Cpu,
  GitBranch,
  Globe,
  GraduationCap,
  ShieldAlert,
  Smartphone,
  Webhook,
  Wrench,
} from "lucide-react";
import { FormattedText } from "@/components/FormattedText";
import { getDictionaryTermHref } from "@/data/dictionary-redirects";
import { OWASP_TRACKS, type OwaspTrackId } from "@/data/owasp";

const TRACK_ICONS: Record<OwaspTrackId, typeof Globe> = {
  web: Globe,
  api: Webhook,
  llm: Cpu,
  mobile: Smartphone,
  cicd: GitBranch,
  docker: Container,
};

export function OwaspHubExplorer() {
  const [activeTrackId, setActiveTrackId] = useState<OwaspTrackId>("web");
  const activeTrack =
    OWASP_TRACKS.find((t) => t.id === activeTrackId) ?? OWASP_TRACKS[0];

  return (
    <section aria-labelledby="owasp-tracks-heading" className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2
            id="owasp-tracks-heading"
            className="text-2xl font-medium tracking-tight text-white sm:text-[28px]"
          >
            Types of OWASP Top 10 by Application
          </h2>
          <p className="mt-1.5 text-[15px] leading-relaxed text-[#d4d4d8]">
            Select an application type below to read what that standard covers and inspect all #1–#10 vulnerabilities.
          </p>
        </div>
      </div>

      {/* Application Type Switcher */}
      <div
        className="flex flex-wrap items-center gap-2.5"
        role="tablist"
        aria-label="OWASP Top 10 Application Types"
      >
        {OWASP_TRACKS.map((track) => {
          const Icon = TRACK_ICONS[track.id];
          const isSelected = track.id === activeTrack.id;
          return (
            <button
              key={track.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveTrackId(track.id)}
              className={`inline-flex min-h-[42px] items-center gap-2 px-4 text-sm font-medium ${
                isSelected ? "ray-btn-mist" : "ray-btn-dark"
              }`}
            >
              <Icon
                className={`h-4 w-4 ${
                  isSelected ? "text-[#454647]" : "text-[#22d3ee]"
                }`}
                aria-hidden="true"
              />
              <span>{track.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* First: Clear Definition of the Selected Application-Type OWASP Top 10 */}
      <div
        className="ray-card p-6 sm:p-8"
        style={{
          boxShadow:
            "rgba(255,255,255,0.06) 0px 1px 0px 0px inset, rgba(255,61,139,0.38) 0px 0px 0px 1px, rgba(0,0,0,0.3) 0px -1px 0px 0px inset",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="ray-badge border border-white/10 px-2.5 py-1 font-sans text-[11px] font-semibold tracking-wide text-[#ff86b7]">
            {activeTrack.badge}
          </span>
          <span className="text-xs text-[#9c9c9d]">
            10 Ranked Vulnerabilities · Click any #1–#10 entry to study in full
          </span>
        </div>

        <h3 className="mt-4 text-xl font-medium text-white sm:text-2xl">
          {activeTrack.title}
        </h3>
        <p className="mt-2.5 text-[15px] leading-[1.7] text-[#e6e6e6] sm:text-base">
          {activeTrack.definition}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#1b1c1e] pt-4 text-sm text-[#d4d4d8]">
          <div className="flex flex-wrap items-center gap-2">
            <Building2 className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
            <span className="font-medium text-white">Used by:</span>
            <span>{activeTrack.whoUsesIt}</span>
          </div>

          {activeTrack.dedicatedPageHref && (
            <Link
              href={activeTrack.dedicatedPageHref}
              className="ray-btn-mist inline-flex min-h-[38px] items-center gap-1.5 px-4 py-1.5 text-xs font-medium sm:text-sm"
            >
              <span>{activeTrack.dedicatedPageLabel ?? "Open Dedicated Track Page"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      {/* Underneath: #1 through #10 Ranked Vulnerabilities */}
      <div className="grid gap-4 lg:grid-cols-2">
        {activeTrack.items.map((item) => {
          const primaryHref = item.detailHref ?? getDictionaryTermHref(item.termSlug);
          return (
            <article
              key={`${activeTrack.id}-${item.number}`}
              className="ray-card flex flex-col justify-between p-5 transition-transform hover:-translate-y-0.5 sm:p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="inline-flex h-8 min-w-[48px] items-center justify-center rounded-[6px] px-2.5 font-sans text-[11px] font-semibold tracking-wide text-white"
                      style={{
                        backgroundColor: "rgba(42, 18, 32, 0.85)",
                        border: "1px solid rgba(255, 61, 139, 0.45)",
                      }}
                    >
                      #{item.number} · {item.code}
                    </span>
                    <h4 className="text-lg font-medium text-white sm:text-xl">
                      <Link
                        href={primaryHref}
                        className="transition-colors hover:text-[#22d3ee]"
                      >
                        {item.name}
                      </Link>
                    </h4>
                  </div>
                </div>

                <p className="mt-3 text-[15px] leading-[1.68] text-[#e6e6e6]">
                  <FormattedText text={item.plainEnglish} />
                </p>

                <div className="mt-4 space-y-3 border-t border-[#1b1c1e] pt-4 text-sm leading-[1.65]">
                  <p className="text-[#d4d4d8]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#ff3d8b]">
                      <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                      Real-world example:
                    </span>{" "}
                    <FormattedText text={item.realWorldImpact} />
                  </p>
                  <p className="text-[#d4d4d8]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#22d3ee]">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                      How VAPT tests it:
                    </span>{" "}
                    <FormattedText text={item.howVaptTests} />
                  </p>
                  <p className="text-[#d4d4d8]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#59d499]">
                      <Wrench className="h-4 w-4" aria-hidden="true" />
                      How to fix:
                    </span>{" "}
                    <FormattedText text={item.howToFix} />
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#1b1c1e] pt-4">
                {item.detailHref ? (
                  <Link
                    href={getDictionaryTermHref(item.termSlug)}
                    className="inline-flex items-center gap-1.5 text-xs text-[#9c9c9d] transition-colors hover:text-[#22d3ee]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#59d499]" aria-hidden="true" />
                    <span>Dictionary Term</span>
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#9c9c9d]">
                    <CheckCircle2 className="h-4 w-4 text-[#59d499]" aria-hidden="true" />
                    Mapped to Cyberwallah Dictionary
                  </span>
                )}

                <Link
                  href={primaryHref}
                  className="ray-btn-mist inline-flex min-h-[36px] items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium sm:text-sm"
                >
                  <span>
                    {item.detailHref ? `Open ${item.code} Deep Dive` : `Study #${item.number}`}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
