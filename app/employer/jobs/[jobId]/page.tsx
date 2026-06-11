"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { formatElapsed } from "@/lib/workTracking/format";
import JobTrackingSessionsTable from "@/app/employer/components/JobTrackingSessionsTable";

interface Session {
  sessionId: string;
  status: string;
  approvalStatus: string;
  elapsedSeconds: number;
  hours: number;
  startedAt: string;
  stoppedAt?: string;
  screenshotCount: number;
}

interface FreelancerTracking {
  seekerId: string;
  name: string;
  initials: string;
  avatarColor: string;
  role: string;
  contractJobId: string | null;
  approvedHours: number;
  pendingHours: number;
  activeSession: Session | null;
  sessions: Session[];
  progressPercent: number;
}

interface JobDetailData {
  job: {
    id: string;
    title: string;
    description: string;
    category: string;
    budget: string;
    type: string;
    status: string;
    skills: string[];
    totalHoursRequired: number | null;
    progressPercent: number;
  };
  acceptedApplicants: Array<{
    id: string;
    name: string;
    initials: string;
    role: string;
    contractJobId: string | null;
  }>;
  freelancers: FreelancerTracking[];
  summary: {
    totalHoursRequired: number | null;
    totalApprovedHours: number;
    totalPendingHours: number;
    progressPercent: number;
    pendingSessionsCount: number;
  };
  tracking?: {
    sessionCount: number;
    screenshotCount: number;
    contractJobIds: string[];
    hasActiveSession: boolean;
  };
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

function ProgressBar({ pct, label }: { pct: number; label?: string }) {
  const color = pct >= 100 ? "bg-green-500" : pct >= 50 ? "bg-blue-500" : "bg-amber-400";
  return (
    <div>
      {label && (
        <div className="flex justify-between text-xs text-slate-500 mb-1.5">
          <span>{label}</span>
          <span className="font-bold text-slate-700">{pct}%</span>
        </div>
      )}
      <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${Math.min(100, pct)}%` }} />
      </div>
    </div>
  );
}

export default function EmployerJobDetailPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const [data, setData] = useState<JobDetailData | null>(null);
  const [loading, setLoading] = useState(true);
  const [hoursInput, setHoursInput] = useState("");
  const [savingHours, setSavingHours] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const loadDetail = useCallback(async () => {
    if (!jobId) return;
    const res = await fetch(`/api/employer/jobs/${jobId}/detail`, { credentials: "include", cache: "no-store" });
    if (!res.ok) {
      setData(null);
      return;
    }
    const json = await res.json();
    setData(json);
    setHoursInput(json.job?.totalHoursRequired != null ? String(json.job.totalHoursRequired) : "");
  }, [jobId]);

  useEffect(() => {
    setLoading(true);
    loadDetail().finally(() => setLoading(false));
  }, [loadDetail]);

  async function saveHoursRequired() {
    const totalHoursRequired = Number(hoursInput);
    if (Number.isNaN(totalHoursRequired) || totalHoursRequired < 0) {
      setMessage("Enter a valid number of hours (0 or more).");
      return;
    }
    setSavingHours(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/employer/jobs/${jobId}/hours-required`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ totalHoursRequired }),
      });
      const json = await res.json();
      if (!res.ok) {
        setMessage(json.message || "Could not save hours.");
        return;
      }
      setMessage("Total hours updated.");
      await loadDetail();
    } finally {
      setSavingHours(false);
    }
  }

  async function approveAll() {
    setActionLoading("all");
    setMessage(null);
    try {
      const res = await fetch(`/api/employer/jobs/${jobId}/approve-all-tracking`, {
        method: "POST",
        credentials: "include",
      });
      const json = await res.json();
      await loadDetail();
      setMessage(`Approved ${json.approvedCount ?? 0} session(s).`);
    } finally {
      setActionLoading(null);
    }
  }

  if (loading) {
    return (
      <div className="space-y-4 max-w-[1100px]">
        <Skeleton className="h-10 w-80" />
        <Skeleton className="h-32" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-20">
        <h1 className="text-xl font-bold text-slate-900 mb-2">Job not found</h1>
        <Link href="/employer/jobs" className="text-sm text-green-600 font-semibold">Back to My Jobs</Link>
      </div>
    );
  }

  const { job, acceptedApplicants, freelancers, summary, tracking } = data;

  return (
    <div className="space-y-6 max-w-[1100px]">
      <div>
        <Link href="/employer/jobs" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-green-600 mb-3">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          My Jobs
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">{job.title}</h1>
            <p className="text-sm text-slate-500 mt-1">{job.category} · {job.budget} · {job.type}</p>
          </div>
          <Link
            href={`/employer/jobs/${jobId}/edit`}
            className="text-sm font-semibold text-slate-600 border border-slate-200 hover:bg-slate-50 px-4 py-2 rounded-lg shrink-0"
          >
            Edit Job
          </Link>
        </div>
      </div>

      {message && (
        <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-4 py-2">{message}</p>
      )}

      {tracking && (
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="bg-slate-100 text-slate-700 px-3 py-1.5 rounded-lg font-semibold">
            {tracking.sessionCount} tracking session{tracking.sessionCount === 1 ? "" : "s"}
          </span>
          <span className="bg-slate-100 text-slate-700 px-3 py-1.5 rounded-lg font-semibold">
            {tracking.screenshotCount} screenshot{tracking.screenshotCount === 1 ? "" : "s"}
          </span>
          {tracking.hasActiveSession && (
            <span className="bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Live tracking now
            </span>
          )}
          {tracking.contractJobIds.length > 0 && (
            <span className="text-slate-400 font-mono">
              Contracts: {tracking.contractJobIds.join(", ")}
            </span>
          )}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h2 className="font-bold text-slate-900 mb-3">Job Details</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">{job.description}</p>
          <div className="flex flex-wrap gap-1.5">
            {(job.skills ?? []).map((s) => (
              <span key={s} className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg">{s}</span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <h2 className="font-bold text-slate-900">Hours & Progress</h2>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1.5">Total hours required for this job</label>
            <div className="flex gap-2">
              <input
                type="number"
                min={0}
                step={0.5}
                value={hoursInput}
                onChange={(e) => setHoursInput(e.target.value)}
                placeholder="e.g. 30"
                className="flex-1 text-sm border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-500/30"
              />
              <button
                type="button"
                disabled={savingHours}
                onClick={saveHoursRequired}
                className="text-sm font-semibold bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
              >
                {savingHours ? "Saving…" : "Save"}
              </button>
            </div>
            <p className="text-xs text-slate-400 mt-2">
              Progress = approved tracked hours ÷ total hours. Only employer-approved time counts as work done.
            </p>
          </div>
          <ProgressBar
            pct={summary.progressPercent}
            label={`${summary.totalApprovedHours}h approved of ${summary.totalHoursRequired ?? "—"}h`}
          />
          {summary.pendingSessionsCount > 0 && (
            <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
              <p className="text-xs text-amber-700">
                {summary.pendingSessionsCount} session(s) · {summary.totalPendingHours}h pending approval
              </p>
              <button
                type="button"
                disabled={actionLoading === "all"}
                onClick={approveAll}
                className="text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 rounded-lg disabled:opacity-50"
              >
                Approve All
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-900">Accepted Applicants</h2>
          <p className="text-xs text-slate-400 mt-0.5">{acceptedApplicants.length} hired</p>
        </div>
        {acceptedApplicants.length === 0 ? (
          <p className="px-5 py-8 text-sm text-slate-400 text-center">No accepted applicants yet.</p>
        ) : (
          <div className="divide-y divide-slate-50">
            {acceptedApplicants.map((a) => (
              <div key={a.id} className="px-5 py-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-slate-800 text-white flex items-center justify-center text-xs font-bold">
                  {a.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{a.name}</p>
                  <p className="text-xs text-slate-400">{a.role}{a.contractJobId ? ` · ${a.contractJobId}` : ""}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {freelancers.length === 0 && (tracking?.sessionCount ?? 0) === 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-sm text-amber-800">
          No seeker tracking yet. Accept an applicant first, then ask them to use <strong>Track Progress</strong> on their job contract.
        </div>
      )}

      {freelancers.map((f) => (
        <div key={f.seekerId} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${f.avatarColor} text-white flex items-center justify-center text-sm font-bold`}>
                {f.initials}
              </div>
              <div>
                <p className="font-bold text-slate-900">{f.name}</p>
                <p className="text-xs text-slate-400">{f.role}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs">
              {f.activeSession && (
                <span className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-lg font-mono font-bold">
                  <span className={`w-1.5 h-1.5 rounded-full ${f.activeSession.status === "running" ? "bg-green-500 animate-pulse" : "bg-amber-400"}`} />
                  {formatElapsed(f.activeSession.elapsedSeconds)} {f.activeSession.status}
                </span>
              )}
              <span className="text-slate-500">{f.approvedHours}h approved</span>
              <span className="text-amber-600">{f.pendingHours}h pending</span>
            </div>
          </div>

          <div className="px-5 py-4">
            <ProgressBar pct={f.progressPercent} label="Freelancer progress (approved hours)" />
          </div>

          {!f.contractJobId && (
            <p className="px-5 pb-4 text-xs text-amber-700">No active contract linked — accept this applicant to enable tracking.</p>
          )}
        </div>
      ))}

      <JobTrackingSessionsTable jobId={jobId} onSessionsChange={loadDetail} />
    </div>
  );
}
