"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatElapsed } from "@/lib/workTracking/format";

interface TrackingJob {
  jobId: string;
  title: string;
  status: string;
  progressPercent: number;
  hoursLogged: number;
  freelancer: { id: string; name: string; initials: string };
  screenshotCount: number;
  lastCapturedAt: string | null;
  activeSession: {
    sessionId: string;
    status: "running" | "paused";
    elapsedSeconds: number;
    startedAt: string;
  } | null;
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

function formatWhen(iso: string | null) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function EmployerWorkTrackingPage() {
  const [jobs, setJobs] = useState<TrackingJob[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/employer/work-tracking", { credentials: "include", cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setJobs(d.jobs ?? []))
      .catch(() => setJobs([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6 max-w-[1100px]">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Work Progress</h1>
        <p className="text-sm text-slate-500 mt-1">
          View freelancer time-tracking sessions and approval status for your active contracts.
        </p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <p className="text-4xl mb-3">📸</p>
          <h2 className="text-lg font-bold text-slate-800 mb-2">No tracked contracts yet</h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            When a freelancer starts tracking progress on an active job, screenshots will appear here every 10 seconds.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="divide-y divide-slate-100">
            {jobs.map((job) => (
              <div key={job.jobId} className="px-5 py-4 hover:bg-slate-50/60 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 text-white flex items-center justify-center text-sm font-bold shrink-0">
                      {job.freelancer.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 truncate">{job.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {job.freelancer.name} · <span className="font-mono">{job.jobId}</span>
                      </p>
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 uppercase">
                          {job.status.replace("_", " ")}
                        </span>
                        <span className="text-[10px] text-slate-400">{job.progressPercent}% complete</span>
                        <span className="text-[10px] text-slate-400">{job.hoursLogged.toFixed(2)}h logged</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-2 shrink-0">
                    {job.activeSession ? (
                      <div className="flex items-center gap-2 text-xs">
                        <span
                          className={`w-2 h-2 rounded-full ${job.activeSession.status === "running" ? "bg-green-500 animate-pulse" : "bg-amber-400"}`}
                        />
                        <span className="font-mono font-bold text-emerald-700">
                          {formatElapsed(job.activeSession.elapsedSeconds)}
                        </span>
                        <span className="text-slate-400 capitalize">{job.activeSession.status}</span>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400">Not tracking now</span>
                    )}
                    <p className="text-xs text-slate-500">
                      {job.screenshotCount} screenshot{job.screenshotCount === 1 ? "" : "s"}
                      {job.lastCapturedAt ? ` · last ${formatWhen(job.lastCapturedAt)}` : ""}
                    </p>
                    <Link
                      href={`/employer/work-tracking/tracking-sessions/${encodeURIComponent(job.jobId)}`}
                      className="inline-flex items-center justify-center text-xs font-semibold text-white bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition-colors"
                    >
                      View Tracking Sessions
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
