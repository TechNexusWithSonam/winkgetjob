"use client";

import { useEffect, useState, useCallback } from "react";

type AuditCategory = "Admin" | "Payment" | "Dispute" | "Settings" | "User" | "System";
type AuditSeverity = "Info" | "Warning" | "Critical";

interface AuditEntry {
  id: string;
  timestamp: string;
  actor_name: string;
  actor_role: string;
  actor_id: string;
  action: string;
  target: string;
  category: AuditCategory;
  severity: AuditSeverity;
  ip_address: string;
  detail: string | null;
}

interface Counts { critical: number; warning: number; info: number }

const categoryColor: Record<AuditCategory, string> = {
  Admin: "bg-violet-100 text-violet-700",
  Payment: "bg-emerald-100 text-emerald-700",
  Dispute: "bg-red-100 text-red-700",
  Settings: "bg-amber-100 text-amber-700",
  User: "bg-blue-100 text-blue-700",
  System: "bg-slate-100 text-slate-600",
};

const severityStyle: Record<AuditSeverity, string> = {
  Info: "text-slate-400",
  Warning: "text-amber-500",
  Critical: "text-red-500",
};

const severityDot: Record<AuditSeverity, string> = {
  Info: "bg-slate-300",
  Warning: "bg-amber-400",
  Critical: "bg-red-500",
};

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

export default function AuditLogsPage() {
  const [logs, setLogs] = useState<AuditEntry[]>([]);
  const [counts, setCounts] = useState<Counts>({ critical: 0, warning: 0, info: 0 });
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<AuditCategory | "All">("All");
  const [severityFilter, setSeverityFilter] = useState<AuditSeverity | "All">("All");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);

  const loadLogs = useCallback(() => {
    setLoading(true);
    const params = new URLSearchParams({ limit: "50" });
    if (categoryFilter !== "All") params.set("category", categoryFilter);
    if (severityFilter !== "All") params.set("severity", severityFilter);
    if (search) params.set("search", search);
    fetch(`/api/super-admin/audit-logs?${params}`)
      .then((r) => r.json())
      .then((res) => {
        setLogs(res.data ?? []);
        if (res.counts) setCounts(res.counts);
        setTotal(res.total ?? 0);
        setLoading(false);
      });
  }, [categoryFilter, severityFilter, search]);

  useEffect(() => { loadLogs(); }, [loadLogs]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">Audit Logs</h1>
          <p className="text-sm text-slate-400 mt-0.5">Immutable record of all admin actions — retained for 365 days</p>
        </div>
        <a
          href="/api/super-admin/audit-logs/export"
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors shadow-sm shrink-0"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
          Export CSV
        </a>
      </div>

      {/* Severity summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {([
          { label: "Critical", key: "critical" as const, color: "red" },
          { label: "Warning", key: "warning" as const, color: "amber" },
          { label: "Info", key: "info" as const, color: "slate" },
        ]).map(({ label, key, color }) => (
          <div key={label} className="bg-white rounded-2xl p-3 sm:p-4 shadow-sm border border-slate-100">
            <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-${color}-100 flex items-center justify-center mb-2`}>
              {loading ? <Skeleton className="w-5 h-5" /> : <span className={`text-base sm:text-lg font-extrabold text-${color}-600`}>{counts[key]}</span>}
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-700 leading-tight">{label}</p>
            <p className="text-xs text-slate-400 hidden sm:block">actions logged</p>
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
          onChange={(e) => setCategoryFilter(e.target.value as AuditCategory | "All")}
          className="border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 bg-white"
        >
          <option value="All">All Categories</option>
          {(["Admin", "Payment", "Dispute", "Settings", "User", "System"] as AuditCategory[]).map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value as AuditSeverity | "All")}
          className="border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 bg-white"
        >
          <option value="All">All Severities</option>
          {(["Critical", "Warning", "Info"] as AuditSeverity[]).map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Log list */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-3 border-b border-slate-100 flex items-center justify-between">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            {loading ? "Loading…" : `${total} ${total === 1 ? "entry" : "entries"} found`}
          </p>
          <p className="text-xs text-slate-300">Sorted by most recent</p>
        </div>

        {loading ? (
          <div className="p-6 space-y-3">{[...Array(8)].map((_, i) => <Skeleton key={i} className="h-14" />)}</div>
        ) : logs.length === 0 ? (
          <div className="py-16 text-center text-slate-400">
            <svg className="w-10 h-10 mx-auto mb-3 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
            No matching audit entries
          </div>
        ) : (
          <ul className="divide-y divide-slate-50">
            {logs.map((log) => (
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
                        <span className="font-semibold text-slate-900">{log.actor_name}</span>
                        {" "}
                        <span className="text-xs text-slate-400 font-normal">({log.actor_role})</span>
                        {" — "}
                        {log.action}
                        {": "}
                        <span className="font-medium text-slate-600">{log.target}</span>
                      </p>
                      <div className="flex flex-wrap items-center gap-3 mt-1">
                        <span className="text-xs text-slate-400">{new Date(log.timestamp).toLocaleString("en-IN")}</span>
                        <span className="text-xs text-slate-300">·</span>
                        <span className="text-xs font-mono text-slate-300">{log.ip_address}</span>
                        {log.detail && (
                          <span className="text-xs text-violet-500">{expanded === log.id ? "▲ Hide details" : "▼ View details"}</span>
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
