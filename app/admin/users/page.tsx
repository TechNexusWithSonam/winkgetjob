"use client";

import { useState } from "react";
import Link from "next/link";
import { useAdminRole, type AdminRole } from "../admin-context";

type UserRole = "Freelancer" | "Employer";
type UserStatus = "Active" | "Flagged" | "Suspended" | "Pending";

interface PlatformUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  joined: string;
  lastActive: string;
  jobsOrProposals: number;
  totalSpentOrEarned: number;
  flagReason?: string;
}

const USERS: PlatformUser[] = [
  { id: "USR-1001", name: "Rahul Sharma", email: "rahul@gmail.com", role: "Freelancer", status: "Active", joined: "Jan 2025", lastActive: "Today", jobsOrProposals: 14, totalSpentOrEarned: 285000 },
  { id: "USR-1002", name: "TechVision Pvt Ltd", email: "hr@techvision.in", role: "Employer", status: "Active", joined: "Feb 2025", lastActive: "Today", jobsOrProposals: 8, totalSpentOrEarned: 620000 },
  { id: "USR-1003", name: "Priya Mehta", email: "priya.f@gmail.com", role: "Freelancer", status: "Active", joined: "Mar 2025", lastActive: "Yesterday", jobsOrProposals: 9, totalSpentOrEarned: 142000 },
  { id: "USR-1004", name: "StartupCore", email: "ops@startupcore.io", role: "Employer", status: "Flagged", joined: "Apr 2025", lastActive: "3 days ago", jobsOrProposals: 3, totalSpentOrEarned: 95000, flagReason: "Dispute DIS-306 — delayed payment release" },
  { id: "USR-1005", name: "Sanjay Kapoor", email: "sanjay.dev@gmail.com", role: "Freelancer", status: "Active", joined: "May 2025", lastActive: "Today", jobsOrProposals: 21, totalSpentOrEarned: 412000 },
  { id: "USR-1006", name: "Neha Joshi", email: "neha.design@gmail.com", role: "Freelancer", status: "Active", joined: "Jun 2025", lastActive: "2 days ago", jobsOrProposals: 6, totalSpentOrEarned: 78000 },
  { id: "USR-1007", name: "DataNexus", email: "admin@datanexus.co", role: "Employer", status: "Flagged", joined: "Aug 2025", lastActive: "1 week ago", jobsOrProposals: 1, totalSpentOrEarned: 88000, flagReason: "Dispute DIS-302 — alleged IP violation under legal review" },
  { id: "USR-1008", name: "Vikram Rao", email: "vikram.data@gmail.com", role: "Freelancer", status: "Suspended", joined: "Sep 2025", lastActive: "12 Apr 2026", jobsOrProposals: 4, totalSpentOrEarned: 32000, flagReason: "Multiple employer complaints about missed deliverables" },
  { id: "USR-1009", name: "Ananya Singh", email: "ananya.seo@gmail.com", role: "Freelancer", status: "Active", joined: "Oct 2025", lastActive: "Today", jobsOrProposals: 11, totalSpentOrEarned: 156000 },
  { id: "USR-1010", name: "GrowEasy Ltd", email: "grow@groweasy.in", role: "Employer", status: "Pending", joined: "May 2026", lastActive: "Never", jobsOrProposals: 0, totalSpentOrEarned: 0 },
];

const statusColor: Record<UserStatus, string> = {
  Active: "bg-emerald-100 text-emerald-700",
  Flagged: "bg-amber-100 text-amber-700",
  Suspended: "bg-red-100 text-red-700",
  Pending: "bg-slate-100 text-slate-600",
};

const accentColor: Record<AdminRole, string> = {
  Admin: "text-sky-600", Moderator: "text-amber-600", Finance: "text-emerald-600",
};
const accentBg: Record<AdminRole, string> = {
  Admin: "bg-sky-50", Moderator: "bg-amber-50", Finance: "bg-emerald-50",
};

function AccessDenied() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center py-20 text-center">
      <div className="w-16 h-16 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center mb-5">
        <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
        </svg>
      </div>
      <h2 className="text-lg font-extrabold text-slate-700 mb-1">Access Restricted</h2>
      <p className="text-sm text-slate-400 max-w-xs">User management is not available for the Finance role. Contact a Super Admin to request access.</p>
      <Link href="/admin" className="mt-6 text-sm font-semibold text-slate-500 hover:text-slate-700 transition-colors">← Back to Dashboard</Link>
    </div>
  );
}

export default function UsersPage() {
  const { role, can } = useAdminRole();

  if (!can("users.view")) return <AccessDenied />;

  const canManage = can("users.manage");
  const canFlag = can("users.flag");

  const [users, setUsers] = useState(USERS);
  const [filter, setFilter] = useState<UserRole | UserStatus | "All">("All");
  const [search, setSearch] = useState("");
  const [viewUser, setViewUser] = useState<PlatformUser | null>(null);
  const [flagModal, setFlagModal] = useState<PlatformUser | null>(null);
  const [flagReason, setFlagReason] = useState("");
  const [confirmSuspend, setConfirmSuspend] = useState<PlatformUser | null>(null);

  const filtered = users.filter((u) => {
    const matchFilter = filter === "All" || u.status === filter || u.role === filter;
    const matchSearch = !search || [u.name, u.email, u.id].some((v) => v.toLowerCase().includes(search.toLowerCase()));
    return matchFilter && matchSearch;
  });

  function flagUser(id: string, reason: string) {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, status: "Flagged", flagReason: reason } : u));
    setFlagModal(null);
    setFlagReason("");
  }

  function suspendUser(id: string) {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, status: "Suspended" } : u));
    setConfirmSuspend(null);
  }

  function unflagUser(id: string) {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, status: "Active", flagReason: undefined } : u));
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">User Management</h1>
        <p className="text-sm text-slate-400 mt-0.5">
          {canManage ? "View, flag, and manage platform user accounts" : "View and flag user accounts — suspension requires Admin role"}
        </p>
      </div>

      {!canManage && (
        <div className={`flex items-center gap-3 px-4 py-3 rounded-xl ${accentBg[role]} border border-amber-200`}>
          <svg className={`w-4 h-4 shrink-0 ${accentColor[role]}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <p className={`text-xs font-semibold ${accentColor[role]}`}>
            Moderator view: You can view and flag accounts. Account suspension is restricted to Admin role.
          </p>
        </div>
      )}

      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Users", value: users.length },
          { label: "Flagged", value: users.filter(u => u.status === "Flagged").length },
          { label: "Suspended", value: users.filter(u => u.status === "Suspended").length },
          { label: "Pending Verification", value: users.filter(u => u.status === "Pending").length },
        ].map(({ label, value }) => (
          <div key={label} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 text-center">
            <p className="text-2xl font-extrabold text-slate-800">{value}</p>
            <p className="text-xs font-semibold text-slate-400 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Search by name, email, or ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
        <div className="flex flex-wrap gap-2">
          {(["All", "Active", "Flagged", "Suspended", "Freelancer", "Employer"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-colors ${
                filter === f
                  ? `bg-sky-600 text-white`
                  : "bg-white text-slate-500 border border-slate-200 hover:border-sky-300"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Users table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <th className="text-left px-6 py-3">User</th>
                <th className="text-left px-6 py-3">Role</th>
                <th className="text-left px-6 py-3">Status</th>
                <th className="text-left px-6 py-3">Joined</th>
                <th className="text-left px-6 py-3">Last Active</th>
                <th className="text-left px-6 py-3">Activity</th>
                <th className="text-left px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((u) => (
                <tr key={u.id} className={`hover:bg-slate-50/60 transition-colors ${u.status === "Flagged" ? "bg-amber-50/30" : u.status === "Suspended" ? "bg-red-50/20" : ""}`}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs text-white shrink-0 ${
                        u.role === "Freelancer" ? "bg-gradient-to-br from-sky-500 to-blue-600" : "bg-gradient-to-br from-violet-500 to-indigo-600"
                      }`}>
                        {u.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">{u.name}</p>
                        <p className="text-xs text-slate-400">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${u.role === "Freelancer" ? "bg-sky-100 text-sky-700" : "bg-violet-100 text-violet-700"}`}>{u.role}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusColor[u.status]}`}>{u.status}</span>
                      {u.flagReason && (
                        <p className="text-xs text-amber-600 mt-1 max-w-[160px] truncate" title={u.flagReason}>{u.flagReason}</p>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-400">{u.joined}</td>
                  <td className="px-6 py-4 text-slate-500">{u.lastActive}</td>
                  <td className="px-6 py-4 text-slate-600 text-xs">
                    <p className="font-semibold">{u.jobsOrProposals} {u.role === "Freelancer" ? "proposals" : "jobs"}</p>
                    <p className="text-slate-400">₹{u.totalSpentOrEarned.toLocaleString("en-IN")}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setViewUser(u)}
                        className="text-xs font-semibold text-slate-500 hover:bg-slate-100 px-2 py-1 rounded-lg transition-colors"
                      >
                        View
                      </button>
                      {canFlag && u.status === "Active" && (
                        <button
                          onClick={() => { setFlagModal(u); setFlagReason(""); }}
                          className="text-xs font-semibold text-amber-600 hover:bg-amber-50 px-2 py-1 rounded-lg transition-colors"
                        >
                          Flag
                        </button>
                      )}
                      {canFlag && u.status === "Flagged" && (
                        <button
                          onClick={() => unflagUser(u.id)}
                          className="text-xs font-semibold text-emerald-600 hover:bg-emerald-50 px-2 py-1 rounded-lg transition-colors"
                        >
                          Unflag
                        </button>
                      )}
                      {canManage && u.status !== "Suspended" && (
                        <button
                          onClick={() => setConfirmSuspend(u)}
                          className="text-xs font-semibold text-red-600 hover:bg-red-50 px-2 py-1 rounded-lg transition-colors"
                        >
                          Suspend
                        </button>
                      )}
                      {!canManage && u.status === "Flagged" && (
                        <span className="text-xs text-slate-300 flex items-center gap-1" title="Suspension requires Admin role">
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                          Suspend
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* View user modal */}
      {viewUser && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setViewUser(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-white ${viewUser.role === "Freelancer" ? "bg-gradient-to-br from-sky-500 to-blue-600" : "bg-gradient-to-br from-violet-500 to-indigo-600"}`}>
                    {viewUser.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-extrabold text-slate-800">{viewUser.name}</p>
                    <p className="text-xs text-slate-400">{viewUser.email}</p>
                  </div>
                </div>
                <button onClick={() => setViewUser(null)} className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "User ID", val: viewUser.id },
                  { label: "Role", val: viewUser.role },
                  { label: "Status", val: viewUser.status },
                  { label: "Joined", val: viewUser.joined },
                  { label: "Last Active", val: viewUser.lastActive },
                  { label: viewUser.role === "Freelancer" ? "Proposals" : "Jobs Posted", val: viewUser.jobsOrProposals.toString() },
                ].map(({ label, val }) => (
                  <div key={label} className="bg-slate-50 rounded-xl p-3">
                    <p className="text-xs text-slate-400 mb-0.5">{label}</p>
                    <p className="text-sm font-semibold text-slate-800">{val}</p>
                  </div>
                ))}
              </div>
              {viewUser.flagReason && (
                <div className="mt-3 p-3 bg-amber-50 border border-amber-100 rounded-xl">
                  <p className="text-xs font-bold text-amber-700 mb-1">Flag Reason</p>
                  <p className="text-xs text-amber-600">{viewUser.flagReason}</p>
                </div>
              )}
              <p className="mt-4 text-xs text-slate-400 text-center">
                Account deletion and permanent ban are restricted to Super Admin.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Flag modal */}
      {flagModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setFlagModal(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-extrabold text-slate-800 mb-1">Flag Account</h3>
            <p className="text-sm text-slate-400 mb-4">{flagModal.name} — {flagModal.email}</p>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Reason for flagging</label>
            <textarea
              rows={3}
              className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
              placeholder="Describe the issue clearly..."
              value={flagReason}
              onChange={(e) => setFlagReason(e.target.value)}
            />
            <p className="text-xs text-slate-400 mt-2">This will be visible to the Super Admin for review. You cannot suspend; that action requires Admin role.</p>
            <div className="flex gap-3 mt-4">
              <button onClick={() => setFlagModal(null)} className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
              <button
                disabled={!flagReason.trim()}
                onClick={() => flagUser(flagModal.id, flagReason)}
                className="flex-1 px-4 py-2.5 bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white rounded-xl text-sm font-semibold transition-colors"
              >
                Flag Account
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Suspend confirm modal */}
      {confirmSuspend && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setConfirmSuspend(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6" onClick={(e) => e.stopPropagation()}>
            <div className="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>
            </div>
            <h3 className="text-lg font-extrabold text-slate-800 text-center mb-1">Suspend Account</h3>
            <p className="text-sm text-slate-500 text-center mb-2">{confirmSuspend.name}</p>
            <p className="text-xs text-slate-400 text-center mb-6">This will restrict the user's access. Only a Super Admin can permanently delete or reinstate the account.</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmSuspend(null)} className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
              <button onClick={() => suspendUser(confirmSuspend.id)} className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-semibold transition-colors">Suspend</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
