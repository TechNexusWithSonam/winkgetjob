"use client";

import { useEffect, useState, useCallback } from "react";

type UserType = "Job Seeker" | "Employer";
type UserStatus = "Active" | "Suspended" | "Pending";

interface PlatformUser {
  id: string;
  name: string;
  email: string;
  type: UserType;
  status: UserStatus;
  location: string;
  jobs_or_hires: number;
  total_earnings_inr: number;
  joined_at: string;
  last_active_at: string;
}

interface Stats {
  total_active: number;
  total_job_seekers: number;
  total_employers: number;
  total_suspended: number;
}

const typeColor: Record<UserType, string> = {
  "Job Seeker": "bg-blue-100 text-blue-700",
  "Employer": "bg-indigo-100 text-indigo-700",
};

const statusColor: Record<UserStatus, string> = {
  "Active": "bg-emerald-100 text-emerald-700",
  "Suspended": "bg-red-100 text-red-600",
  "Pending": "bg-amber-100 text-amber-700",
};

type FilterType = "All" | UserType;
type FilterStatus = "All" | UserStatus;
type ModalState = { type: "view"; user: PlatformUser } | { type: "suspend"; user: PlatformUser } | null;

function fmtAmount(inr: number) {
  if (inr >= 100000) return `₹${(inr / 100000).toFixed(2)}L`;
  if (inr >= 1000) return `₹${(inr / 1000).toFixed(0)}K`;
  return `₹${inr.toLocaleString("en-IN")}`;
}

function fmtDate(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const diffH = Math.floor((now.getTime() - d.getTime()) / 3600000);
  if (diffH < 24) return "Today";
  if (diffH < 48) return "Yesterday";
  if (diffH < 72) return "2 days ago";
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function fmtJoined(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { month: "short", year: "numeric" });
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

export default function UsersPage() {
  const [users, setUsers] = useState<PlatformUser[]>([]);
  const [stats, setStats] = useState<Stats>({ total_active: 0, total_job_seekers: 0, total_employers: 0, total_suspended: 0 });
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<FilterType>("All");
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("All");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState<ModalState>(null);

  const loadData = useCallback(() => {
    setLoading(true);
    const params = new URLSearchParams({ limit: "100" });
    if (filterType !== "All") params.set("type", filterType);
    if (filterStatus !== "All") params.set("status", filterStatus);
    if (search) params.set("search", search);
    fetch(`/api/super-admin/users?${params}`)
      .then((r) => r.json())
      .then((res) => {
        setUsers(res.data ?? []);
        if (res.stats) setStats(res.stats);
        setLoading(false);
      });
  }, [filterType, filterStatus, search]);

  useEffect(() => { loadData(); }, [loadData]);

  async function toggleSuspend(user: PlatformUser) {
    const newStatus = user.status === "Active" ? "Suspended" : "Active";
    await fetch(`/api/super-admin/users/${user.id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    setUsers((prev) => prev.map((u) => u.id === user.id ? { ...u, status: newStatus } : u));
    setStats((prev) => ({
      ...prev,
      total_active: newStatus === "Active" ? prev.total_active + 1 : prev.total_active - 1,
      total_suspended: newStatus === "Suspended" ? prev.total_suspended + 1 : prev.total_suspended - 1,
    }));
    setModal(null);
  }

  const statCards = [
    { label: "Total Active", value: stats.total_active, color: "text-emerald-600", bg: "bg-emerald-50", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
    { label: "Job Seekers", value: stats.total_job_seekers, color: "text-blue-600", bg: "bg-blue-50", icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
    { label: "Employers", value: stats.total_employers, color: "text-indigo-600", bg: "bg-indigo-50", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
    { label: "Suspended", value: stats.total_suspended, color: "text-red-600", bg: "bg-red-50", icon: "M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">All Users</h1>
          <p className="text-sm text-slate-400 mt-0.5">Manage job seekers and employers across the platform</p>
        </div>
        <a
          href="/api/super-admin/users/export"
          className="flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Export CSV
        </a>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex items-center gap-4">
            <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center shrink-0`}>
              <svg className={`w-5 h-5 ${s.color}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d={s.icon} />
              </svg>
            </div>
            <div>
              <p className={`text-2xl font-extrabold ${s.color}`}>{loading ? "—" : s.value}</p>
              <p className="text-xs text-slate-400">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-48">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            placeholder="Search by name, email, or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1">
          {(["All", "Job Seeker", "Employer"] as FilterType[]).map((t) => (
            <button key={t} onClick={() => setFilterType(t)} className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${filterType === t ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>{t}</button>
          ))}
        </div>
        <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1">
          {(["All", "Active", "Suspended", "Pending"] as FilterStatus[]).map((s) => (
            <button key={s} onClick={() => setFilterStatus(s)} className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${filterStatus === s ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>{s}</button>
          ))}
        </div>
      </div>

      {/* Users table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-bold text-slate-800">
            Users <span className="ml-2 text-slate-400 font-normal text-sm">({users.length} results)</span>
          </h2>
        </div>
        {loading ? (
          <div className="p-6 space-y-3">{[...Array(6)].map((_, i) => <Skeleton key={i} className="h-12" />)}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th className="text-left px-6 py-3">User</th>
                  <th className="text-left px-6 py-3">Type</th>
                  <th className="text-left px-6 py-3">Status</th>
                  <th className="text-left px-6 py-3">Location</th>
                  <th className="text-left px-6 py-3">Jobs / Hires</th>
                  <th className="text-left px-6 py-3">Earnings / Spent</th>
                  <th className="text-left px-6 py-3">Last Active</th>
                  <th className="text-left px-6 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {users.length === 0 && (
                  <tr><td colSpan={8} className="px-6 py-12 text-center text-slate-400 text-sm">No users match the current filters.</td></tr>
                )}
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm text-white shrink-0 ${user.type === "Employer" ? "bg-gradient-to-br from-indigo-500 to-purple-600" : "bg-gradient-to-br from-blue-500 to-cyan-600"}`}>
                          {user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800">{user.name}</p>
                          <p className="text-xs text-slate-400">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4"><span className={`text-xs font-bold px-2.5 py-1 rounded-full ${typeColor[user.type]}`}>{user.type}</span></td>
                    <td className="px-6 py-4"><span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusColor[user.status]}`}>{user.status}</span></td>
                    <td className="px-6 py-4 text-slate-500 text-xs">{user.location}</td>
                    <td className="px-6 py-4 text-slate-700 font-semibold">{user.jobs_or_hires}</td>
                    <td className="px-6 py-4 text-slate-700 font-semibold">{fmtAmount(user.total_earnings_inr)}</td>
                    <td className="px-6 py-4 text-slate-400 text-xs">{fmtDate(user.last_active_at)}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button onClick={() => setModal({ type: "view", user })} className="text-xs font-semibold text-violet-600 hover:text-violet-800 px-2.5 py-1.5 rounded-lg hover:bg-violet-50 transition-colors">View</button>
                        <button
                          onClick={() => setModal({ type: "suspend", user })}
                          className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-colors ${user.status === "Active" ? "text-red-600 hover:text-red-800 hover:bg-red-50" : "text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50"}`}
                        >
                          {user.status === "Active" ? "Suspend" : "Restore"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── Modals ── */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setModal(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md" onClick={(e) => e.stopPropagation()}>

            {modal.type === "view" && (
              <div className="p-6">
                <div className="flex items-center gap-4 mb-5">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-lg text-white shrink-0 ${modal.user.type === "Employer" ? "bg-gradient-to-br from-indigo-500 to-purple-600" : "bg-gradient-to-br from-blue-500 to-cyan-600"}`}>
                    {modal.user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-800">{modal.user.name}</h3>
                    <p className="text-sm text-slate-400">{modal.user.email}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "User ID", value: modal.user.id },
                    { label: "Account Type", value: modal.user.type },
                    { label: "Status", value: modal.user.status },
                    { label: "Location", value: modal.user.location },
                    { label: modal.user.type === "Employer" ? "Jobs Posted" : "Jobs Completed", value: String(modal.user.jobs_or_hires) },
                    { label: modal.user.type === "Employer" ? "Total Spent" : "Total Earned", value: fmtAmount(modal.user.total_earnings_inr) },
                    { label: "Member Since", value: fmtJoined(modal.user.joined_at) },
                    { label: "Last Active", value: fmtDate(modal.user.last_active_at) },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between py-2 border-b border-slate-50">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">{row.label}</span>
                      <span className="text-sm font-semibold text-slate-700">{row.value}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={() => setModal(null)} className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Close</button>
                  <button
                    onClick={() => setModal({ type: "suspend", user: modal.user })}
                    className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors ${modal.user.status === "Active" ? "bg-red-600 hover:bg-red-700" : "bg-emerald-600 hover:bg-emerald-700"}`}
                  >
                    {modal.user.status === "Active" ? "Suspend Account" : "Restore Account"}
                  </button>
                </div>
              </div>
            )}

            {modal.type === "suspend" && (
              <div className="p-6">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 ${modal.user.status === "Active" ? "bg-red-100" : "bg-emerald-100"}`}>
                  <svg className={`w-6 h-6 ${modal.user.status === "Active" ? "text-red-600" : "text-emerald-600"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    {modal.user.status === "Active"
                      ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                      : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />}
                  </svg>
                </div>
                <h3 className="text-lg font-extrabold text-slate-800 text-center mb-1">
                  {modal.user.status === "Active" ? "Suspend Account" : "Restore Account"}
                </h3>
                <p className="text-sm text-slate-500 text-center mb-6">
                  {modal.user.status === "Active"
                    ? `This will immediately block ${modal.user.name} from accessing the platform.`
                    : `This will restore full platform access for ${modal.user.name}.`}
                </p>
                <div className="flex gap-3">
                  <button onClick={() => setModal(null)} className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
                  <button
                    onClick={() => toggleSuspend(modal.user)}
                    className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors ${modal.user.status === "Active" ? "bg-red-600 hover:bg-red-700" : "bg-emerald-600 hover:bg-emerald-700"}`}
                  >
                    {modal.user.status === "Active" ? "Suspend" : "Restore"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
