"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import TrackingSessionsTable from "@/app/components/TrackingSessionsTable";

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

export default function SeekerWorkTrackingSessionsPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const buildApiUrl = useCallback(
    (id: string, queryString: string) =>
      `/api/user/work-tracking/${encodeURIComponent(id)}/tracking-sessions?${queryString}`,
    [],
  );

  const sessionDetailApiUrl = useCallback(
    (sessionId: string) =>
      `/api/user/work-tracking/sessions/${encodeURIComponent(sessionId)}`,
    [],
  );

  useEffect(() => {
    if (!jobId) return;
    fetch(`/api/user/work-tracking/${encodeURIComponent(jobId)}/tracking-sessions?limit=1`, {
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
        else if (d && !d.success) setNotFound(true);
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
      <div className="max-w-[1100px] bg-white rounded-2xl border border-gray-100 p-12 text-center">
        <p className="text-lg font-bold text-gray-800 mb-2">Job not found</p>
        <Link href="/dashboard/work-tracking" className="text-sm font-semibold text-green-600 hover:text-green-700">
          ← Back to Work Tracking
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-[1100px]">
      <div>
        <Link
          href="/dashboard/work-tracking"
          className="inline-flex items-center gap-1 text-sm font-semibold text-green-600 hover:text-green-700 mb-3"
        >
          ← Work Tracking
        </Link>
        <p className="text-xs text-gray-400 uppercase tracking-wide font-bold">Tracking Sessions</p>
        <h1 className="text-2xl font-extrabold text-gray-900 mt-1">{title || "My sessions"}</h1>
        <p className="text-sm text-gray-400 mt-1 font-mono">{jobId}</p>
      </div>

      <TrackingSessionsTable
        jobId={jobId}
        buildApiUrl={buildApiUrl}
        showFreelancerFilter={false}
        showUserNameColumn={false}
        allowApproveReject={false}
        sessionDetailApiUrl={sessionDetailApiUrl}
        subtitle="Your tracking sessions for this job — approval status is set by the employer"
      />
    </div>
  );
}
