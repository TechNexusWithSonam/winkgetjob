"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import TrackingProgressModal from "@/app/components/TrackingProgressModal";
import { useWorkTracking } from "@/lib/workTracking/WorkTrackingProvider";

type MilestoneStatus = "completed" | "in-progress" | "upcoming";

interface Milestone {
  id: string;
  title: string;
  amount: string;
  dueDate: string;
  status: MilestoneStatus;
  deliverable?: string;
}

interface ActivityItem {
  id: string;
  type: string;
  text: string;
  time: string;
  icon: string;
  iconBg: string;
}

interface JobDetail {
  id: string;
  clientId: string;
  title: string;
  client: string;
  clientInitials: string;
  clientBg: string;
  clientRating: number;
  clientReviews: number;
  clientLocation: string;
  clientMemberSince: string;
  budget: string;
  budgetType: string;
  deadline: string;
  daysLeft: number;
  progress: number;
  status: "active" | "completed" | "cancelled";
  category: string;
  tagLabel: string;
  tagColor: string;
  description: string;
  milestones: Milestone[];
  activity: ActivityItem[];
  escrowAmount: string;
  escrowReleased: string;
  contractDate: string;
  skills: string[];
  canLeaveReview: boolean;
  totalHoursRequired: number | null;
  hoursLogged: number;
  approvedHoursLogged: number;
  freelanceJobId: string | null;
  escrowStatus: string | null;
  rawStatus: string;
}

const AVATAR_BGS = [
  "bg-blue-100 text-blue-700",
  "bg-purple-100 text-purple-700",
  "bg-cyan-100 text-cyan-700",
  "bg-green-100 text-green-700",
  "bg-orange-100 text-orange-700",
  "bg-rose-100 text-rose-700",
];

const MILESTONE_STATUS_STYLES: Record<MilestoneStatus, { dot: string; label: string; labelColor: string }> = {
  completed: { dot: "bg-green-500", label: "Completed", labelColor: "text-green-700 bg-green-100" },
  "in-progress": { dot: "bg-amber-400 animate-pulse", label: "In Progress", labelColor: "text-amber-700 bg-amber-100" },
  upcoming: { dot: "bg-gray-300", label: "Upcoming", labelColor: "text-gray-500 bg-gray-100" },
};

function fmtINR(paise: number) {
  return `₹${Math.round(paise / 100).toLocaleString("en-IN")}`;
}

function personInitials(name: string) {
  const p = name.trim().split(/\s+/);
  if (!p[0]) return "??";
  return p.length === 1 ? p[0].slice(0, 2).toUpperCase() : (p[0][0] + p[p.length - 1][0]).toUpperCase();
}

function avatarBg(name: string) {
  return AVATAR_BGS[(name || "").charCodeAt(0) % AVATAR_BGS.length];
}

function formatDisplayDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function daysLeftFrom(deadline: string | null | undefined) {
  if (!deadline) return 0;
  return Math.max(0, Math.ceil((new Date(deadline).getTime() - Date.now()) / 86_400_000));
}

function mapMilestoneStatus(status: string): MilestoneStatus {
  if (status === "done") return "completed";
  if (status === "current") return "in-progress";
  return "upcoming";
}

function statusTag(status: string, progress: number) {
  if (status === "completed") return { label: "Completed", color: "bg-green-100 text-green-700" };
  if (status === "cancelled") return { label: "Cancelled", color: "bg-red-100 text-red-600" };
  if (status === "work_submitted") return { label: "In Review", color: "bg-amber-100 text-amber-700" };
  if (progress < 20) return { label: "Just Started", color: "bg-blue-100 text-blue-700" };
  return { label: "In Progress", color: "bg-green-100 text-green-700" };
}

function mapApiJob(raw: Record<string, unknown>): JobDetail {
  const status = String(raw.status ?? "active");
  const uiStatus: JobDetail["status"] =
    status === "completed" ? "completed" : status === "cancelled" ? "cancelled" : "active";
  const progress = Number(raw.progressPercent ?? 0);
  const tag = statusTag(status, progress);
  const clientName = String(raw.clientName ?? "Client");
  const deadlineRaw = (raw.deadline ?? raw.deadlineIso) as string | null | undefined;

  const milestones = ((raw.milestones as Array<Record<string, unknown>>) ?? []).map((m) => ({
    id: String(m.id ?? ""),
    title: String(m.title ?? ""),
    amount: fmtINR(Number(m.amount ?? 0)),
    dueDate: m.dueDate ? formatDisplayDate(String(m.dueDate)) : "—",
    status: mapMilestoneStatus(String(m.status ?? "pending")),
    deliverable: m.description ? String(m.description) : undefined,
  }));

  const escrowTotalPaise = Number(raw.escrowAmount ?? raw.budget ?? 0);
  const escrowReleasedPaise = Number(raw.escrowReleased ?? 0);

  const activity: ActivityItem[] = milestones
    .filter((m) => m.status === "completed")
    .slice(0, 3)
    .map((m, i) => ({
      id: `ms-${i}`,
      type: "milestone",
      text: `Completed milestone: ${m.title}`,
      time: m.dueDate,
      icon: "✓",
      iconBg: "bg-green-50",
    }));

  if (!activity.length) {
    activity.push({
      id: "started",
      type: "joined",
      text: "Contract started",
      time: raw.createdAt ? formatDisplayDate(String(raw.createdAt)) : "—",
      icon: "🤝",
      iconBg: "bg-gray-50",
    });
  }

  return {
    id: String(raw.id ?? ""),
    clientId: String(raw.clientId ?? ""),
    title: String(raw.title ?? ""),
    client: clientName,
    clientInitials: personInitials(clientName),
    clientBg: avatarBg(clientName),
    clientRating: 4.5,
    clientReviews: 0,
    clientLocation: "—",
    clientMemberSince: "—",
    budget: fmtINR(Number(raw.budget ?? 0)),
    budgetType: String(raw.budgetType ?? "Fixed"),
    deadline: deadlineRaw ? formatDisplayDate(String(deadlineRaw)) : "—",
    daysLeft: daysLeftFrom(deadlineRaw),
    progress,
    status: uiStatus,
    category: String(raw.category ?? "General"),
    tagLabel: tag.label,
    tagColor: tag.color,
    description: String(raw.description ?? "No description provided."),
    milestones,
    activity,
    escrowAmount: fmtINR(escrowTotalPaise),
    escrowReleased: fmtINR(escrowReleasedPaise),
    contractDate: raw.createdAt ? formatDisplayDate(String(raw.createdAt)) : "—",
    skills: Array.isArray(raw.skills) ? (raw.skills as string[]) : [],
    canLeaveReview: Boolean(raw.canLeaveReview),
    totalHoursRequired: raw.totalHoursRequired != null ? Number(raw.totalHoursRequired) : null,
    hoursLogged: Number(raw.hoursLogged ?? 0),
    approvedHoursLogged: Number(raw.approvedHoursLogged ?? 0),
    freelanceJobId: raw.freelanceJobId ? String(raw.freelanceJobId) : null,
    escrowStatus: raw.escrowStatus ? String(raw.escrowStatus) : null,
    rawStatus: status,
  };
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`w-3.5 h-3.5 ${i <= Math.floor(rating) ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function SubmitWorkModal({ jobId, onClose, onSubmitted }: { jobId: string; onClose: () => void; onSubmitted?: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch(`/api/user/jobs/${jobId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ message: message.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error?.message || "Could not submit work. Please try again.");
        return;
      }
      setSubmitted(true);
      onSubmitted?.();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-5 text-white flex items-start justify-between">
          <div>
            <p className="text-green-200 text-xs font-medium mb-1">Submit Deliverables</p>
            <h2 className="font-bold text-base">Milestone Submission</h2>
          </div>
          <button type="button" onClick={onClose} className="text-green-200 hover:text-white mt-0.5">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-4">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Work Submitted!</h3>
              <p className="text-gray-500 text-sm mb-5">The client has been notified and will review your deliverables within 3 business days.</p>
              <button type="button" onClick={onClose} className="w-full py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition">
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Deliverable Link or Description</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Paste a GitHub link, staging URL, or describe what you've completed..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition resize-none"
                />
              </div>
              {error && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}
              <button type="submit" disabled={submitting || message.trim().length < 10} className="w-full py-3 rounded-xl bg-green-600 text-white text-sm font-bold hover:bg-green-700 transition-all disabled:opacity-50">
                {submitting ? "Submitting…" : "Submit for Review"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

export default function DashboardJobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [showSubmit, setShowSubmit] = useState(false);
  const [showTracking, setShowTracking] = useState(false);
  const [job, setJob] = useState<JobDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const { isActive, session } = useWorkTracking();
  const trackingThisJob = isActive && session?.jobId === id;

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setNotFound(false);
    fetch(`/api/user/jobs/${encodeURIComponent(id)}`, { credentials: "include", cache: "no-store" })
      .then((r) => {
        if (r.status === 404) {
          setNotFound(true);
          setJob(null);
          return null;
        }
        return r.json();
      })
      .then((data) => {
        if (data && !data.error) setJob(mapApiJob(data as Record<string, unknown>));
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-20" />)}
        </div>
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (notFound || !job) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="text-5xl mb-4">🔍</p>
        <h1 className="text-xl font-bold text-gray-900 mb-2">Job Not Found</h1>
        <p className="text-gray-500 text-sm mb-6">This job may have been removed or you don&apos;t have access to it.</p>
        <Link href="/dashboard/jobs" className="bg-green-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors text-sm">
          Back to My Jobs
        </Link>
      </div>
    );
  }

  const completedMilestones = job.milestones.filter((m) => m.status === "completed").length;
  const totalMilestones = job.milestones.length;
  const escrowTotalNum = parseInt(job.escrowAmount.replace(/[₹,]/g, ""), 10) || 0;
  const escrowReleasedNum = parseInt(job.escrowReleased.replace(/[₹,]/g, ""), 10) || 0;

  return (
    <div className="space-y-6">
      <div>
        <nav className="flex items-center gap-1.5 text-sm text-gray-400 mb-4">
          <Link href="/dashboard/jobs" className="hover:text-green-600 transition-colors flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            My Jobs
          </Link>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-gray-700 font-medium truncate max-w-xs">{job.title}</span>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-bold shrink-0 ${job.clientBg}`}>
              {job.clientInitials}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="text-xl font-extrabold text-gray-900">{job.title}</h1>
                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${job.tagColor}`}>{job.tagLabel}</span>
              </div>
              <p className="text-sm text-gray-500">{job.client} · {job.category}</p>
            </div>
          </div>

          {job.status === "active" && (
            <div className="flex items-center gap-2 shrink-0 flex-wrap">
              <button
                type="button"
                onClick={() => setShowTracking(true)}
                className={`text-sm font-semibold px-4 py-2 rounded-xl transition-colors border ${
                  trackingThisJob
                    ? "text-emerald-700 bg-emerald-50 border-emerald-200 hover:bg-emerald-100"
                    : "text-gray-700 bg-white border-gray-200 hover:bg-gray-50"
                }`}
              >
                {trackingThisJob ? "View Tracking" : "Track Progress"}
              </button>
              <Link href="/dashboard/messages" className="text-sm font-semibold text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 px-4 py-2 rounded-xl transition-colors">
                Message Client
              </Link>
              <button type="button" onClick={() => setShowSubmit(true)} className="text-sm font-semibold text-white bg-green-600 hover:bg-green-700 px-4 py-2 rounded-xl transition-colors shadow-sm shadow-green-200">
                Submit Work
              </button>
            </div>
          )}
          {job.status === "completed" && job.canLeaveReview && (
            <Link href="/dashboard/reviews" className="text-sm font-semibold text-amber-700 bg-amber-50 border border-amber-200 hover:bg-amber-100 px-4 py-2 rounded-xl transition-colors shrink-0">
              Leave a Review
            </Link>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Budget", value: job.budget, sub: job.budgetType },
          { label: "Deadline", value: job.deadline, sub: job.daysLeft > 0 ? `${job.daysLeft} days left` : job.status === "completed" ? "Delivered" : "Past due" },
          { label: "Milestones", value: `${completedMilestones}/${totalMilestones}`, sub: "completed" },
          { label: "Escrow Released", value: job.escrowReleased, sub: `of ${job.escrowAmount}` },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <p className="text-xs text-gray-400 mb-1">{stat.label}</p>
            <p className="text-base font-extrabold text-gray-900">{stat.value}</p>
            <p className={`text-xs mt-0.5 ${stat.label === "Deadline" && job.daysLeft > 0 && job.daysLeft <= 7 ? "text-red-500 font-semibold" : "text-gray-400"}`}>
              {stat.sub}
            </p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-900">Overall Progress</h2>
              <span className="text-sm font-bold text-gray-700">{job.progress}%</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden mb-2">
              <div
                className={`h-full rounded-full transition-all duration-500 ${job.status === "cancelled" ? "bg-red-400" : job.progress === 100 ? "bg-green-500" : "bg-green-400"}`}
                style={{ width: `${job.progress}%` }}
              />
            </div>
            <p className="text-xs text-gray-400">{completedMilestones} of {totalMilestones} milestones completed</p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-5">Milestones</h2>
            {job.milestones.length === 0 ? (
              <p className="text-sm text-gray-400">No milestones defined for this contract.</p>
            ) : (
              <div className="space-y-4">
                {job.milestones.map((m, idx) => {
                  const s = MILESTONE_STATUS_STYLES[m.status];
                  return (
                    <div key={m.id || idx} className="relative pl-6">
                      {idx < job.milestones.length - 1 && <div className="absolute left-[7px] top-5 bottom-0 w-px bg-gray-100" />}
                      <div className={`absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm ${s.dot}`} />
                      <div className={`rounded-xl border p-4 transition-colors ${m.status === "in-progress" ? "border-amber-200 bg-amber-50/40" : m.status === "completed" ? "border-green-100 bg-green-50/30" : "border-gray-100 bg-gray-50/40"}`}>
                        <div className="flex items-start justify-between gap-3 flex-wrap">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap mb-1">
                              <span className="text-sm font-bold text-gray-900">{m.title}</span>
                              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.labelColor}`}>{s.label}</span>
                            </div>
                            {m.deliverable && <p className="text-xs text-gray-500 mt-0.5">Deliverable: {m.deliverable}</p>}
                            <p className="text-xs text-gray-400 mt-1">Due {m.dueDate}</p>
                          </div>
                          <p className="text-sm font-extrabold text-gray-900 shrink-0">{m.amount}</p>
                        </div>
                        {m.status === "in-progress" && job.status === "active" && (
                          <div className="mt-3 pt-3 border-t border-amber-200/60">
                            <button type="button" onClick={() => setShowSubmit(true)} className="text-xs font-semibold text-green-700 bg-green-100 hover:bg-green-200 px-3 py-1.5 rounded-lg transition-colors">
                              Submit Milestone
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-5">Activity</h2>
            <div className="space-y-4">
              {job.activity.map((item) => (
                <div key={item.id} className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-base shrink-0 ${item.iconBg}`}>{item.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-700">{item.text}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-3">Job Description</h2>
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{job.description}</p>
            {job.skills.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
                {job.skills.map((skill) => (
                  <span key={skill} className="bg-green-50 text-green-700 border border-green-200 text-xs font-medium px-2.5 py-1 rounded-lg">{skill}</span>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-4">Contract Details</h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
              <div>
                <dt className="text-xs text-gray-400 mb-0.5">Category</dt>
                <dd className="font-semibold text-gray-800">{job.category}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-400 mb-0.5">Budget type</dt>
                <dd className="font-semibold text-gray-800">{job.budgetType}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-400 mb-0.5">Contract status</dt>
                <dd className="font-semibold text-gray-800 capitalize">{job.rawStatus.replace(/_/g, " ")}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-400 mb-0.5">Project deadline</dt>
                <dd className="font-semibold text-gray-800">{job.deadline}</dd>
              </div>
              {job.totalHoursRequired != null && (
                <div>
                  <dt className="text-xs text-gray-400 mb-0.5">Hours required</dt>
                  <dd className="font-semibold text-gray-800">{job.totalHoursRequired}h</dd>
                </div>
              )}
              <div>
                <dt className="text-xs text-gray-400 mb-0.5">Hours logged</dt>
                <dd className="font-semibold text-gray-800">{job.hoursLogged}h{job.approvedHoursLogged > 0 ? ` (${job.approvedHoursLogged}h approved)` : ""}</dd>
              </div>
              {job.escrowStatus && (
                <div>
                  <dt className="text-xs text-gray-400 mb-0.5">Escrow status</dt>
                  <dd className="font-semibold text-gray-800 capitalize">{job.escrowStatus.replace(/_/g, " ")}</dd>
                </div>
              )}
              {job.freelanceJobId && (
                <div className="sm:col-span-2">
                  <dt className="text-xs text-gray-400 mb-0.5">Original job posting</dt>
                  <dd>
                    <Link href={`/jobs/${job.freelanceJobId}`} className="text-sm font-semibold text-green-600 hover:text-green-700">
                      View public job listing →
                    </Link>
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>

        <div className="space-y-5">
          {job.status === "active" && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h3 className="font-bold text-gray-900 text-sm mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <button type="button" onClick={() => setShowSubmit(true)} className="w-full flex items-center gap-2.5 py-2.5 px-3 rounded-xl text-sm font-semibold text-white bg-green-600 hover:bg-green-700 transition-colors">
                  Submit Work
                </button>
                <Link href="/dashboard/messages" className="w-full flex items-center gap-2.5 py-2.5 px-3 rounded-xl text-sm font-semibold text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                  Message Client
                </Link>
                <Link href="/dashboard/work-tracking" className="w-full flex items-center gap-2.5 py-2.5 px-3 rounded-xl text-sm font-semibold text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                  Track Work Hours
                </Link>
              </div>
            </div>
          )}

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-bold text-gray-900 text-sm mb-4">About the Employer</h3>
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${job.clientBg}`}>{job.clientInitials}</div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{job.client}</p>
                <p className="text-xs text-gray-400">{job.clientLocation}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 mb-3">
              <StarRating rating={job.clientRating} />
              <span className="text-xs font-semibold text-gray-700">{job.clientRating}</span>
            </div>
            <div className="space-y-1.5 text-xs text-gray-500 mb-4">
              <div className="flex justify-between">
                <span>Contract started</span>
                <span className="font-medium text-gray-700">{job.contractDate}</span>
              </div>
            </div>
            {job.clientId && (
              <Link href={`/dashboard/employers/${job.clientId}`} className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-sm font-semibold text-green-700 border border-green-200 bg-green-50 hover:bg-green-100 transition-colors">
                View Employer Profile
              </Link>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-bold text-gray-900 text-sm mb-4">Escrow Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Total in escrow</span>
                <span className="font-bold text-gray-900">{job.escrowAmount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Released to you</span>
                <span className="font-bold text-green-600">{job.escrowReleased}</span>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-gray-100">
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 rounded-full"
                  style={{ width: escrowTotalNum > 0 ? `${Math.round((escrowReleasedNum / escrowTotalNum) * 100)}%` : "0%" }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-1.5">
                {job.escrowAmount === job.escrowReleased ? "Fully paid out" : "Remaining released on milestone approval"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {showSubmit && (
        <SubmitWorkModal
          jobId={job.id}
          onClose={() => setShowSubmit(false)}
          onSubmitted={() => {
            fetch(`/api/user/jobs/${encodeURIComponent(job.id)}`, { credentials: "include", cache: "no-store" })
              .then((r) => r.ok ? r.json() : null)
              .then((data) => { if (data) setJob(mapApiJob(data as Record<string, unknown>)); });
          }}
        />
      )}

      {showTracking && (
        <TrackingProgressModal
          jobId={job.id}
          jobTitle={job.title}
          onClose={() => setShowTracking(false)}
        />
      )}
    </div>
  );
}
