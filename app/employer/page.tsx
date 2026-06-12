"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Stat { label: string; value: string; change: string; up: boolean | null; accentColor: string; iconColor: string; iconBg: string; iconD: string; }
interface RecentJob { id: string; title: string; postedAt: string; applications: number; status: string; budget: string; }
type AppStatus = "Pending" | "Accepted" | "Rejected" | "Shortlisted";
interface Application { id: string; name: string; role: string; initials: string; avatarColor: string; rating: number; proposed: string; jobTitle: string; experience: string; excerpt: string; submittedAt: string; status: AppStatus; }
interface OngoingJob { id: string; jobTitle: string; freelancer: { name: string; initials: string; color: string }; progress: number; totalAmount: number; releasedAmount: number; status: string; dueDate: string; }
interface ActivityItem { type: string; text: string; time: string; color: string; }

const JOB_STATUS_STYLE: Record<string, string> = { Active: "bg-green-100 text-green-700", Paused: "bg-amber-100 text-amber-700", Closed: "bg-slate-100 text-slate-500" };
const PAY_STATUS_STYLE: Record<string, string> = { Held: "bg-violet-100 text-violet-700", "Pending Release": "bg-amber-100 text-amber-700", Released: "bg-green-100 text-green-700" };

function fmt(n: number) { return "₹" + n.toLocaleString("en-IN"); }

function MiniStars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`w-3 h-3 ${i <= Math.round(rating) ? "text-yellow-400" : "text-slate-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function ProgressStrip({ pct }: { pct: number }) {
  const color = pct >= 80 ? "bg-green-500" : pct >= 50 ? "bg-blue-500" : "bg-amber-400";
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs font-semibold text-slate-500 w-8 text-right">{pct}%</span>
    </div>
  );
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

export default function EmployerDashboard() {
  const [stats, setStats] = useState<Stat[]>([]);
  const [recentJobs, setRecentJobs] = useState<RecentJob[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [ongoingJobs, setOngoingJobs] = useState<OngoingJob[]>([]);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [escrowTotal, setEscrowTotal] = useState(0);
  const [appFilter, setAppFilter] = useState<"All" | AppStatus>("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/employer/dashboard").then((r) => r.json()),
      fetch("/api/employer/jobs?limit=4").then((r) => r.json()),
      fetch("/api/employer/applications?limit=20").then((r) => r.json()),
      fetch("/api/employer/payments").then((r) => r.json()),
    ]).then(([dash, jobs, apps, payments]) => {
      const pay = payments.data ?? payments;
      setStats(Array.isArray(dash.stats) ? dash.stats : []);
      setActivity(dash.recentActivity ?? []);
      const fromDash = dash.recentJobPosts ?? [];
      const fromJobs = jobs.data ?? [];
      setRecentJobs((fromDash.length ? fromDash : fromJobs).slice(0, 4));
      const appRows = (dash.applications?.length ? dash.applications : apps.data) ?? [];
      setApplications(appRows);
      const jobRows = (dash.ongoingJobs?.length ? dash.ongoingJobs : pay.contracts) ?? [];
      setOngoingJobs(jobRows);
      setEscrowTotal(Number(
        dash.escrowSummary?.total ?? pay.summary?.totalEscrow ?? pay.summary?.totalHeld ?? 0,
      ));
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  async function handleDecision(id: string, decision: "Accepted" | "Rejected") {
    setApplications((prev) => prev.map((a) => a.id === id ? { ...a, status: decision } : a));
    await fetch(`/api/employer/applications/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: decision }),
    }).catch(() => {});
  }

  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const visibleApps = appFilter === "All" ? applications : applications.filter((a) => a.status === appFilter);
  const appCounts = {
    All: applications.length,
    Pending: applications.filter((a) => a.status === "Pending").length,
    Shortlisted: applications.filter((a) => a.status === "Shortlisted").length,
    Accepted: applications.filter((a) => a.status === "Accepted").length,
    Rejected: applications.filter((a) => a.status === "Rejected").length,
  };

  return (
    <div className="space-y-6 max-w-[1200px]">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Employer Dashboard</h1>
        <p className="text-sm text-slate-400 mt-0.5">{today}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {loading ? [...Array(4)].map((_, i) => <Skeleton key={i} className="h-28" />) : stats.map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="h-1 w-full" style={{ backgroundColor: s.accentColor }} />
            <div className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl ${s.iconBg} flex items-center justify-center`}>
                  <svg className={`w-5 h-5 ${s.iconColor}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={s.iconD} />
                  </svg>
                </div>
                {s.up !== null && (
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.up ? "bg-green-50 text-green-700" : "bg-slate-100 text-slate-500"}`}>
                    {s.up ? "↑" : "→"} {s.change}
                  </span>
                )}
              </div>
              <p className="text-3xl font-extrabold text-slate-900 mb-1">{s.value}</p>
              <p className="text-sm text-slate-500">{s.label}</p>
              {s.up === null && <p className="text-xs text-slate-400 mt-0.5">{s.change}</p>}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Jobs + Sidebar */}
      <div className="grid lg:grid-cols-[1fr_420px] gap-6">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <div>
              <h2 className="font-bold text-slate-900">Recent Job Posts</h2>
              <p className="text-xs text-slate-400 mt-0.5">{recentJobs.length} posted job{recentJobs.length !== 1 ? "s" : ""}</p>
            </div>
            <Link href="/employer/jobs" className="text-xs font-semibold text-green-600 hover:text-green-700 transition-colors">View All →</Link>
          </div>
          {loading ? (
            <div className="p-4 space-y-2">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-12" />)}</div>
          ) : (
            <div className="divide-y divide-slate-50">
              {recentJobs.map((job) => (
                <div key={job.id} className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50/60 transition-colors">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-800 text-sm truncate">{job.title}</p>
                    <div className="flex items-center gap-3 mt-1 flex-wrap">
                      <span className="text-xs text-slate-400">{job.postedAt}</span>
                      <span className="text-xs text-slate-300">·</span>
                      <span className="text-xs font-medium text-slate-500">{job.applications} application{job.applications !== 1 ? "s" : ""}</span>
                      <span className="text-xs text-slate-300">·</span>
                      <span className="text-xs font-semibold text-green-700">{job.budget}</span>
                    </div>
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${JOB_STATUS_STYLE[job.status] ?? "bg-slate-100 text-slate-500"}`}>{job.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-br from-violet-600 to-indigo-700 rounded-xl p-5 text-white">
            <div className="flex items-center gap-2 mb-3">
              <svg className="w-5 h-5 text-violet-200" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
              <span className="text-sm font-semibold text-violet-200">Escrow Summary</span>
            </div>
            <p className="text-3xl font-extrabold mb-1">{fmt(escrowTotal)}</p>
            <p className="text-xs text-violet-300 mb-4">Held across {ongoingJobs.filter(j => j.status === "Held").length} active contracts</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100"><h2 className="font-bold text-slate-900 text-sm">Recent Activity</h2></div>
            {loading ? (
              <div className="p-4 space-y-2">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-10" />)}</div>
            ) : (
              <div className="divide-y divide-slate-50">
                {activity.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 px-5 py-3 hover:bg-slate-50/60 transition-colors">
                    <div className={`w-8 h-8 rounded-full ${item.color} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                      {item.type === "application" ? "A" : item.type === "message" ? "M" : item.type === "payment" ? "₹" : "P"}
                    </div>
                    <p className="text-xs font-medium text-slate-700 leading-snug flex-1 min-w-0">{item.text}</p>
                    <span className="text-xs text-slate-400 shrink-0">{item.time}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Applications */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-slate-100">
          <div>
            <h2 className="font-bold text-slate-900">Applications</h2>
            <p className="text-xs text-slate-400 mt-0.5">{appCounts.Pending} pending review</p>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1 overflow-x-auto max-w-full">
            {(["All", "Pending", "Shortlisted", "Accepted", "Rejected"] as const).map((f) => (
              <button key={f} onClick={() => setAppFilter(f)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${appFilter === f ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
                {f} {appCounts[f] > 0 && <span className="ml-0.5 opacity-60">({appCounts[f]})</span>}
              </button>
            ))}
          </div>
        </div>
        {loading ? (
          <div className="p-4 space-y-2">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-20" />)}</div>
        ) : (
          <div className="divide-y divide-slate-50">
            {visibleApps.length === 0 ? (
              <div className="py-12 text-center text-slate-400"><p className="text-3xl mb-2">📭</p><p className="text-sm">No {appFilter.toLowerCase()} applications</p></div>
            ) : visibleApps.map((app) => (
              <div key={app.id} className="px-5 py-4 hover:bg-slate-50/50 transition-colors">
                <div className="flex gap-4 items-start">
                  <div className={`w-10 h-10 rounded-xl ${app.avatarColor} flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm`}>{app.initials}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start gap-2 justify-between mb-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-semibold text-slate-900 text-sm">{app.name}</p>
                          <span className="text-xs text-slate-400">{app.role}</span>
                          <div className="flex items-center gap-1"><MiniStars rating={app.rating} /><span className="text-xs font-medium text-slate-600">{app.rating}</span></div>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Applied for: <span className="font-medium text-slate-700">{app.jobTitle}</span>
                          <span className="mx-1.5 text-slate-300">·</span>Proposed: <span className="font-semibold text-green-700">{app.proposed}</span>
                          <span className="mx-1.5 text-slate-300">·</span>{app.experience} Level
                          <span className="mx-1.5 text-slate-300">·</span>{app.submittedAt}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {app.status === "Pending" ? (
                          <>
                            <button onClick={() => handleDecision(app.id, "Rejected")} className="text-xs font-semibold text-red-600 border border-red-200 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors">Reject</button>
                            <button onClick={() => handleDecision(app.id, "Accepted")} className="text-xs font-semibold text-white bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-lg transition-colors">Accept</button>
                          </>
                        ) : (
                          <span className={`text-xs font-bold px-3 py-1.5 rounded-lg ${
                            app.status === "Accepted" ? "bg-green-100 text-green-700"
                              : app.status === "Shortlisted" ? "bg-blue-100 text-blue-700"
                                : "bg-red-100 text-red-600"
                          }`}>
                            {app.status === "Accepted" ? "✓ Accepted"
                              : app.status === "Shortlisted" ? "★ Shortlisted"
                                : "✕ Rejected"}
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100 italic">&ldquo;{app.excerpt}&rdquo;</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Ongoing Jobs */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-5 py-4 border-b border-slate-100">
          <div><h2 className="font-bold text-slate-900">Ongoing Jobs</h2><p className="text-xs text-slate-400 mt-0.5">{ongoingJobs.length} jobs in progress</p></div>
          <div className="flex items-center gap-3">
            <Link href="/employer/work-tracking" className="text-xs font-semibold text-green-600 hover:text-green-700 transition-colors">Work Progress →</Link>
            <Link href="/employer/payments" className="text-xs font-semibold text-slate-500 hover:text-slate-700 transition-colors">Payments →</Link>
          </div>
        </div>
        {loading ? (
          <div className="p-4 space-y-2">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-16" />)}</div>
        ) : ongoingJobs.length === 0 ? (
          <div className="py-12 text-center text-slate-400">
            <p className="text-3xl mb-2">💼</p>
            <p className="text-sm">No ongoing jobs yet</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {ongoingJobs.map((job) => (
              <div key={job.id} className="px-5 py-4 hover:bg-slate-50/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl ${job.freelancer.color} flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm`}>{job.freelancer.initials}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-800 text-sm">{job.jobTitle}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{job.freelancer.name}</p>
                      </div>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${PAY_STATUS_STYLE[job.status] ?? "bg-slate-100 text-slate-500"}`}>
                        {job.status}: {fmt(job.totalAmount - job.releasedAmount)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <ProgressStrip pct={job.progress} />
                      </div>
                      <Link
                        href={`/employer/work-tracking/${encodeURIComponent(job.id)}`}
                        className="text-[10px] font-semibold text-green-700 bg-green-50 hover:bg-green-100 border border-green-200 px-2.5 py-1 rounded-lg shrink-0 transition-colors"
                      >
                        Screenshots
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
