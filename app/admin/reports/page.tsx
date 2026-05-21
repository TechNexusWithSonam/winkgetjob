"use client";

import { useState } from "react";
import { useAdminRole, type AdminRole } from "../admin-context";

type ReportType = "User Growth" | "Job Activity" | "Dispute Summary" | "Transaction Overview" | "Financial Revenue" | "Moderation Activity" | "Content Flags" | "Escrow Status";

interface ReportDef { id: ReportType; desc: string; roles: AdminRole[]; category: string; }
interface ReportData { headers: string[]; rows: string[][]; }

const REPORT_CATALOG: ReportDef[] = [
  { id: "User Growth", desc: "New registrations, role distribution, and churn over time", roles: ["Admin", "Moderator"], category: "Platform" },
  { id: "Job Activity", desc: "Job postings, applications, fill rate, and category breakdown", roles: ["Admin", "Moderator"], category: "Platform" },
  { id: "Dispute Summary", desc: "Dispute trends, resolution times, escalation rates by category", roles: ["Admin", "Moderator"], category: "Operations" },
  { id: "Transaction Overview", desc: "Escrow funded, released, and refunded volumes by period", roles: ["Admin", "Finance"], category: "Finance" },
  { id: "Financial Revenue", desc: "Platform fee revenue, breakdowns by tier, and projections", roles: ["Finance"], category: "Finance" },
  { id: "Escrow Status", desc: "Active contracts, held amounts, aging analysis", roles: ["Admin", "Finance"], category: "Finance" },
  { id: "Moderation Activity", desc: "Flags raised, disputes managed, actions taken by admins", roles: ["Admin", "Moderator"], category: "Operations" },
  { id: "Content Flags", desc: "Flagged users, flagged listings, and moderator actions", roles: ["Moderator"], category: "Operations" },
];

const categoryColor: Record<string, string> = {
  Platform: "bg-sky-100 text-sky-700",
  Operations: "bg-amber-100 text-amber-700",
  Finance: "bg-emerald-100 text-emerald-700",
};

const accentBg: Record<AdminRole, string> = { Admin: "bg-sky-50", Moderator: "bg-amber-50", Finance: "bg-emerald-50" };
const accentBtn: Record<AdminRole, string> = { Admin: "bg-sky-600 hover:bg-sky-700", Moderator: "bg-amber-600 hover:bg-amber-700", Finance: "bg-emerald-600 hover:bg-emerald-700" };
const accentColor: Record<AdminRole, string> = { Admin: "text-sky-600", Moderator: "text-amber-600", Finance: "text-emerald-600" };

export default function ReportsPage() {
  const { role, can } = useAdminRole();
  const [activeReport, setActiveReport] = useState<ReportType | null>(null);
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [generating, setGenerating] = useState(false);

  const permitted = REPORT_CATALOG.filter((r) => r.roles.includes(role));
  const restricted = REPORT_CATALOG.filter((r) => !r.roles.includes(role));

  async function generate(reportId: ReportType) {
    setGenerating(true);
    setActiveReport(reportId);
    setReportData(null);
    try {
      const res = await fetch(`/api/admin/reports/${encodeURIComponent(reportId)}`);
      if (res.ok) {
        const json = await res.json();
        setReportData(json.data ?? null);
      }
    } catch {
      // leave reportData null — show empty state
    } finally {
      setGenerating(false);
    }
  }

  if (!can("reports.view")) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center mb-5">
          <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>
        </div>
        <h2 className="text-lg font-extrabold text-slate-700 mb-1">Access Restricted</h2>
        <p className="text-sm text-slate-400 max-w-xs">Reports are not available for your role.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">Reports & Logs</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Generate reports within your access scope · {permitted.length} of {REPORT_CATALOG.length} report types available
          </p>
        </div>
        {activeReport && reportData && (
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors shadow-sm shrink-0">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            Export CSV
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Catalog */}
        <div className="xl:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100">
              <h2 className="font-bold text-slate-800">Available Reports</h2>
              <p className="text-xs text-slate-400 mt-0.5">{permitted.length} reports for {role} role</p>
            </div>
            <div className="p-3 space-y-1">
              {permitted.map((r) => (
                <button key={r.id} onClick={() => generate(r.id)} className={`w-full text-left flex items-center gap-3 px-3 py-3 rounded-xl transition-colors group ${activeReport === r.id ? `${accentBg[role]} border border-slate-200` : "hover:bg-slate-50"}`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${activeReport === r.id ? "bg-white shadow-sm" : "bg-slate-100"}`}>
                    <svg className={`w-4 h-4 ${activeReport === r.id ? accentColor[role] : "text-slate-500"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className={`text-sm font-semibold ${activeReport === r.id ? "text-slate-900" : "text-slate-700"}`}>{r.id}</p>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${categoryColor[r.category]}`}>{r.category}</span>
                    </div>
                    <p className="text-xs text-slate-400 truncate mt-0.5">{r.desc}</p>
                  </div>
                  <svg className={`w-4 h-4 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity ${accentColor[role]}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>
              ))}
            </div>
          </div>

          {restricted.length > 0 && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100">
                <h2 className="font-bold text-slate-600">Restricted Reports</h2>
                <p className="text-xs text-slate-400 mt-0.5">Not available for {role} role</p>
              </div>
              <div className="p-3 space-y-1">
                {restricted.map((r) => (
                  <div key={r.id} className="flex items-center gap-3 px-3 py-3 rounded-xl opacity-40 cursor-not-allowed">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-slate-400">{r.id}</p>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${categoryColor[r.category]}`}>{r.category}</span>
                      </div>
                      <p className="text-xs text-slate-300 truncate">{r.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Output */}
        <div className="xl:col-span-3">
          {generating ? (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center py-24">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-4 h-4 rounded-full ${accentBtn[role].split(" ")[0]} animate-ping opacity-75`} />
                <p className="font-semibold text-slate-700">Generating report...</p>
              </div>
              <p className="text-xs text-slate-400">Fetching data within your access scope</p>
            </div>
          ) : activeReport && reportData ? (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="font-bold text-slate-800">{activeReport}</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Generated 20 May 2026 · {role} access scope</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${categoryColor[REPORT_CATALOG.find(r => r.id === activeReport)!.category]}`}>
                    {REPORT_CATALOG.find(r => r.id === activeReport)!.category}
                  </span>
                  <span className="text-xs font-semibold bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full">Live data</span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50">
                      {reportData.headers.map((h) => (
                        <th key={h} className="text-left px-5 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {reportData.rows.map((row, i) => (
                      <tr key={i} className="hover:bg-slate-50/60 transition-colors">
                        {row.map((cell, j) => (
                          <td key={j} className={`px-5 py-3 ${j === 0 ? "font-semibold text-slate-800" : "text-slate-600"}`}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="px-5 py-3 border-t border-slate-50 flex items-center justify-between">
                <p className="text-xs text-slate-400">{reportData.rows.length} rows · Filtered to {role} access scope</p>
                <p className="text-xs text-slate-300">Data reflects approved access permissions only</p>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center py-24 text-center">
              <div className={`w-14 h-14 rounded-2xl ${accentBg[role]} flex items-center justify-center mb-4`}>
                <svg className={`w-7 h-7 ${accentColor[role]}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="font-semibold text-slate-600 mb-1">Select a report to generate</p>
              <p className="text-xs text-slate-400 max-w-xs">Choose a report from the list on the left. Results will be scoped to your {role} access level.</p>
            </div>
          )}

          {/* Recent generated */}
          <div className="mt-4 bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="px-5 py-4 border-b border-slate-100">
              <h2 className="font-bold text-slate-800">Recent Reports</h2>
            </div>
            <ul className="divide-y divide-slate-50">
              {[
                { name: "Dispute Summary", by: "Karan Kapoor", date: "19 May 2026", role: "Moderator" },
                { name: "Transaction Overview", by: "Rohan Verma", date: "18 May 2026", role: "Finance" },
                { name: "User Growth", by: "Priya Mehta", date: "17 May 2026", role: "Admin" },
              ].map((r, i) => (
                <li key={i} className="flex items-center justify-between px-5 py-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-700">{r.name}</p>
                    <p className="text-xs text-slate-400">{r.by} · {r.role}</p>
                  </div>
                  <span className="text-xs text-slate-400">{r.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
