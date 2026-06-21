"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import TrackingSessionsTable from "@/app/components/TrackingSessionsTable";

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

export default function EmployerWorkTrackingSessionsPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const buildApiUrl = useCallback(
    (id: string, queryString: string) =>
      `/api/employer/work-tracking/${encodeURIComponent(id)}/tracking-sessions?${queryString}`,
    [],
  );

  useEffect(() => {
    if (!jobId) return;
    fetch(`/api/employer/work-tracking/${encodeURIComponent(jobId)}?page=1&limit=1`, {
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
        if (d?.job?.title) setTitle(d.job.title);
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [jobId]);

  if (!jobId) return null;

  if (loading) {
    return (
      <div className="space-y-6 max-w-[1100px]">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-96" />
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="max-w-[1100px] bg-white rounded-2xl border border-slate-200 p-12 text-center">
        <p className="text-lg font-bold text-slate-800 mb-2">Job not found</p>
        <Link href="/employer/work-tracking" className="text-sm font-semibold text-green-600 hover:text-green-700">
          ← Back to Work Progress
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-[1100px]">
      <div>
        <Link
          href="/employer/work-tracking"
          className="inline-flex items-center gap-1 text-sm font-semibold text-green-600 hover:text-green-700 mb-3"
        >
          ← Work Progress
        </Link>
        <p className="text-xs text-slate-400 uppercase tracking-wide font-bold">Tracking Sessions</p>
        <h1 className="text-2xl font-extrabold text-slate-900 mt-1">{title || "Job sessions"}</h1>
        <p className="text-sm text-slate-500 mt-1 font-mono">{jobId}</p>
      </div>

      <TrackingSessionsTable
        jobId={jobId}
        buildApiUrl={buildApiUrl}
        showFreelancerFilter
        showUserNameColumn
        allowApproveReject
        subtitle="Review and approve freelancer tracking sessions for this contract"
      />
    </div>
  );
}
