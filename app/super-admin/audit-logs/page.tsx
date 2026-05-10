"use client";

import { useState } from "react";

type ActionCategory = "Admin" | "Payment" | "Dispute" | "Settings" | "User" | "System";
type Severity = "Info" | "Warning" | "Critical";

interface AuditEntry {
  id: string;
  timestamp: string;
  actor: string;
  actorRole: string;
  action: string;
  target: string;
  category: ActionCategory;
  severity: Severity;
  ip: string;
  detail?: string;
}

const AUDIT_LOGS: AuditEntry[] = [
  { id: "AUD-2001", timestamp: "2026-05-07 11:42:18", actor: "Super Admin", actorRole: "Super Admin", action: "Viewed audit logs", target: "Audit Logs Module", category: "Admin", severity: "Info", ip: "192.168.1.1" },
  { id: "AUD-2000", timestamp: "2026-05-07 11:30:05", actor: "Admin Priya", actorRole: "Admin", action: "Released escrow payment", target: "Contract EC-1038 (₹25,000)", category: "Payment", severity: "Warning", ip: "10.0.0.42", detail: "Manual release approved by admin following milestone completion. Freelancer: Sanjay Kapoor." },
  { id: "AUD-1999", timestamp: "2026-05-07 10:55:00", actor: "Super Admin", actorRole: "Super Admin", action: "Deactivated admin account", target: "anu@oldteam.com (Admin ADM-005)", category: "Admin", severity: "Critical", ip: "192.168.1.1", detail: "Account suspended due to policy violation. Access revoked immediately." },
  { id: "AUD-1998", timestamp: "2026-05-07 10:12:33", actor: "Admin Karan", actorRole: "Moderator", action: "Resolved dispute", target: "DIS-304 — Mobile App MVP", category: "Dispute", severity: "Warning", ip: "172.16.0.5", detail: "Resolution: Split Payment. Both parties accepted." },
  { id: "AUD-1997", timestamp: "2026-05-07 09:00:01", actor: "System", actorRole: "System", action: "Maintenance mode check", target: "Platform Config", category: "System", severity: "Info", ip: "127.0.0.1" },
  { id: "AUD-1996", timestamp: "2026-05-06 17:44:22", actor: "Super Admin", actorRole: "Super Admin", action: "Disabled feature toggle", target: "Crypto Payments", category: "Settings", severity: "Critical", ip: "192.168.1.1", detail: "Feature disabled pending regulatory approval from RBI." },
  { id: "AUD-1995", timestamp: "2026-05-06 16:10:00", actor: "Admin Priya", actorRole: "Admin", action: "Created admin account", target: "moderator@winkgetjob.com (Moderator)", category: "Admin", severity: "Warning", ip: "10.0.0.42" },
  { id: "AUD-1994", timestamp: "2026-05-06 14:30:00", actor: "Super Admin", actorRole: "Super Admin", action: "Updated security policy", target: "2FA Enforcement — Enabled", category: "Settings", severity: "Critical", ip: "192.168.1.1" },
  { id: "AUD-1993", timestamp: "2026-05-06 11:20:05", actor: "Admin Rohan", actorRole: "Finance", action: "Put payment on hold", target: "Contract EC-0991 (₹75,000)", category: "Payment", severity: "Critical", ip: "10.0.1.12", detail: "Hold placed pending dispute investigation DIS-306." },
  { id: "AUD-1992", timestamp: "2026-05-06 09:05:00", actor: "System", actorRole: "System", action: "Auto-released escrow", target: "Contract EC-0956 (₹22,000)", category: "Payment", severity: "Info", ip: "127.0.0.1", detail: "5-day review window expired with no employer action. Auto-release triggered." },
  { id: "AUD-1991", timestamp: "2026-05-05 20:00:00", actor: "System", actorRole: "System", action: "Fraud detection alert", target: "User account #USR-9021", category: "User", severity: "Critical", ip: "127.0.0.1", detail: "Multiple failed login attempts from unusual IP range. Account temporarily locked." },
  { id: "AUD-1990", timestamp: "2026-05-05 15:15:33", actor: "Admin Priya", actorRole: "Admin", action: "Escalated dispute", target: "DIS-302 — Data Pipeline Setup", category: "Dispute", severity: "Critical", ip: "10.0.0.42", detail: "Escalated to legal review due to alleged IP violation claim." },
];

const categoryColor: Record<ActionCategory, string> = {
  Admin: "bg-violet-100 text-violet-700",
  Payment: "bg-emerald-100 text-emerald-700",
  Dispute: "bg-red-100 text-red-700",
  Settings: "bg-amber-100 text-amber-700",
  User: "bg-blue-100 text-blue-700",
  System: "bg-slate-100 text-slate-600",
};

const severityStyle: Record<Severity, string> = {
  Info: "text-slate-400",
  Warning: "text-amber-500",
  Critical: "text-red-500",
};

const severityDot: Record<Severity, string> = {
  Info: "bg-slate-300",
  Warning: "bg-amber-400",
  Critical: "bg-red-500",
};

export default function AuditLogsPage() {
  const [categoryFilter, setCategoryFilter] = useState<ActionCategory | "All">("All");
  const [severityFilter, setSeverityFilter] = useState<Severity | "All">("All");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = AUDIT_LOGS.filter((log) => {
    const matchCat = categoryFilter === "All" || log.category === categoryFilter;
    const matchSev = severityFilter === "All" || log.severity === severityFilter;
    const matchSearch = !search || [log.actor, log.action, log.target, log.id].some((v) =>
      v.toLowerCase().includes(search.toLowerCase())
    );
    return matchCat && matchSev && matchSearch;
  });

  const counts = {
    critical: AUDIT_LOGS.filter((l) => l.severity === "Critical").length,
    warning: AUDIT_LOGS.filter((l) => l.severity === "Warning").length,
    info: AUDIT_LOGS.filter((l) => l.severity === "Info").length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">Audit Logs</h1>
          <p className="text-sm text-slate-400 mt-0.5">Immutable record of all admin actions — retained for 365 days</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors shadow-sm shrink-0">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
          Export CSV
        </button>
      </div>

      {/* Severity summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Critical", count: counts.critical, color: "red" },
          { label: "Warning", count: counts.warning, color: "amber" },
          { label: "Info", count: counts.info, color: "slate" },
        ].map(({ label, count, color }) => (
          <div key={label} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-${color}-100 flex items-center justify-center shrink-0`}>
              <span className={`text-lg font-extrabold text-${color}-600`}>{count}</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">{label}</p>
              <p className="text-xs text-slate-400">actions logged</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Search by actor, action, or target..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as ActionCategory | "All")}
          className="border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 bg-white"
        >
          <option value="All">All Categories</option>
          {(["Admin", "Payment", "Dispute", "Settings", "User", "System"] as ActionCategory[]).map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value as Severity | "All")}
          className="border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 bg-white"
        >
          <option value="All">All Severities</option>
          {(["Critical", "Warning", "Info"] as Severity[]).map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Log list */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-3 border-b border-slate-100 flex items-center justify-between">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            {filtered.length} {filtered.length === 1 ? "entry" : "entries"} found
          </p>
          <p className="text-xs text-slate-300">Sorted by most recent</p>
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 text-center text-slate-400">
            <svg className="w-10 h-10 mx-auto mb-3 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
            No matching audit entries
          </div>
        ) : (
          <ul className="divide-y divide-slate-50">
            {filtered.map((log) => (
              <li key={log.id}>
                <button
                  className="w-full text-left px-6 py-4 hover:bg-slate-50/60 transition-colors"
                  onClick={() => setExpanded(expanded === log.id ? null : log.id)}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-1.5 shrink-0">
                      <span className={`w-2 h-2 rounded-full block ${severityDot[log.severity]}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-xs font-mono text-slate-400">{log.id}</span>
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${categoryColor[log.category]}`}>{log.category}</span>
                        <span className={`text-xs font-semibold ${severityStyle[log.severity]}`}>{log.severity}</span>
                      </div>
                      <p className="text-sm text-slate-700">
                        <span className="font-semibold text-slate-900">{log.actor}</span>
                        {" "}
                        <span className="text-xs text-slate-400 font-normal">({log.actorRole})</span>
                        {" — "}
                        {log.action}
                        {": "}
                        <span className="font-medium text-slate-600">{log.target}</span>
                      </p>
                      <div className="flex flex-wrap items-center gap-3 mt-1">
                        <span className="text-xs text-slate-400">{log.timestamp}</span>
                        <span className="text-xs text-slate-300">·</span>
                        <span className="text-xs font-mono text-slate-300">{log.ip}</span>
                        {log.detail && (
                          <span className="text-xs text-violet-500">
                            {expanded === log.id ? "▲ Hide details" : "▼ View details"}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {expanded === log.id && log.detail && (
                    <div className="mt-3 ml-5 p-3 bg-slate-50 rounded-xl text-xs text-slate-600 leading-relaxed text-left">
                      {log.detail}
                    </div>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Retention notice */}
      <div className="flex items-center gap-2 px-4 py-3 bg-violet-50 border border-violet-100 rounded-xl">
        <svg className="w-4 h-4 text-violet-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        <p className="text-xs font-medium text-violet-700">
          Audit logs are immutable and retained for 365 days per the security policy. Exports are encrypted at rest.
        </p>
      </div>
    </div>
  );
}
