"use client";

import { useCallback, useEffect, useState } from "react";
import { formatElapsed } from "@/lib/workTracking/format";

export interface LightboxScreenshot {
  screenshotId: string;
  elapsedSeconds: number;
  capturedAt: string;
  imageUrl: string;
}

interface ScreenshotLightboxProps {
  screenshots: LightboxScreenshot[];
  initialIndex: number;
  onClose: () => void;
}

function formatWhen(iso: string) {
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default function ScreenshotLightbox({
  screenshots,
  initialIndex,
  onClose,
}: ScreenshotLightboxProps) {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    setIndex(initialIndex);
  }, [initialIndex]);

  const canPrev = index > 0;
  const canNext = index < screenshots.length - 1;

  const goPrev = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  const goNext = useCallback(() => {
    setIndex((i) => Math.min(screenshots.length - 1, i + 1));
  }, [screenshots.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && canPrev) goPrev();
      if (e.key === "ArrowRight" && canNext) goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, goPrev, goNext, canPrev, canNext]);

  const shot = screenshots[index];
  if (!shot) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Screenshot viewer"
    >
      <button
        type="button"
        disabled={!canPrev}
        onClick={(e) => {
          e.stopPropagation();
          goPrev();
        }}
        className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 disabled:opacity-25 disabled:pointer-events-none transition-colors"
        aria-label="Previous screenshot"
      >
        <svg className="h-8 w-8 sm:h-10 sm:w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        type="button"
        disabled={!canNext}
        onClick={(e) => {
          e.stopPropagation();
          goNext();
        }}
        className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 disabled:opacity-25 disabled:pointer-events-none transition-colors"
        aria-label="Next screenshot"
      >
        <svg className="h-8 w-8 sm:h-10 sm:w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div
        className="relative w-full max-w-5xl max-h-[92vh] flex flex-col bg-white rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 px-4 py-3 border-b border-slate-100 shrink-0">
          <div>
            <p className="font-mono font-bold text-emerald-700">
              Progress: {formatElapsed(shot.elapsedSeconds)}
            </p>
            <p className="text-xs text-slate-500">Captured at: {formatWhen(shot.capturedAt)}</p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {index + 1} of {screenshots.length}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-lg shrink-0"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-auto bg-slate-50 min-h-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={shot.imageUrl}
            alt={`Screenshot ${index + 1}`}
            className="w-full h-auto max-h-[calc(92vh-5rem)] object-contain mx-auto"
          />
        </div>
      </div>
    </div>
  );
}
