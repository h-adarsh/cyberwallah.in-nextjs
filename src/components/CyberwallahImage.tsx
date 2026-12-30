"use client";

import { useCallback, useState, type CSSProperties, type ReactEventHandler } from "react";
import {
  Activity,
  AlertTriangle,
  BookOpen,
  Cpu,
  FileText,
  Image as ImageIcon,
  Layers,
  Lock,
  Network,
  Shield,
  Smartphone,
} from "lucide-react";

export type FallbackIconName =
  | "shield"
  | "cpu"
  | "smartphone"
  | "network"
  | "alert"
  | "activity"
  | "book"
  | "layers"
  | "lock"
  | "file"
  | "image";

const ICON_MAP = {
  shield: Shield,
  cpu: Cpu,
  smartphone: Smartphone,
  network: Network,
  alert: AlertTriangle,
  activity: Activity,
  book: BookOpen,
  layers: Layers,
  lock: Lock,
  file: FileText,
  image: ImageIcon,
} as const;

export interface CyberwallahImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  wrapperClassName?: string;
  loading?: "eager" | "lazy";
  decoding?: "async" | "sync" | "auto";
  fetchPriority?: "high" | "low" | "auto";
  sizes?: string;
  style?: CSSProperties;
  fallbackIcon?: FallbackIconName;
  fallbackLabel?: string;
  showWatermark?: boolean;
  compact?: boolean;
  onLoad?: ReactEventHandler<HTMLImageElement>;
  onError?: ReactEventHandler<HTMLImageElement>;
}

export function CyberwallahImage({
  src,
  alt,
  width,
  height,
  className = "h-full w-full object-cover",
  wrapperClassName = "h-full w-full",
  loading = "lazy",
  decoding = "async",
  fetchPriority,
  sizes,
  style,
  fallbackIcon = "shield",
  fallbackLabel = "Cyberwallah.in",
  showWatermark = true,
  compact = false,
  onLoad,
  onError,
}: CyberwallahImageProps) {
  const [loadState, setLoadState] = useState<{
    src: string;
    status: "loading" | "loaded" | "error";
  }>({ src, status: "loading" });

  const status = loadState.src === src ? loadState.status : "loading";

  const imgRef = useCallback(
    (node: HTMLImageElement | null) => {
      if (!node || !node.complete) return;
      const nextStatus = node.naturalWidth > 0 ? "loaded" : "error";
      setLoadState((prev) =>
        prev.src === src && prev.status === nextStatus
          ? prev
          : { src, status: nextStatus },
      );
    },
    [src],
  );

  const Icon = ICON_MAP[fallbackIcon] ?? Shield;

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {/* Underlay Placeholder (visible while loading or on error; removed once loaded) */}
      {status !== "loaded" && (
        <div
          aria-hidden="true"
          data-cw-placeholder={status}
          className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#0b101b] via-[#0e1526] to-[#11182c] ${
            status === "loading" ? "motion-safe:animate-pulse" : ""
          }`}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(34,211,238,0.10),rgba(99,102,241,0.08)_55%,transparent_80%)]" />
          <div
            className={`relative flex items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] text-cyan-400/60 ${
              compact ? "h-10 w-10" : "h-12 w-12 sm:h-14 sm:w-14"
            }`}
          >
            <Icon className={compact ? "h-5 w-5" : "h-6 w-6 sm:h-7 sm:w-7"} />
          </div>
          {showWatermark && (
            <span
              className={`relative mt-2 font-sans tracking-wide text-slate-400/40 ${
                compact ? "text-[10px]" : "text-[11px]"
              }`}
            >
              {fallbackLabel}
            </span>
          )}
        </div>
      )}

      {/* Foreground Image (text-transparent hides Firefox raw alt flash while loading) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        sizes={sizes}
        style={style}
        onLoad={(e) => {
          setLoadState({ src, status: "loaded" });
          onLoad?.(e);
        }}
        onError={(e) => {
          setLoadState({ src, status: "error" });
          onError?.(e);
        }}
        className={`relative select-none text-transparent ${
          status === "error" ? "pointer-events-none opacity-0" : ""
        } ${className}`}
      />
    </div>
  );
}
