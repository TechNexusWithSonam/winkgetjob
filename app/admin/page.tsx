"use client";

import Link from "next/link";
import { useAdminRole, PERMISSION_LABELS, RESTRICTED_ACTIONS, type AdminRole } from "./admin-context";

const ALL_STATS = [
  {
    label: "Total Users", value: "24,381", change: "+312", up: true,
    permission: "monitoring",
    iconD: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
    roles: ["Admin", "Moderator"],
  },
  {
    label: "Active Jobs", value: "1,847", change: "+89", up: true,
    permission: "monitoring",
    iconD: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
    roles: ["Admin", "Moderator"],
  },
  {
    label: "Escrow Held", value: "₹4.2 Cr", change: "+₹18L", up: true,
    permission: "payments.view",
    iconD: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
    roles: ["Admin", "Finance"],
  },
  {
    label: "Open Disputes", value: "7", change: "2 escalated", up: false,
    permission: "disputes.view",
    iconD: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
    roles: ["Admin", "Moderator"],
  },
  {
    label: "Pending Verification", value: "14", change: "3 flagged", up: false,
    permission: "payments.verify",
    iconD: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 4h4m-4 4h4",
    roles: ["Admin", "Finance"],
  },
  {
    label: "Platform Revenue", value: "₹8.4L", change: "+12% MoM", up: true,
    permission: "payments.view",
    iconD: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    roles: ["Finance"],
  },
];

const RECENT_TASKS = [
  { time: "2h ago", action: "Verified payment transaction", contract: "EC-1039", type: "payment", permission: "payments.verify" },
  { time: "3h ago", action: "Flagged suspicious transaction", contract: "TXN-1044", type: "flag", permission: "payments.flag" },
  { time: "5h ago", action: "Added note to dispute", contract: "DIS-306", type: "dispute", permission: "disputes.manage" },
  { time: "Yesterday", action: "Flagged user account", contract: "USR-8821", type: "user", permission: "users.flag" },
  { time: "Yesterday", action: "Generated weekly report", contract: "RPT-042", type: "report", permission: "reports.generate" },
];

const QUICK_LINKS = [
  { label: "Platform Monitoring", desc: "View activity, jobs, and system status", href: "/admin/monitoring", permission: "monitoring", iconD: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
  { label: "User Management", desc: "View, flag, and monitor user accounts", href: "/admin/users", permission: "users.view", iconD: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" },
  { label: "Disputes", desc: "Manage and escalate contract disputes", href: "/admin/disputes", permission: "disputes.view", iconD: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" },
  { label: "Payment Verification", desc: "Verify and flag transactions", href: "/admin/payments", permission: "payments.view", iconD: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" },
  { label: "Reports & Logs", desc: "Generate and export permitted reports", href: "/admin/reports", permission: "reports.view", iconD: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
];

const accentColor: Record<AdminRole, string> = {
  Admin: "text-sky-600",
  Moderator: "text-amber-600",
  Finance: "text-emerald-600",
};

const accentBg: Record<AdminRole, string> = {
  Admin: "bg-sky-50",
  Moderator: "bg-amber-50",
  Finance: "bg-emerald-50",
};

const accentBorder: Record<AdminRole, string> = {
  Admin: "border-sky-200",
  Moderator: "border-amber-200",
  Finance: "border-emerald-200",
};

const accentRingBg: Record<AdminRole, string> = {
  Admin: "bg-sky-600",
  Moderator: "bg-amber-600",
  Finance: "bg-emerald-600",
};

const accentBadge: Record<AdminRole, string> = {
  Admin: "bg-sky-100 text-sky-700",
  Moderator: "bg-amber-100 text-amber-700",
  Finance: "bg-emerald-100 text-emerald-700",
};

export default function AdminDashboard() {
  const { role, profile, can } = useAdminRole();

  const visibleStats = ALL_STATS.filter((s) => can(s.permission));
  const visibleTasks = RECENT_TASKS.filter((t) => can(t.permission));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">Admin Dashboard</h1>
          <p className="text-sm text-slate-400 mt-0.5">Welcome back, {profile.name} — 7 May 2026</p>
        </div>
        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${accentBadge[role]}`}>
          <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${accentRingBg[role]}`} />
          {role} Session Active
        </span>
      </div>

      {/* Role permissions card */}
      <div className={`rounded-2xl border p-5 ${accentBg[role]} ${accentBorder[role]}`}>
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div className="flex-1">
            <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${accentColor[role]}`}>Your Access Level — {role} Role</p>
            <div className="flex flex-wrap gap-2">
              {PERMISSION_LABELS[role].map((p) => (
                <span key={p} className={`text-xs font-semibold px-2.5 py-1 rounded-full bg-white border ${accentBorder[role]} ${accentColor[role]}`}>
                  ✓ {p}
                </span>
              ))}
            </div>
          </div>
          <div className="sm:w-52 shrink-0">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Restricted</p>
            <ul className="space-y-1">
              {RESTRICTED_ACTIONS[role].map((r) => (
                <li key={r} className="flex items-center gap-1.5 text-xs text-slate-400">
                  <svg className="w-3 h-3 text-slate-300 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      {visibleStats.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {visibleStats.map((s) => (
            <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl ${accentBg[role]} ${accentColor[role]} flex items-center justify-center`}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={s.iconD} />
                  </svg>
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 ${s.up ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"}`}>
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={s.up ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"} /></svg>
                  {s.change}
                </span>
              </div>
              <p className="text-2xl font-extrabold text-slate-800">{s.value}</p>
              <p className="text-sm text-slate-400 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent activity */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="px-5 py-4 border-b border-slate-100">
            <h2 className="font-bold text-slate-800">Your Recent Activity</h2>
          </div>
          {visibleTasks.length === 0 ? (
            <div className="py-10 text-center text-slate-400 text-sm">No recent activity within your access scope.</div>
          ) : (
            <ul className="divide-y divide-slate-50">
              {visibleTasks.map((t, i) => (
                <li key={i} className="flex items-center gap-3 px-5 py-3.5">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${accentBg[role]} ${accentColor[role]}`}>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={
                        t.type === "payment" ? "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" :
                        t.type === "flag" ? "M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" :
                        t.type === "dispute" ? "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" :
                        t.type === "user" ? "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" :
                        "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      } />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-700">{t.action} — <span className="font-medium text-slate-500">{t.contract}</span></p>
                    <p className="text-xs text-slate-400 mt-0.5">{t.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Quick links */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="px-5 py-4 border-b border-slate-100">
            <h2 className="font-bold text-slate-800">Quick Access</h2>
          </div>
          <div className="p-3 space-y-1">
            {QUICK_LINKS.map((link) => {
              const permitted = can(link.permission);
              if (!permitted) {
                return (
                  <div key={link.href} className="flex items-center gap-3 px-3 py-2.5 rounded-xl opacity-40 cursor-not-allowed">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-400 flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-400">{link.label}</p>
                      <p className="text-xs text-slate-300">No access</p>
                    </div>
                  </div>
                );
              }
              return (
                <Link key={link.href} href={link.href} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors group hover:${accentBg[role]}`}>
                  <div className={`w-8 h-8 rounded-lg ${accentBg[role]} ${accentColor[role]} flex items-center justify-center shrink-0`}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}><path strokeLinecap="round" strokeLinejoin="round" d={link.iconD} /></svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-800">{link.label}</p>
                    <p className="text-xs text-slate-400 truncate">{link.desc}</p>
                  </div>
                  <svg className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ${accentColor[role]}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
