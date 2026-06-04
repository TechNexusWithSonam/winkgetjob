"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

interface ActiveJob { id: string; title: string; clientName: string; budget: string; progressPercent: number; daysLeft: number; }
interface RecentItem { id: string; jobTitle: string; clientName?: string; bidAmount: string; status: string; submittedAt: string; }
interface ChartPoint { period: string; amount: number; }
interface Stats {
  activeJobs: number;
  totalEarnings: number;
  pendingApplications: number;
  pendingProposals: number;
  completedJobs: number;
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

function ProgressBar({ progress }: { progress: number }) {
  const color = progress >= 90 ? "bg-emerald-500" : progress >= 60 ? "bg-green-500" : progress >= 30 ? "bg-amber-400" : "bg-blue-400";
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-700 ${color}`} style={{ width: `${progress}%` }} />
      </div>
      <span className="text-xs font-semibold text-gray-500 shrink-0 w-8 text-right">{progress}%</span>
    </div>
  );
}

const PROPOSAL_STATUS: Record<string, { bg: string; text: string }> = {
  pending: { bg: "bg-gray-100", text: "text-gray-600" },
  "Under Review": { bg: "bg-blue-100", text: "text-blue-700" },
  accepted: { bg: "bg-green-100", text: "text-green-700" },
  rejected: { bg: "bg-red-100", text: "text-red-600" },
  withdrawn: { bg: "bg-gray-100", text: "text-gray-400" },
};

function EarningsChart({ data }: { data: ChartPoint[] }) {
  if (!data.length) return null;
  const W = 760, H = 200, padL = 52, padR = 20, padT = 18, padB = 38;
  const cW = W - padL - padR, cH = H - padT - padB;
  const rawMax = Math.max(...data.map((d) => d.amount));
  const max = Math.ceil((rawMax * 1.2) / 10000) * 10000 || 10000;
  const xStep = cW / Math.max(data.length - 1, 1);
  const pts = data.map((d, i) => ({ x: padL + i * xStep, y: padT + cH - (d.amount / max) * cH }));
  let line = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const cp1x = pts[i - 1].x + xStep / 3, cp2x = pts[i].x - xStep / 3;
    line += ` C ${cp1x.toFixed(1)} ${pts[i - 1].y.toFixed(1)}, ${cp2x.toFixed(1)} ${pts[i].y.toFixed(1)}, ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}`;
  }
  const area = line + ` L ${pts[pts.length - 1].x.toFixed(1)} ${(padT + cH).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(padT + cH).toFixed(1)} Z`;
  const yLevels = [0, 0.25, 0.5, 0.75, 1].map((f) => ({ y: padT + cH * (1 - f), label: `₹${Math.round((max * f) / 1000)}k` }));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: "200px" }}>
      <defs>
        <linearGradient id="eg2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16a34a" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#16a34a" stopOpacity="0.01" />
        </linearGradient>
      </defs>
      {yLevels.map((level, i) => (
        <g key={i}>
          <line x1={padL} y1={level.y} x2={W - padR} y2={level.y} stroke="#f3f4f6" strokeWidth="1" />
          <text x={padL - 6} y={level.y + 4} textAnchor="end" fontSize="11" fill="#9ca3af">{level.label}</text>
        </g>
      ))}
      <path d={area} fill="url(#eg2)" />
      <path d={line} fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((pt, i) => (
        <g key={i}>
          <circle cx={pt.x} cy={pt.y} r="5" fill="#16a34a" />
          <circle cx={pt.x} cy={pt.y} r="3" fill="white" />
          <text x={pt.x} y={H - 6} textAnchor="middle" fontSize="11" fill="#9ca3af">{data[i].period}</text>
        </g>
      ))}
    </svg>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

const STAT_META = [
  { key: "activeJobs", label: "Active Jobs", bg: "bg-green-50", iconBg: "bg-green-100", iconColor: "text-green-600", valueColor: "text-green-700", iconD: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
  { key: "totalEarnings", label: "Total Earnings", bg: "bg-blue-50", iconBg: "bg-blue-100", iconColor: "text-blue-600", valueColor: "text-blue-700", iconD: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
  { key: "pendingApplications", label: "Pending Applications", bg: "bg-amber-50", iconBg: "bg-amber-100", iconColor: "text-amber-600", valueColor: "text-amber-700", iconD: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
  { key: "pendingProposals", label: "Hire Requests", bg: "bg-orange-50", iconBg: "bg-orange-100", iconColor: "text-orange-600", valueColor: "text-orange-700", iconD: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  { key: "completedJobs", label: "Completed Jobs", bg: "bg-purple-50", iconBg: "bg-purple-100", iconColor: "text-purple-600", valueColor: "text-purple-700", iconD: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" },
];

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [activeJobs, setActiveJobs] = useState<ActiveJob[]>([]);
  const [applications, setApplications] = useState<RecentItem[]>([]);
  const [proposals, setProposals] = useState<RecentItem[]>([]);
  const [chart, setChart] = useState<ChartPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState("");

  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  useEffect(() => {
    Promise.all([
      fetch("/api/user/dashboard").then((r) => r.json()),
      fetch("/api/user/settings").then((r) => r.json()),
    ])
      .then(([dash, settings]) => {
        setStats(dash.stats ?? null);
        setActiveJobs(dash.activeJobs ?? []);
        setApplications(dash.recentApplications ?? []);
        setProposals(dash.recentProposals ?? []);
        setChart(dash.earningsChart ?? []);
        const firstName = settings?.profile?.fullName?.split(" ")[0] ?? "";
        setUserName(firstName);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const thisMonthAmt = chart.length ? chart[chart.length - 1].amount : 0;
  const prevMonthAmt = chart.length > 1 ? chart[chart.length - 2].amount : 0;
  const monthGrowth = prevMonthAmt > 0 ? (((thisMonthAmt - prevMonthAmt) / prevMonthAmt) * 100).toFixed(1) : "0.0";
  const totalChartEarnings = chart.reduce((s, d) => s + d.amount, 0);

  function formatStat(key: string, value: number) {
    if (key === "totalEarnings") return `₹${value.toLocaleString("en-IN")}`;
    return String(value);
  }

  return (
    <div className="space-y-6 max-w-[1200px]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">{getGreeting()}, {userName} 👋</h1>
          <p className="text-sm text-gray-400 mt-0.5">{today}</p>
        </div>
        <Link href="/jobs" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Browse New Jobs
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {loading ? [...Array(4)].map((_, i) => <Skeleton key={i} className="h-32" />) : (
          STAT_META.map((m) => {
            const val = stats ? (stats as unknown as Record<string, number>)[m.key] ?? 0 : 0;
            return (
              <div key={m.key} className={`${m.bg} rounded-2xl p-5 border border-white shadow-sm`}>
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl ${m.iconBg} flex items-center justify-center`}>
                    <svg className={`w-5 h-5 ${m.iconColor}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={m.iconD} />
                    </svg>
                  </div>
                </div>
                <p className={`text-3xl font-extrabold ${m.valueColor} mb-1`}>{formatStat(m.key, val)}</p>
                <p className="text-sm font-medium text-gray-500">{m.label}</p>
              </div>
            );
          })
        )}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
            <div>
              <h2 className="font-bold text-gray-900">Recent Applications</h2>
              <p className="text-xs text-gray-400 mt-0.5">Jobs you applied to</p>
            </div>
            <Link href="/dashboard/applications" className="text-xs font-semibold text-green-600 hover:text-green-700">View All →</Link>
          </div>
          <div className="divide-y divide-gray-50 max-h-[320px] overflow-y-auto">
            {loading ? [...Array(2)].map((_, i) => <div key={i} className="p-4"><Skeleton className="h-12" /></div>) :
              applications.length === 0 ? (
                <div className="p-8 text-center text-sm text-gray-400">No applications yet</div>
              ) : (
                applications.map((a) => {
                  const badge = PROPOSAL_STATUS[a.status] ?? PROPOSAL_STATUS.pending;
                  return (
                    <div key={a.id} className="px-5 py-3.5 hover:bg-gray-50/60">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className="text-sm font-medium text-gray-800 line-clamp-1">{a.jobTitle}</p>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 ${badge.bg} ${badge.text}`}>{a.status}</span>
                      </div>
                      <p className="text-xs text-gray-400">{a.clientName}</p>
                      <p className="text-sm font-bold text-green-700 mt-1">{a.bidAmount}</p>
                    </div>
                  );
                })
              )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
            <div>
              <h2 className="font-bold text-gray-900">Hire Requests</h2>
              <p className="text-xs text-gray-400 mt-0.5">Invitations from employers</p>
            </div>
            <Link href="/dashboard/proposals" className="text-xs font-semibold text-green-600 hover:text-green-700">View All →</Link>
          </div>
          <div className="divide-y divide-gray-50 max-h-[320px] overflow-y-auto">
            {loading ? [...Array(2)].map((_, i) => <div key={i} className="p-4"><Skeleton className="h-12" /></div>) :
              proposals.length === 0 ? (
                <div className="p-8 text-center text-sm text-gray-400">No hire requests yet</div>
              ) : (
                proposals.map((p) => {
                  const badge = PROPOSAL_STATUS[p.status] ?? PROPOSAL_STATUS.pending;
                  return (
                    <div key={p.id} className="px-5 py-3.5 hover:bg-gray-50/60">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className="text-sm font-medium text-gray-800 line-clamp-1">{p.jobTitle}</p>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 ${badge.bg} ${badge.text}`}>{p.status}</span>
                      </div>
                      <p className="text-xs text-gray-400">{p.clientName}</p>
                      <p className="text-sm font-bold text-green-700 mt-1">{p.bidAmount}</p>
                    </div>
                  );
                })
              )}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-1 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
            <div>
              <h2 className="font-bold text-gray-900">Active Jobs</h2>
              <p className="text-xs text-gray-400 mt-0.5">{activeJobs.length} jobs currently in progress</p>
            </div>
            <Link href="/dashboard/jobs" className="text-xs font-semibold text-green-600 hover:text-green-700 transition-colors">View All →</Link>
          </div>
          <div className="divide-y divide-gray-50">
            {loading ? [...Array(3)].map((_, i) => <div key={i} className="p-5"><Skeleton className="h-16" /></div>) :
              activeJobs.length === 0 ? (
                <div className="p-8 text-center text-sm text-gray-400">No active jobs</div>
              ) : (
                activeJobs.map((job) => (
                  <div key={job.id} className="px-5 py-4 hover:bg-gray-50/60 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-sm">
                        {job.clientName.split(" ").map((w: string) => w[0]).join("").slice(0, 2)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <div className="min-w-0">
                            <p className="font-semibold text-gray-900 text-sm truncate">{job.title}</p>
                            <p className="text-xs text-gray-400 mt-0.5">{job.clientName}</p>
                          </div>
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-full shrink-0 ${job.daysLeft <= 3 ? "bg-red-100 text-red-600" : job.daysLeft <= 7 ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"}`}>
                            {job.daysLeft}d left
                          </span>
                        </div>
                        <div className="mt-3">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-xs text-gray-400">Completion</span>
                            <span className="text-xs font-semibold text-gray-600">{job.budget}</span>
                          </div>
                          <ProgressBar progress={job.progressPercent} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )
            }
          </div>
        </div>

      </div>

      {/* Earnings Chart */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 border-b border-gray-50">
          <div>
            <h2 className="font-bold text-gray-900">Earnings Overview</h2>
            <p className="text-xs text-gray-400 mt-0.5">Last {chart.length} months</p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="text-center px-3 py-1.5 bg-green-50 rounded-xl">
              <p className="text-xs text-gray-400">This Month</p>
              <p className="text-sm font-extrabold text-green-700">₹{(thisMonthAmt / 1000).toFixed(0)}k</p>
            </div>
            <div className="text-center px-3 py-1.5 bg-blue-50 rounded-xl">
              <p className="text-xs text-gray-400">Total ({chart.length} mo)</p>
              <p className="text-sm font-extrabold text-blue-700">₹{(totalChartEarnings / 1000).toFixed(0)}k</p>
            </div>
            <div className="text-center px-3 py-1.5 bg-emerald-50 rounded-xl">
              <p className="text-xs text-gray-400">Growth</p>
              <p className="text-sm font-extrabold text-emerald-700">+{monthGrowth}%</p>
            </div>
          </div>
        </div>
        <div className="px-3 py-4">
          {loading ? <Skeleton className="h-48" /> : <EarningsChart data={chart} />}
        </div>
      </div>
    </div>
  );
}
