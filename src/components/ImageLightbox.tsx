"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Expand, RotateCcw, X, ZoomIn } from "lucide-react";
import { CyberwallahImage } from "@/components/CyberwallahImage";

type ZoomLevel = 1 | 1.75 | 2.5;

const ZOOM_LEVELS: ZoomLevel[] = [1, 1.75, 2.5];

export interface ImageLightboxProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
  decoding?: "async" | "sync" | "auto";
  sizes?: string;
  className?: string;
  imageClassName?: string;
  buttonAriaLabel?: string;
}

export function ImageLightbox({
  src,
  alt,
  width,
  height,
  caption,
  loading = "lazy",
  fetchPriority,
  decoding = "async",
  sizes,
  className = "",
  imageClassName = "h-auto w-full object-cover",
  buttonAriaLabel,
}: ImageLightboxProps) {
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState<ZoomLevel>(1);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  const handleClose = useCallback(() => {
    setOpen(false);
    setZoom(1);
  }, []);

  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        triggerRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, handleClose]);

  const dialogLabel = caption || alt;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          setZoom(1);
          setOpen(true);
        }}
        aria-label={buttonAriaLabel || `Zoom image: ${alt}`}
        className={`group relative block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-cyan-400 ${className}`}
      >
        <CyberwallahImage
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding={decoding}
          sizes={sizes}
          fallbackIcon="image"
          wrapperClassName="w-full"
          className={imageClassName}
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#060911]/80 px-2.5 py-1.5 text-xs font-medium text-slate-100 shadow-lg backdrop-blur-md transition-all group-hover:border-cyan-400/50 group-hover:bg-[#0b101b]/95 group-hover:text-cyan-200 sm:px-3"
        >
          <Expand className="h-3.5 w-3.5 text-cyan-300" />
          <span className="hidden sm:inline">Zoom</span>
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={dialogLabel}
          className="fixed inset-0 z-50 flex flex-col bg-[#04070f]/92 backdrop-blur-md"
        >
          {/* Top Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#060911]/90 px-4 py-3 sm:px-6">
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <ZoomIn
                className="h-4 w-4 shrink-0 text-cyan-300"
                aria-hidden="true"
              />
              <p className="line-clamp-2 text-xs font-medium text-slate-200 sm:text-sm">
                {dialogLabel}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <div
                role="group"
                aria-label="Zoom level"
                className="inline-flex items-center rounded-xl border border-white/10 bg-white/[0.04] p-1"
              >
                {ZOOM_LEVELS.map((level) => {
                  const active = zoom === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setZoom(level)}
                      aria-pressed={active}
                      className={`inline-flex min-h-[36px] min-w-[44px] items-center justify-center rounded-lg px-2.5 text-xs font-semibold transition-colors ${
                        active
                          ? "bg-cyan-500 text-slate-950"
                          : "text-slate-300 hover:bg-white/[0.08] hover:text-white"
                      }`}
                    >
                      {level}×
                    </button>
                  );
                })}
              </div>

              {zoom !== 1 && (
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  aria-label="Reset zoom to 1x"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.1] hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Reset</span>
                </button>
              )}

              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleClose}
                aria-label="Close image lightbox"
                className="inline-flex h-11 min-h-[44px] w-11 min-w-[44px] items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-slate-100 transition-colors hover:border-cyan-400/50 hover:bg-white/[0.14] hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Scrollable Zoom Viewport */}
          <div
            ref={scrollAreaRef}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                handleClose();
              }
            }}
            className="flex-1 overflow-auto p-4 touch-pan-x touch-pan-y touch-pinch-zoom sm:p-8"
          >
            <div
              onClick={(event) => {
                if (event.target === event.currentTarget) {
                  handleClose();
                }
              }}
              className="flex min-h-full min-w-full items-center justify-center"
            >
              <div
                style={
                  zoom === 1
                    ? undefined
                    : { width: `${zoom * 100}%`, maxWidth: `${width * zoom}px` }
                }
                className={zoom === 1 ? "max-w-6xl" : "shrink-0"}
              >
                <CyberwallahImage
                  src={src}
                  alt={alt}
                  width={width}
                  height={height}
                  loading="eager"
                  decoding="async"
                  fallbackIcon="image"
                  wrapperClassName="w-full"
                  className={
                    zoom === 1
                      ? "mx-auto h-auto max-h-[calc(100vh-8.5rem)] w-auto max-w-full rounded-xl border border-white/15 bg-[#0b101b] object-contain shadow-2xl"
                      : "h-auto w-full rounded-xl border border-white/15 bg-[#0b101b] object-contain shadow-2xl"
                  }
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
