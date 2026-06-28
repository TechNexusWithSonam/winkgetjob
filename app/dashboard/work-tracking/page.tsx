"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type JobStatus = "In Progress" | "Under Review" | "Overdue" | "Completed";
type TrackingType = "Hourly" | "Weekly" | "Monthly" | "Fixed";

interface Milestone { id: string; title: string; due: string; done: boolean; current: boolean; }
interface TrackedJob {
  id: string; title: string; clientName: string; clientInitials: string; clientColor: string;
  budgetType: TrackingType; status: JobStatus; startDate: string; deadline: string | null; budget: string;
  progress: number; hoursLogged: number; hoursTotal: number; daysLeft: number; isOverdue: boolean;
  milestones: Milestone[]; category: string; urgency: "low" | "medium" | "high";
}
interface WorkNotification { id: string; message: string; type: "info" | "warning" | "success"; isRead: boolean; createdAt: string; }
interface Stats { activeJobs: number; overdueJobs: number; totalHoursLogged: number; avgProgress: number; }

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

function pad(n: number) { return String(n).padStart(2, "0"); }
function parseDeadlineMs(deadline: string | null | undefined): number | null {
  if (!deadline) return null;
  const iso = deadline.includes("T") ? deadline : `${deadline}T23:59:59`;
  const ms = new Date(iso).getTime();
  return Number.isNaN(ms) ? null : ms;
}
function formatDeadlineDisplay(deadline: string | null): string {
  if (!deadline) return "No deadline set";
  const ms = parseDeadlineMs(deadline);
  if (ms == null) return deadline;
  return new Date(ms).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
function normalizeTrackedJob(raw: Record<string, unknown>): TrackedJob {
  const clientName = String(raw.clientName ?? "Client");
  const initials = clientName.split(/\s+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 2).toUpperCase() || "CL";
  const progress = Number(raw.progress ?? raw.progressPercent ?? 0);
  const isOverdue = Boolean(raw.isOverdue);
  const status: JobStatus = isOverdue ? "Overdue" : ((raw.status as JobStatus) || "In Progress");
  return {
    id: String(raw.id ?? ""),
    title: String(raw.title ?? "Untitled"),
    clientName,
    clientInitials: String(raw.clientInitials ?? initials),
    clientColor: String(raw.clientColor ?? "from-green-500 to-emerald-600"),
    budgetType: (raw.budgetType as TrackingType) || "Hourly",
    status,
    startDate: String(raw.startDate ?? ""),
    deadline: raw.deadline != null && raw.deadline !== "" ? String(raw.deadline) : null,
    budget: String(raw.budget ?? "—"),
    progress: Number.isFinite(progress) ? progress : 0,
    hoursLogged: Number(raw.hoursLogged ?? 0),
    hoursTotal: Number(raw.hoursTotal ?? 0),
    daysLeft: Number(raw.daysLeft ?? 0),
    isOverdue,
    milestones: Array.isArray(raw.milestones) ? (raw.milestones as Milestone[]) : [],
    category: String(raw.category ?? "General"),
    urgency: (raw.urgency as TrackedJob["urgency"]) || "medium",
  };
}
function msToCountdown(ms: number) {
  if (ms <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  const s = Math.floor(ms / 1000);
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60, expired: false };
}

const STATUS_STYLE: Record<JobStatus, string> = {
  "In Progress": "bg-blue-100 text-blue-700",
  "Under Review": "bg-amber-100 text-amber-700",
  "Overdue": "bg-red-100 text-red-600",
  "Completed": "bg-green-100 text-green-700",
};

const TRACKING_BADGE: Record<string, string> = {
  Hourly: "bg-blue-100 text-blue-700",
  Weekly: "bg-violet-100 text-violet-700",
  Monthly: "bg-emerald-100 text-emerald-700",
  Fixed: "bg-gray-100 text-gray-700",
};

const NOTIF_STYLE: Record<string, string> = {
  warning: "border-l-amber-400 bg-amber-50",
  info: "border-l-blue-400 bg-blue-50",
  success: "border-l-green-400 bg-green-50",
};

function CountdownDigit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative">
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-900 rounded-2xl flex items-center justify-center shadow-lg">
          <span className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums tracking-tight">{pad(value)}</span>
        </div>
        <div className="absolute inset-x-0 top-1/2 h-px bg-black/20 pointer-events-none" />
      </div>
      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>
    </div>
  );
}

function CircularProgress({ pct, size = 80, stroke = 7, color = "#16a34a" }: { pct: number; size?: number; stroke?: number; color?: string }) {
  const safePct = isFinite(pct) ? pct : 0;
  const r = (size - stroke) / 2, circ = r * 2 * Math.PI, offset = circ - (safePct / 100) * circ;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#f1f5f9" strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none"
          strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset} style={{ transition: "stroke-dashoffset 0.6s ease" }} />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-sm font-extrabold text-slate-800">{safePct}%</span>
    </div>
  );
}

function CountdownCard({ job, onExtend }: { job: TrackedJob; onExtend: () => void }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);

  const deadlineMs = parseDeadlineMs(job.deadline);
  const remaining = deadlineMs != null ? deadlineMs - now : 0;
  const cd = deadlineMs != null ? msToCountdown(remaining) : { days: 0, hours: 0, minutes: 0, seconds: 0, expired: false };
  const hasDeadline = deadlineMs != null;
  const progressColor = job.status === "Overdue" ? "#ef4444" : job.progress >= 80 ? "#16a34a" : job.progress >= 50 ? "#2563eb" : "#f59e0b";

  return (
    <div className={`bg-white rounded-2xl border-2 shadow-sm overflow-hidden ${job.status === "Overdue" ? "border-red-200" : job.urgency === "high" ? "border-orange-200" : "border-gray-100"}`}>
      <div className={`h-1.5 w-full ${job.status === "Overdue" ? "bg-gradient-to-r from-red-400 to-rose-500" : job.status === "Under Review" ? "bg-gradient-to-r from-amber-400 to-orange-400" : "bg-gradient-to-r from-green-400 to-emerald-500"}`} />
      <div className="p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
          <div className="flex items-start gap-3">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${job.clientColor} flex items-center justify-center text-white font-extrabold text-sm shrink-0 shadow-sm`}>{job.clientInitials}</div>
            <div>
              <h3 className="font-extrabold text-gray-900 text-base leading-tight">{job.title}</h3>
              <p className="text-xs text-gray-400 mt-0.5">{job.clientName} · {job.category}</p>
              <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${STATUS_STYLE[job.status]}`}>{job.status}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${TRACKING_BADGE[job.budgetType] ?? "bg-gray-100 text-gray-600"}`}>{job.budgetType}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href={`/dashboard/work-tracking/tracking-sessions/${encodeURIComponent(job.id)}`}
              className="inline-flex items-center justify-center text-xs font-semibold text-white bg-green-600 hover:bg-green-700 px-3 py-2 rounded-lg transition-colors whitespace-nowrap"
            >
              View Tracking Sessions
            </Link>
            <CircularProgress pct={job.progress} size={72} stroke={6} color={progressColor} />
            <div className="text-right">
              <p className="text-lg font-extrabold text-gray-900">{job.budget}</p>
              <p className="text-xs text-gray-400">{job.hoursLogged}h / {job.hoursTotal}h logged</p>
            </div>
          </div>
        </div>

        <div className={`rounded-2xl p-5 mb-5 ${job.status === "Overdue" ? "bg-red-50 border border-red-100" : "bg-slate-50 border border-slate-100"}`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className={`text-xs font-bold uppercase tracking-widest ${job.status === "Overdue" ? "text-red-500" : "text-slate-400"}`}>
                {hasDeadline ? (job.status === "Overdue" ? "⚠️ Overdue by" : "⏳ Time Remaining") : "📅 Deadline"}
              </p>
              <p className="text-sm font-semibold text-gray-700 mt-0.5">
                {hasDeadline ? (
                  <>Deadline: <span className="text-gray-900">{formatDeadlineDisplay(job.deadline)}</span></>
                ) : (
                  <span className="text-gray-500">No deadline set for this job</span>
                )}
              </p>
            </div>
          </div>
          {!hasDeadline ? (
            <div className="flex items-center justify-center gap-3 py-3 text-sm text-gray-500">
              Track your sessions below — the employer has not set a due date yet.
            </div>
          ) : cd.expired ? (
            <div className="flex items-center justify-center gap-3 py-3">
              <span className="text-2xl">🚨</span>
              <div><p className="font-extrabold text-red-600 text-lg">Deadline Passed</p><p className="text-xs text-red-400">Contact your client to request an extension</p></div>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-3 sm:gap-4">
              <CountdownDigit value={cd.days} label="Days" />
              <span className="text-2xl font-extrabold text-slate-300 mb-5">:</span>
              <CountdownDigit value={cd.hours} label="Hours" />
              <span className="text-2xl font-extrabold text-slate-300 mb-5">:</span>
              <CountdownDigit value={cd.minutes} label="Mins" />
              <span className="text-2xl font-extrabold text-slate-300 mb-5">:</span>
              <CountdownDigit value={cd.seconds} label="Secs" />
            </div>
          )}
        </div>

        <div className="mb-5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-gray-500">Overall Progress</span>
            <span className="text-xs font-extrabold text-gray-800">{job.progress}%</span>
          </div>
          <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all duration-700" style={{ width: `${job.progress}%`, backgroundColor: progressColor }} />
          </div>
        </div>

        <div className="flex items-center gap-0 mb-5">
          {(job.milestones ?? []).map((m, i) => (
            <div key={m.id} className="flex items-center flex-1">
              <div className="flex flex-col items-center gap-1 flex-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${m.done ? "bg-green-500 border-green-500 text-white" : m.current ? "bg-white border-blue-500 text-blue-600 shadow-md shadow-blue-100" : "bg-white border-gray-200 text-gray-300"}`}>
                  {m.done ? <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg> : i + 1}
                </div>
                <span className="text-[9px] text-gray-400 text-center leading-tight max-w-[60px] hidden sm:block">{m.title.split(" ").slice(0, 2).join(" ")}</span>
              </div>
              {i < (job.milestones ?? []).length - 1 && <div className={`h-0.5 flex-1 -mt-4 sm:-mt-5 ${m.done ? "bg-green-400" : "bg-gray-200"}`} />}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button className="text-xs font-semibold bg-green-600 text-white hover:bg-green-700 px-4 py-2 rounded-xl transition-colors">Log Hours</button>
          <button className="text-xs font-semibold text-blue-600 bg-blue-50 border border-blue-200 hover:bg-blue-100 px-4 py-2 rounded-xl transition-colors">Submit Work</button>
          <button className="text-xs font-semibold text-gray-600 bg-gray-50 border border-gray-200 hover:bg-gray-100 px-4 py-2 rounded-xl transition-colors">Message Client</button>
          {job.isOverdue && (
            <button onClick={onExtend} className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 hover:bg-red-100 px-4 py-2 rounded-xl transition-colors ml-auto">Request Extension</button>
          )}
        </div>
      </div>
    </div>
  );
}

function MilestoneTimeline({ job }: { job: TrackedJob }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100"><h2 className="font-bold text-gray-900">Milestone Timeline</h2><p className="text-xs text-gray-400 mt-0.5">{job.title}</p></div>
      <div className="p-5">
        <div className="relative">
          <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-gray-100" />
          <div className="space-y-5">
            {(job.milestones ?? []).map((m, i) => (
              <div key={m.id} className="relative flex items-start gap-4 pl-14">
                <div className={`absolute left-3 w-5 h-5 rounded-full border-2 flex items-center justify-center z-10 ${m.done ? "bg-green-500 border-green-500" : m.current ? "bg-white border-blue-500 shadow-md shadow-blue-100" : "bg-white border-gray-200"}`}>
                  {m.done ? <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    : m.current ? <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" /> : <div className="w-2 h-2 bg-gray-200 rounded-full" />}
                </div>
                <div className="absolute left-0 w-5 h-5 flex items-center justify-center"><span className="text-[9px] font-bold text-gray-300">{i + 1}</span></div>
                <div className={`flex-1 p-3.5 rounded-xl border transition-all ${m.done ? "bg-green-50 border-green-100" : m.current ? "bg-blue-50 border-blue-200 shadow-sm" : "bg-gray-50 border-gray-100"}`}>
                  <div className="flex items-center justify-between gap-2">
                    <p className={`text-sm font-semibold ${m.done ? "text-green-800" : m.current ? "text-blue-800" : "text-gray-500"}`}>{m.title}</p>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${m.done ? "bg-green-200 text-green-700" : m.current ? "bg-blue-200 text-blue-700" : "bg-gray-200 text-gray-500"}`}>{m.done ? "Done" : m.current ? "Active" : "Pending"}</span>
                  </div>
                  <p className={`text-xs mt-1 ${m.done ? "text-green-600" : m.current ? "text-blue-600" : "text-gray-400"}`}>Due: {m.due}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function NotificationsPanel({ notifications, onMarkRead }: { notifications: WorkNotification[]; onMarkRead: (id: string) => void; }) {
  const unread = notifications.filter((n) => !n.isRead).length;
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="font-bold text-gray-900">Notifications</h2>
          {unread > 0 && <span className="text-[10px] font-extrabold bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center">{unread}</span>}
        </div>
        {unread > 0 && <button onClick={() => notifications.filter((n) => !n.isRead).forEach((n) => onMarkRead(n.id))} className="text-xs font-semibold text-green-600 hover:text-green-700 transition-colors">Mark all read</button>}
      </div>
      <div className="divide-y divide-gray-50">
        {notifications.map((n) => (
          <div key={n.id} className={`flex items-start gap-3 px-5 py-4 border-l-4 transition-all ${n.isRead ? "border-l-transparent bg-white" : NOTIF_STYLE[n.type] ?? "border-l-gray-200 bg-gray-50"}`}>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-semibold ${n.isRead ? "text-gray-500" : "text-gray-900"}`}>{n.message}</p>
              <p className="text-xs text-gray-400 mt-0.5">{new Date(n.createdAt).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</p>
            </div>
            {!n.isRead && <button onClick={() => onMarkRead(n.id)} className="shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2 hover:bg-blue-700 transition-colors" title="Mark as read" />}
          </div>
        ))}
      </div>
    </div>
  );
}

function ExtendModal({ job, onClose }: { job: TrackedJob; onClose: () => void }) {
  const [days, setDays] = useState(7);
  const [reason, setReason] = useState("");
  const [done, setDone] = useState(false);
  function handleSubmit() {
    if (!reason.trim()) return;
    fetch(`/api/user/work-tracking/${job.id}/request-extension`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ extensionDays: days, reason }),
    }).catch(() => {});
    setDone(true); setTimeout(onClose, 1800);
  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        {done ? (
          <div className="flex flex-col items-center justify-center py-14 px-8 text-center">
            <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mb-4"><svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg></div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Extension Requested!</h3>
            <p className="text-sm text-gray-500">The employer will be notified of your extension request.</p>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between p-5 border-b border-gray-100">
              <div><h3 className="font-bold text-gray-900">Request Deadline Extension</h3><p className="text-xs text-gray-400 mt-0.5 truncate max-w-[260px]">{job.title}</p></div>
              <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"><svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"><span className="text-xs text-gray-500">Current Deadline</span><span className="text-sm font-bold text-gray-900">{formatDeadlineDisplay(job.deadline)}</span></div>
              <div>
                <label className="text-sm font-semibold text-gray-900 block mb-2">Extend by</label>
                <div className="flex items-center gap-2 flex-wrap">
                  {[3, 5, 7, 10, 14].map((d) => (
                    <button key={d} onClick={() => setDays(d)} className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${days === d ? "bg-gray-900 text-white shadow-sm" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{d} days</button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-900 block mb-2">Reason for extension</label>
                <textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Explain why you need more time..." rows={3} className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent placeholder:text-gray-300" />
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 border border-green-100 rounded-xl"><span className="text-xs text-green-700 font-medium">New Deadline (if approved)</span><span className="text-sm font-bold text-green-800">+{days} days{job.deadline ? ` from ${formatDeadlineDisplay(job.deadline)}` : ""}</span></div>
              <div className="flex gap-3">
                <button onClick={onClose} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors">Cancel</button>
                <button onClick={handleSubmit} disabled={!reason.trim()} className="flex-1 py-2.5 rounded-xl text-sm font-bold bg-green-600 text-white hover:bg-green-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">Send Request</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function WorkTrackingPage() {
  const [jobs, setJobs] = useState<TrackedJob[]>([]);
  const [notifications, setNotifications] = useState<WorkNotification[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [activeJobId, setActiveJobId] = useState<string | null>(null);
  const [showExtend, setShowExtend] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/user/work-tracking")
      .then((r) => r.json())
      .then((d) => {
        const j = (d.jobs ?? []).map((item: Record<string, unknown>) => normalizeTrackedJob(item));
        setJobs(j);
        setNotifications(d.notifications ?? []);
        setStats(d.stats ?? null);
        if (j.length > 0) setActiveJobId(j[0].id);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  function handleMarkRead(id: string) {
    fetch(`/api/user/work-tracking/notifications/${id}/read`, { method: "PATCH" }).catch(() => {});
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, isRead: true } : n));
  }

  const activeJob = jobs.find((j) => j.id === activeJobId) ?? jobs[0];

  return (
    <div className="space-y-6 max-w-[1100px]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Work Tracking</h1>
          <p className="text-sm text-gray-400 mt-0.5">Live countdown timers, milestone tracking, and progress for all active jobs</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-green-700 bg-green-50 border border-green-100 px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />Live Tracking Active
          </span>
          {activeJob?.isOverdue && (
            <button onClick={() => setShowExtend(true)} className="flex items-center gap-1.5 text-xs font-semibold text-violet-700 bg-violet-50 border border-violet-100 hover:bg-violet-100 px-3 py-1.5 rounded-full transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Extend Deadline
            </button>
          )}
        </div>
      </div>

      {/* Stats */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-20" />)}</div>
      ) : stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Active Jobs", value: stats.activeJobs, icon: "💼", color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Overdue", value: stats.overdueJobs, icon: "🚨", color: "text-red-600", bg: "bg-red-50" },
            { label: "Hours Logged", value: `${stats.totalHoursLogged}h`, icon: "⏱️", color: "text-violet-600", bg: "bg-violet-50" },
            { label: "Avg Progress", value: `${stats.avgProgress}%`, icon: "📊", color: "text-green-600", bg: "bg-green-50" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center text-lg shrink-0`}>{s.icon}</div>
              <div><p className={`text-xl font-extrabold ${s.color}`}>{s.value}</p><p className="text-xs text-gray-400 mt-0.5">{s.label}</p></div>
            </div>
          ))}
        </div>
      )}

      {loading ? <Skeleton className="h-12" /> : (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {jobs.map((job) => (
            <button key={job.id} onClick={() => setActiveJobId(job.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all shrink-0 ${activeJobId === job.id ? "bg-gray-900 text-white shadow-md" : "bg-white border border-gray-200 text-gray-600 hover:border-gray-300"}`}>
              <span className={`w-2 h-2 rounded-full shrink-0 ${job.isOverdue ? "bg-red-500" : job.status === "Under Review" ? "bg-amber-400" : "bg-green-500"}`} />
              {job.title.split(" ").slice(0, 3).join(" ")}
              {job.isOverdue && <span className="text-[10px] bg-red-500 text-white px-1.5 py-0.5 rounded-full font-bold">!</span>}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6"><div className="lg:col-span-2 space-y-6"><Skeleton className="h-96" /><Skeleton className="h-48" /></div><div className="space-y-6"><Skeleton className="h-48" /><Skeleton className="h-48" /></div></div>
      ) : activeJob ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <CountdownCard job={activeJob} onExtend={() => setShowExtend(true)} />
            <MilestoneTimeline job={activeJob} />
          </div>
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100"><h2 className="font-bold text-gray-900">All Tracked Jobs</h2><p className="text-xs text-gray-400 mt-0.5">{jobs.length} jobs · click to view countdown</p></div>
              <div className="divide-y divide-gray-50">
                {jobs.map((job) => (
                  <button key={job.id} onClick={() => setActiveJobId(job.id)}
                    className={`w-full text-left flex items-center gap-4 px-5 py-4 hover:bg-gray-50/70 transition-colors ${activeJobId === job.id ? "bg-green-50/60 border-l-4 border-l-green-500" : ""}`}>
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${job.clientColor} flex items-center justify-center text-white font-bold text-xs shrink-0`}>{job.clientInitials}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">{job.title}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{job.clientName} · {job.budgetType}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <Link
                        href={`/dashboard/work-tracking/tracking-sessions/${encodeURIComponent(job.id)}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-[10px] font-bold text-green-700 hover:text-green-800 hover:underline"
                      >
                        Sessions →
                      </Link>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${STATUS_STYLE[job.status]}`}>{job.status}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${job.progress}%`, backgroundColor: job.isOverdue ? "#ef4444" : job.progress >= 80 ? "#16a34a" : "#2563eb" }} />
                        </div>
                        <span className="text-[10px] font-bold text-gray-500">{job.progress}%</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
            <NotificationsPanel notifications={notifications} onMarkRead={handleMarkRead} />
          </div>
        </div>
      ) : null}

      {showExtend && activeJob && <ExtendModal job={activeJob} onClose={() => setShowExtend(false)} />}
    </div>
  );
}
