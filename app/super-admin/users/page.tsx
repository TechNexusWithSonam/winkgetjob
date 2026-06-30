"use client";

import { useEffect, useState, useCallback } from "react";

type UserType = "Job Seeker" | "Employer";
type UserStatus = "Active" | "Suspended" | "Pending" | "Flagged";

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
  total_pending: number;
  total_flagged: number;
}

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100, 200, 500] as const;
type PageSize = (typeof PAGE_SIZE_OPTIONS)[number];

const ALL_STATUSES: UserStatus[] = ["Active", "Suspended", "Pending", "Flagged"];

const typeColor: Record<UserType, string> = {
  "Job Seeker": "bg-blue-100 text-blue-700",
  "Employer": "bg-indigo-100 text-indigo-700",
};

const statusColor: Record<UserStatus, string> = {
  Active: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Suspended: "bg-red-100 text-red-600 border-red-200",
  Pending: "bg-amber-100 text-amber-700 border-amber-200",
  Flagged: "bg-orange-100 text-orange-700 border-orange-200",
};

type FilterType = "All" | UserType;
type FilterStatus = "All" | UserStatus;
type ModalState =
  | { type: "view"; user: PlatformUser }
  | { type: "delete"; user: PlatformUser }
  | { type: "clear-all" }
  | null;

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

function normalizeStatus(status: string): UserStatus {
  if (ALL_STATUSES.includes(status as UserStatus)) return status as UserStatus;
  return "Active";
}

export default function UsersPage() {
  const [users, setUsers] = useState<PlatformUser[]>([]);
  const [stats, setStats] = useState<Stats>({
    total_active: 0,
    total_job_seekers: 0,
    total_employers: 0,
    total_suspended: 0,
    total_pending: 0,
    total_flagged: 0,
  });
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<FilterType>("All");
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("All");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<PageSize>(20);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [modal, setModal] = useState<ModalState>(null);
  const [statusUpdating, setStatusUpdating] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 350);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    setPage(1);
  }, [filterType, filterStatus, debouncedSearch, pageSize]);

  const loadData = useCallback(() => {
    setLoading(true);
    const params = new URLSearchParams({
      page: String(page),
      limit: String(pageSize),
    });
    if (filterType !== "All") params.set("type", filterType);
    if (filterStatus !== "All") params.set("status", filterStatus);
    if (debouncedSearch) params.set("search", debouncedSearch);

    fetch(`/api/super-admin/users?${params}`)
      .then((r) => r.json())
      .then((res) => {
        const rows = (res.data ?? []).map((u: PlatformUser & { status?: string }) => ({
          ...u,
          status: normalizeStatus(u.status ?? "Active"),
        }));
        setUsers(rows);
        if (res.stats) setStats(res.stats);
        setTotal(res.total ?? rows.length);
        setPages(res.pages ?? 1);
      })
      .catch(() => {
        setUsers([]);
      })
      .finally(() => setLoading(false));
  }, [filterType, filterStatus, debouncedSearch, page, pageSize]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function changeStatus(user: PlatformUser, newStatus: UserStatus) {
    if (newStatus === user.status) return;
    setStatusUpdating(user.id);
    try {
      const res = await fetch(`/api/super-admin/users/${user.id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setUsers((prev) =>
          prev.map((u) => (u.id === user.id ? { ...u, status: newStatus } : u)),
        );
        loadData();
      }
    } finally {
      setStatusUpdating(null);
    }
  }

  async function exportCsv() {
    setExporting(true);
    try {
      const params = new URLSearchParams();
      if (filterType !== "All") params.set("type", filterType);
      if (filterStatus !== "All") params.set("status", filterStatus);
      if (debouncedSearch) params.set("search", debouncedSearch);

      const res = await fetch(`/api/super-admin/users/export?${params}`);
      if (!res.ok) return;

      const blob = await res.blob();
      const disposition = res.headers.get("content-disposition") ?? "";
      const match = disposition.match(/filename="([^"]+)"/);
      const filename = match?.[1] ?? `users-export-${new Date().toISOString().slice(0, 10)}.csv`;

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setExporting(false);
    }
  }

  async function deleteUser(user: PlatformUser) {
    setDeleting(true);
    try {
      await fetch(`/api/super-admin/users/${user.id}`, { method: "DELETE" });
      setUsers((prev) => prev.filter((u) => u.id !== user.id));
      setTotal((prev) => Math.max(0, prev - 1));
      setModal(null);
      loadData();
    } finally {
      setDeleting(false);
    }
  }

  async function clearAllUsers() {
    setDeleting(true);
    try {
      await fetch("/api/super-admin/users", { method: "DELETE" });
      setUsers([]);
      setTotal(0);
      setModal(null);
      loadData();
    } finally {
      setDeleting(false);
    }
  }

  const hasFilters = filterType !== "All" || filterStatus !== "All" || debouncedSearch.length > 0;

  const statCards = [
    { label: "Total Active", value: stats.total_active, color: "text-emerald-600", bg: "bg-emerald-50", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
    { label: "Job Seekers", value: stats.total_job_seekers, color: "text-blue-600", bg: "bg-blue-50", icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
    { label: "Employers", value: stats.total_employers, color: "text-indigo-600", bg: "bg-indigo-50", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
    { label: "Suspended", value: stats.total_suspended, color: "text-red-600", bg: "bg-red-50", icon: "M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" },
    { label: "Pending", value: stats.total_pending, color: "text-amber-600", bg: "bg-amber-50", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
    { label: "Flagged", value: stats.total_flagged, color: "text-orange-600", bg: "bg-orange-50", icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" },
  ];

  const rangeStart = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const rangeEnd = Math.min(page * pageSize, total);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">All Users</h1>
          <p className="text-sm text-slate-400 mt-0.5">Manage job seekers and employers across the platform</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={exportCsv}
            disabled={exporting}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-900 disabled:opacity-60 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            {exporting ? "Exporting…" : "Export CSV"}
          </button>
          <button
            type="button"
            onClick={() => setModal({ type: "clear-all" })}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Clear All Data
          </button>
        </div>
      </div>

      <div>
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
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
        {hasFilters && (
          <p className="text-xs text-slate-400 mt-3">
            Stats reflect the current filters{debouncedSearch ? ` (search: "${debouncedSearch}")` : ""}.
          </p>
        )}
      </div>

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
        <div className="flex flex-wrap items-center gap-1 bg-slate-100 rounded-xl p-1">
          {(["All", ...ALL_STATUSES] as FilterStatus[]).map((s) => (
            <button key={s} onClick={() => setFilterStatus(s)} className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${filterStatus === s ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>{s}</button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-bold text-slate-800">
            Users{" "}
            <span className="ml-2 text-slate-400 font-normal text-sm">
              ({total} total{debouncedSearch ? ` matching "${debouncedSearch}"` : ""})
            </span>
          </h2>
          {!loading && total > 0 && (
            <p className="text-xs text-slate-400">
              Showing {rangeStart}–{rangeEnd} of {total}
            </p>
          )}
        </div>
        {loading ? (
          <div className="p-6 space-y-3">{[...Array(6)].map((_, i) => <Skeleton key={i} className="h-12" />)}</div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <th className="text-left px-4 py-3 w-14">S.no</th>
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
                    <tr><td colSpan={9} className="px-6 py-12 text-center text-slate-400 text-sm">No users match the current filters.</td></tr>
                  )}
                  {users.map((user, index) => (
                    <tr key={user.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="px-4 py-4 text-slate-500 text-xs font-semibold tabular-nums">
                        {(page - 1) * pageSize + index + 1}
                      </td>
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
                      <td className="px-6 py-4">
                        <select
                          value={user.status}
                          disabled={statusUpdating === user.id}
                          onChange={(e) => changeStatus(user, e.target.value as UserStatus)}
                          className={`text-xs font-bold px-2.5 py-1.5 rounded-lg border cursor-pointer focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:opacity-50 ${statusColor[user.status]}`}
                        >
                          {ALL_STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-6 py-4 text-slate-500 text-xs">{user.location || "—"}</td>
                      <td className="px-6 py-4 text-slate-700 font-semibold">{user.jobs_or_hires}</td>
                      <td className="px-6 py-4 text-slate-700 font-semibold">{fmtAmount(user.total_earnings_inr)}</td>
                      <td className="px-6 py-4 text-slate-400 text-xs">{fmtDate(user.last_active_at)}</td>
                      <td className="px-6 py-4">
                        <button onClick={() => setModal({ type: "view", user })} className="text-xs font-semibold text-violet-600 hover:text-violet-800 px-2.5 py-1.5 rounded-lg hover:bg-violet-50 transition-colors">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {total > 0 && (
              <div className="px-6 py-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <label htmlFor="page-size" className="text-xs text-slate-500 font-medium whitespace-nowrap">
                    Rows per page
                  </label>
                  <select
                    id="page-size"
                    value={pageSize}
                    onChange={(e) => setPageSize(Number(e.target.value) as PageSize)}
                    className="text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  >
                    {PAGE_SIZE_OPTIONS.map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page <= 1}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  {pages > 1 && (
                    <div className="flex items-center gap-1">
                      {Array.from({ length: pages }, (_, i) => i + 1)
                        .filter((p) => p === 1 || p === pages || Math.abs(p - page) <= 1)
                        .reduce<(number | "ellipsis")[]>((acc, p, idx, arr) => {
                          if (idx > 0 && p - (arr[idx - 1] as number) > 1) acc.push("ellipsis");
                          acc.push(p);
                          return acc;
                        }, [])
                        .map((item, idx) =>
                          item === "ellipsis" ? (
                            <span key={`e-${idx}`} className="px-2 text-slate-400">…</span>
                          ) : (
                            <button
                              key={item}
                              type="button"
                              onClick={() => setPage(item)}
                              className={`min-w-8 px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${page === item ? "bg-violet-600 text-white" : "text-slate-600 hover:bg-slate-100"}`}
                            >
                              {item}
                            </button>
                          ),
                        )}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.min(pages, p + 1))}
                    disabled={page >= pages}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {modal?.type === "view" && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setModal(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md" onClick={(e) => e.stopPropagation()}>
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
                  { label: "Location", value: modal.user.location || "—" },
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
              <div className="mt-6">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Change status</label>
                <select
                  value={modal.user.status}
                  disabled={statusUpdating === modal.user.id}
                  onChange={(e) => {
                    const newStatus = e.target.value as UserStatus;
                    changeStatus(modal.user, newStatus).then(() => {
                      setModal({ type: "view", user: { ...modal.user, status: newStatus } });
                    });
                  }}
                  className={`w-full text-sm font-semibold px-3 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-violet-500 ${statusColor[modal.user.status]}`}
                >
                  {ALL_STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-2 mt-4">
                <button onClick={() => setModal(null)} className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Close</button>
                <button
                  onClick={() => setModal({ type: "delete", user: modal.user })}
                  className="flex items-center gap-1.5 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-semibold transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Delete User
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete single user confirmation */}
      {modal?.type === "delete" && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setModal(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 text-center">
              <div className="w-14 h-14 rounded-2xl bg-red-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <h3 className="text-lg font-extrabold text-slate-800 mb-1">Delete User?</h3>
              <p className="text-sm text-slate-500 mb-1">
                <span className="font-semibold text-slate-700">{modal.user.name}</span>
              </p>
              <p className="text-xs text-slate-400 mb-6">This will permanently remove the user and all their data. This action cannot be undone.</p>
              <div className="flex gap-3">
                <button onClick={() => setModal(null)} className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
                <button
                  onClick={() => deleteUser(modal.user)}
                  disabled={deleting}
                  className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white rounded-xl text-sm font-semibold transition-colors"
                >
                  {deleting ? "Deleting…" : "Yes, Delete"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Clear all users confirmation */}
      {modal?.type === "clear-all" && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setModal(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 text-center">
              <div className="w-14 h-14 rounded-2xl bg-red-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-extrabold text-slate-800 mb-1">Clear All User Data?</h3>
              <p className="text-sm text-slate-500 mb-6">This will permanently delete <span className="font-bold text-red-600">all {total} users</span> from the platform. This action cannot be undone.</p>
              <div className="flex gap-3">
                <button onClick={() => setModal(null)} className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
                <button
                  onClick={clearAllUsers}
                  disabled={deleting}
                  className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white rounded-xl text-sm font-semibold transition-colors"
                >
                  {deleting ? "Clearing…" : "Yes, Clear All"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
