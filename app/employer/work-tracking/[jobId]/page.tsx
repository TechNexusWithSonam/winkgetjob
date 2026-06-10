"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import ScreenshotLightbox from "@/app/components/ScreenshotLightbox";
import { formatElapsed } from "@/lib/workTracking/format";

interface Screenshot {
  screenshotId: string;
  sessionId: string;
  elapsedSeconds: number;
  capturedAt: string;
  imageUrl: string;
}

interface JobTracking {
  job: {
    jobId: string;
    title: string;
    status: string;
    progressPercent: number;
    hoursLogged: number;
    freelancer: { id: string; name: string; initials: string };
  };
  activeSession: {
    sessionId: string;
    status: "running" | "paused";
    elapsedSeconds: number;
  } | null;
  screenshots: Screenshot[];
  screenshotCount: number;
  pagination: { page: number; totalPages: number; total: number };
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

function formatWhen(iso: string) {
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function EmployerJobTrackingPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const [data, setData] = useState<JobTracking | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!jobId) return;
    setLoading(true);
    setNotFound(false);
    fetch(`/api/employer/work-tracking/${encodeURIComponent(jobId)}?page=${page}`, {
      credentials: "include",
      cache: "no-store",
    })
      .then((r) => {
        if (r.status === 404) {
          setNotFound(true);
          return null;
        }
        return r.json();
      })
      .then((d) => {
        if (d) setData(d as JobTracking);
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [jobId, page]);

  if (loading) {
    return (
      <div className="space-y-4 max-w-[1200px]">
        <Skeleton className="h-8 w-72" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-40" />
          ))}
        </div>
      </div>
    );
  }

  if (notFound || !data) {
    return (
      <div className="text-center py-20">
        <p className="text-4xl mb-3">🔍</p>
        <h1 className="text-xl font-bold text-slate-900 mb-2">Job not found</h1>
        <Link href="/employer/work-tracking" className="text-sm font-semibold text-green-600 hover:text-green-700">
          Back to Work Progress
        </Link>
      </div>
    );
  }

  const { job, activeSession, screenshots, screenshotCount, pagination } = data;

  return (
    <div className="space-y-6 max-w-[1200px]">
      <div>
        <Link
          href="/employer/work-tracking"
          className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-green-600 mb-3"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Work Progress
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">{job.title}</h1>
            <p className="text-sm text-slate-500 mt-1">
              {job.freelancer.name} · <span className="font-mono">{job.jobId}</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            {activeSession && (
              <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                <span
                  className={`w-2 h-2 rounded-full ${activeSession.status === "running" ? "bg-green-500 animate-pulse" : "bg-amber-400"}`}
                />
                <span className="font-mono font-bold text-emerald-800">
                  {formatElapsed(activeSession.elapsedSeconds)}
                </span>
                <span className="text-emerald-600 capitalize text-xs">{activeSession.status}</span>
              </div>
            )}
            <span className="text-slate-500">{screenshotCount} screenshots</span>
            <span className="text-slate-500">{job.hoursLogged.toFixed(2)}h logged</span>
          </div>
        </div>
      </div>

      {screenshots.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <p className="text-4xl mb-3">⏱</p>
          <h2 className="text-lg font-bold text-slate-800 mb-2">No screenshots yet</h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Ask your freelancer to start <strong>Track Progress</strong> on this job. Screenshots are captured every
            10 seconds while the timer is running.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {screenshots.map((shot, idx) => (
              <button
                key={shot.screenshotId}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group text-left bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md hover:border-green-200 transition-all"
              >
                <div className="aspect-video bg-slate-100 relative overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={shot.imageUrl}
                    alt={`Progress at ${formatElapsed(shot.elapsedSeconds)}`}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent px-3 py-2">
                    <p className="text-white font-mono text-xs font-bold">
                      {formatElapsed(shot.elapsedSeconds)}
                    </p>
                  </div>
                </div>
                <div className="px-3 py-2.5">
                  <p className="text-xs text-slate-500">{formatWhen(shot.capturedAt)}</p>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">{shot.screenshotId}</p>
                </div>
              </button>
            ))}
          </div>

          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="text-sm font-semibold px-4 py-2 rounded-lg border border-slate-200 disabled:opacity-40"
              >
                Previous
              </button>
              <span className="text-sm text-slate-500">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <button
                type="button"
                disabled={page >= pagination.totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="text-sm font-semibold px-4 py-2 rounded-lg border border-slate-200 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      {lightboxIndex !== null && screenshots.length > 0 && (
        <ScreenshotLightbox
          screenshots={screenshots}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </div>
  );
}
