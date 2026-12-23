"use client";

import { Cpu, Search, ShieldCheck, X } from "lucide-react";
import { useMemo, useState } from "react";
import {
  APPENDIX_D_RECOMMENDATIONS,
  ASVS_CRYPTO_STATUS_META,
  ASVS_CRYPTO_TABLES,
  EQUIVALENT_SECURITY_STRENGTHS,
  POST_QUANTUM_NOTE,
  type CryptoSupportStatus,
} from "@/data/asvs-crypto";

type StatusFilter = "ALL" | CryptoSupportStatus;

const STATUS_BADGE_CLASS: Record<CryptoSupportStatus, string> = {
  A: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
  L: "border-amber-400/35 bg-amber-500/15 text-amber-300",
  D: "border-rose-400/35 bg-rose-500/15 text-rose-300",
};

export function AsvsCryptoExplorer() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTables = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ASVS_CRYPTO_TABLES.map((table) => {
      const tableMatch =
        q.length > 0 &&
        (table.title.toLowerCase().includes(q) ||
          table.subtitle.toLowerCase().includes(q));

      const rows = table.rows.filter((row) => {
        if (statusFilter !== "ALL" && row.status !== statusFilter) {
          return false;
        }
        if (!q || tableMatch) return true;
        return (
          row.name.toLowerCase().includes(q) ||
          (row.reference ?? "").toLowerCase().includes(q) ||
          (row.parameters ?? "").toLowerCase().includes(q) ||
          (row.notes ?? "").toLowerCase().includes(q)
        );
      });

      return { ...table, rows };
    }).filter((table) => table.rows.length > 0);
  }, [searchQuery, statusFilter]);

  return (
    <div className="space-y-10">
      {/* Highlight Cards: NIST Equivalent Strengths + Post-Quantum */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section
          aria-labelledby="equivalent-strengths-heading"
          className="min-w-0 rounded-2xl border border-white/[0.08] bg-[#0b101b]/85 p-5 backdrop-blur-xl sm:p-6 lg:col-span-8"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2
              id="equivalent-strengths-heading"
              className="font-sans text-lg font-semibold text-white"
            >
              Equivalent Security Strengths (NIST SP 800-57 Part 1)
            </h2>
            <span className="rounded-md border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold text-cyan-300">
              V11.2.3 Min: 128 Bits
            </span>
          </div>

          <div className="-mx-2 overflow-x-auto px-2">
            <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-2.5 pr-4">Bits</th>
                  <th className="py-2.5 pr-4">Symmetric</th>
                  <th className="py-2.5 pr-4">FFC (DH/DSA)</th>
                  <th className="py-2.5 pr-4">RSA (k)</th>
                  <th className="py-2.5 pr-4">ECC (f)</th>
                  <th className="py-2.5">Guidance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-slate-200">
                {EQUIVALENT_SECURITY_STRENGTHS.map((row) => (
                  <tr key={row.securityBits} className="align-top">
                    <td className="py-2.5 pr-4 font-semibold text-white">
                      {row.securityBits}
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-xs text-cyan-200">
                      {row.symmetric}
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-xs text-slate-300">
                      {row.ffc}
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-xs text-slate-300">
                      {row.rsa}
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-xs text-slate-300">
                      {row.ecc}
                    </td>
                    <td className="py-2.5 text-slate-300">{row.statusNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section
          aria-labelledby="pqc-heading"
          className="flex min-w-0 flex-col justify-between rounded-2xl border border-indigo-400/30 bg-gradient-to-br from-indigo-500/[0.1] via-[#0b101b]/95 to-cyan-500/[0.08] p-5 backdrop-blur-xl sm:p-6 lg:col-span-4"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-indigo-300">
              <Cpu className="h-4 w-4" aria-hidden="true" />
              <span>Post-Quantum Note</span>
            </div>
            <h2 id="pqc-heading" className="font-sans text-lg font-bold text-white">
              {POST_QUANTUM_NOTE.title}
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              {POST_QUANTUM_NOTE.summary}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {POST_QUANTUM_NOTE.standards.map((std) => (
                <span
                  key={std}
                  className="rounded-md border border-indigo-400/35 bg-indigo-500/15 px-2.5 py-0.5 font-mono text-xs text-indigo-200"
                >
                  {std}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-xs text-slate-300">
            <p>
              <strong className="text-white">Finalized:</strong>{" "}
              {POST_QUANTUM_NOTE.finalizedDate}
            </p>
            <p>
              <strong className="text-white">Hybrid TLS Group:</strong>{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-cyan-200">
                {POST_QUANTUM_NOTE.hybridTlsGroup}
              </code>
            </p>
            <p className="text-slate-400">{POST_QUANTUM_NOTE.browserSupport}</p>
          </div>
        </section>
      </div>

      {/* Sticky Filter & Category Bar */}
      <div className="sticky top-[68px] z-20 space-y-3 rounded-2xl border border-white/10 bg-[#070b14]/90 p-4 backdrop-blur-xl">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <label htmlFor="crypto-search-input" className="sr-only">
              Search algorithms, hash functions, or KDF parameters
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="crypto-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search argon2id, AES-GCM, MD5, ChaCha20, Ed25519..."
              className="min-h-[42px] w-full rounded-xl border border-white/10 bg-[#0b101b] pr-10 pl-10 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400/60 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear crypto filter"
                className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { value: "ALL", label: "All Statuses" },
                { value: "A", label: "Approved (A)" },
                { value: "L", label: "Legacy (L)" },
                { value: "D", label: "Disallowed (D)" },
              ] as const
            ).map((opt) => {
              const active = statusFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setStatusFilter(opt.value)}
                  aria-pressed={active}
                  className={`min-h-[40px] rounded-xl border px-3.5 py-2 font-sans text-xs font-semibold transition ${
                    active
                      ? opt.value === "A"
                        ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-200"
                        : opt.value === "L"
                          ? "border-amber-400/50 bg-amber-500/20 text-amber-200"
                          : opt.value === "D"
                            ? "border-rose-400/50 bg-rose-500/20 text-rose-200"
                            : "border-cyan-400/50 bg-cyan-500/20 text-cyan-200"
                      : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:bg-white/[0.07]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {filteredTables.map((table) => (
            <a
              key={table.id}
              href={`#${table.id}`}
              className="inline-flex min-h-[40px] shrink-0 items-center rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-sans text-xs font-medium text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-200"
            >
              {table.title}
            </a>
          ))}
        </div>
      </div>

      {/* Algorithm Tables */}
      {filteredTables.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0b101b]/80 p-8 text-center">
          <p className="font-sans text-base font-semibold text-white">
            No cryptographic entries matched your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter("ALL");
              setSearchQuery("");
            }}
            className="mt-4 inline-flex min-h-[40px] items-center rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 font-sans text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25"
          >
            Reset Crypto Filters
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredTables.map((table) => (
            <section
              key={table.id}
              id={table.id}
              aria-labelledby={`crypto-${table.id}`}
              className="scroll-mt-36 rounded-2xl border border-white/[0.08] bg-[#0b101b]/85 p-5 backdrop-blur-xl sm:p-6"
            >
              <div className="mb-4">
                <h2
                  id={`crypto-${table.id}`}
                  className="font-sans text-lg font-semibold text-white sm:text-xl"
                >
                  {table.title}
                </h2>
                <p className="mt-1 text-sm text-slate-400">{table.subtitle}</p>
              </div>

              <div className="-mx-2 overflow-x-auto px-2">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      <th className="py-2.5 pr-4">Algorithm / Primitive</th>
                      <th className="py-2.5 pr-4">Status</th>
                      <th className="py-2.5 pr-4">Parameters / Reference</th>
                      <th className="py-2.5">Engineering Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-slate-200">
                    {table.rows.map((row) => {
                      const statusMeta = ASVS_CRYPTO_STATUS_META[row.status];
                      return (
                        <tr key={row.name} className="align-top">
                          <td className="py-3 pr-4 font-mono text-xs font-semibold text-white sm:text-sm">
                            {row.name}
                          </td>
                          <td className="py-3 pr-4">
                            <span
                              className={`inline-flex whitespace-nowrap rounded-md border px-2.5 py-0.5 font-sans text-[11px] font-semibold ${STATUS_BADGE_CLASS[row.status]}`}
                            >
                              {statusMeta.label}
                            </span>
                          </td>
                          <td className="py-3 pr-4 text-xs leading-relaxed text-slate-300">
                            {row.parameters && (
                              <span className="block font-mono text-cyan-200">
                                {row.parameters}
                              </span>
                            )}
                            {row.reference && (
                              <span className="block text-slate-400">
                                {row.reference}
                              </span>
                            )}
                          </td>
                          <td className="py-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                            {row.notes}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Appendix D Recommended Extras */}
      <section aria-labelledby="appendix-d-heading" className="space-y-4">
        <div className="border-b border-white/[0.08] pb-3">
          <div className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-indigo-300">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Appendix D · Recommended Extras (Not Mandatory Requirements)</span>
          </div>
          <h2
            id="appendix-d-heading"
            className="mt-1 font-sans text-xl font-bold text-white sm:text-2xl"
          >
            Beyond ASVS Compliance: High-Value Engineering Practices
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {APPENDIX_D_RECOMMENDATIONS.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-white/[0.08] bg-[#0b101b]/80 p-5 backdrop-blur-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-md border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold text-indigo-200">
                  {item.area}
                </span>
                <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Recommended Only
                </span>
              </div>
              <h3 className="mt-3 font-sans text-base font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {item.summary}
              </p>
              <p className="mt-2.5 border-t border-white/[0.06] pt-2.5 text-xs text-cyan-200/90">
                <strong className="font-semibold text-cyan-300">Tip:</strong>{" "}
                {item.implementationTip}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
