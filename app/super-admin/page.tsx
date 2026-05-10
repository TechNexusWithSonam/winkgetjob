"use client";

import Link from "next/link";

const PLATFORM_STATS = [
  { label: "Total Users", value: "24,381", change: "+312 this week", up: true, iconD: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z", color: "violet" },
  { label: "Active Jobs", value: "1,847", change: "+89 today", up: true, iconD: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", color: "blue" },
  { label: "Escrow Held (₹)", value: "₹4.2 Cr", change: "+₹18L today", up: true, iconD: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z", color: "emerald" },
  { label: "Open Disputes", value: "7", change: "2 escalated", up: false, iconD: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z", color: "red" },
];

const RECENT_ACTIVITY = [
  { time: "2 min ago", actor: "Admin Priya", action: "Released escrow payment", target: "Contract #EC-1042", type: "payment", severity: "info" },
  { time: "14 min ago", actor: "Super Admin", action: "Deactivated admin account", target: "admin@oldteam.com", type: "admin", severity: "warning" },
  { time: "31 min ago", actor: "Admin Karan", action: "Resolved dispute", target: "Dispute #DIS-304", type: "dispute", severity: "success" },
  { time: "1 hr ago", actor: "System", action: "Feature toggle disabled", target: "Crypto Payments", type: "settings", severity: "warning" },
  { time: "2 hr ago", actor: "Admin Priya", action: "Created new admin account", target: "moderator@winkgetjob.com", type: "admin", severity: "info" },
  { time: "3 hr ago", actor: "Super Admin", action: "Updated security policy", target: "2FA enforcement enabled", type: "settings", severity: "info" },
  { time: "5 hr ago", actor: "Admin Rohan", action: "Put payment on hold", target: "Contract #EC-0991", type: "payment", severity: "warning" },
];

const QUICK_ACTIONS = [
  { label: "Manage Admins", desc: "Create or update admin accounts", href: "/super-admin/admins", iconD: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" },
  { label: "Review Disputes", desc: "7 disputes awaiting action", href: "/super-admin/disputes", iconD: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z", danger: true },
  { label: "Payment Control", desc: "Manage escrow & transactions", href: "/super-admin/payments", iconD: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" },
  { label: "System Settings", desc: "Configure platform behaviour", href: "/super-admin/settings", iconD: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" },
  { label: "Audit Logs", desc: "Full history of admin actions", href: "/super-admin/audit-logs", iconD: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" },
];

const HEALTH = [
  { service: "API Gateway", status: "operational", latency: "42ms" },
  { service: "Escrow Engine", status: "operational", latency: "18ms" },
  { service: "Auth Service", status: "operational", latency: "11ms" },
  { service: "Notification Queue", status: "degraded", latency: "340ms" },
  { service: "File Storage", status: "operational", latency: "62ms" },
];

function StatCard({ stat }: { stat: typeof PLATFORM_STATS[0] }) {
  const colorMap: Record<string, { bg: string; icon: string; badge: string }> = {
    violet: { bg: "bg-violet-50", icon: "text-violet-600", badge: "bg-violet-600 text-white" },
    blue: { bg: "bg-blue-50", icon: "text-blue-600", badge: "bg-blue-600 text-white" },
    emerald: { bg: "bg-emerald-50", icon: "text-emerald-600", badge: "bg-emerald-600 text-white" },
    red: { bg: "bg-red-50", icon: "text-red-600", badge: "bg-red-100 text-red-600" },
  };
  const c = colorMap[stat.color];
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl ${c.bg} ${c.icon} flex items-center justify-center`}>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
            <path strokeLinecap="round" strokeLinejoin="round" d={stat.iconD} />
          </svg>
        </div>
        <span className={`text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 ${stat.up ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"}`}>
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={stat.up ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"} />
          </svg>
          {stat.change}
        </span>
      </div>
      <p className="text-2xl font-extrabold text-slate-800">{stat.value}</p>
      <p className="text-sm text-slate-400 mt-0.5">{stat.label}</p>
    </div>
  );
}

const severityStyles: Record<string, string> = {
  info: "bg-blue-50 text-blue-600",
  warning: "bg-amber-50 text-amber-600",
  success: "bg-emerald-50 text-emerald-600",
  danger: "bg-red-50 text-red-600",
};

const typeIcons: Record<string, string> = {
  payment: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
  admin: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
  dispute: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
  settings: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z",
};

export default function SuperAdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">Platform Dashboard</h1>
          <p className="text-sm text-slate-400 mt-0.5">Full visibility across WinkGetJob — 7 May 2026</p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-violet-100 text-violet-700">
          <span className="w-1.5 h-1.5 bg-violet-500 rounded-full animate-pulse" />
          Super Admin Session Active
        </span>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {PLATFORM_STATS.map((s) => <StatCard key={s.label} stat={s} />)}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent activity */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <h2 className="font-bold text-slate-800">Recent Admin Activity</h2>
            <Link href="/super-admin/audit-logs" className="text-xs font-semibold text-violet-600 hover:text-violet-800 transition-colors">
              View all logs →
            </Link>
          </div>
          <ul className="divide-y divide-slate-50">
            {RECENT_ACTIVITY.map((entry, i) => (
              <li key={i} className="flex items-start gap-3 px-5 py-3.5">
                <div className={`mt-0.5 w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${severityStyles[entry.severity]}`}>
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={typeIcons[entry.type]} />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-700">
                    <span className="font-semibold text-slate-900">{entry.actor}</span>
                    {" "}{entry.action}{" "}
                    <span className="font-medium text-slate-600">{entry.target}</span>
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">{entry.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {/* System health */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="px-5 py-4 border-b border-slate-100">
              <h2 className="font-bold text-slate-800">System Health</h2>
            </div>
            <ul className="divide-y divide-slate-50">
              {HEALTH.map((svc) => (
                <li key={svc.service} className="flex items-center justify-between px-5 py-3">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${svc.status === "operational" ? "bg-emerald-400" : "bg-amber-400"}`} />
                    <span className="text-sm text-slate-700">{svc.service}</span>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs font-semibold ${svc.status === "operational" ? "text-emerald-600" : "text-amber-600"}`}>
                      {svc.status}
                    </span>
                    <p className="text-xs text-slate-400">{svc.latency}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick actions */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="px-5 py-4 border-b border-slate-100">
              <h2 className="font-bold text-slate-800">Quick Actions</h2>
            </div>
            <div className="p-3 space-y-1">
              {QUICK_ACTIONS.map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors group ${
                    action.danger
                      ? "hover:bg-red-50"
                      : "hover:bg-violet-50"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    action.danger ? "bg-red-100 text-red-600" : "bg-violet-100 text-violet-600"
                  }`}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={action.iconD} />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold ${action.danger ? "text-red-700" : "text-slate-800"}`}>{action.label}</p>
                    <p className="text-xs text-slate-400 truncate">{action.desc}</p>
                  </div>
                  <svg className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ${action.danger ? "text-red-400" : "text-violet-400"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
