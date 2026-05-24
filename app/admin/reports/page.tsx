"use client";

import { useState, useEffect } from "react";
import { useAdminRole, type AdminRole } from "../admin-context";

type ReportId = string;

interface CatalogItem { id: ReportId; label: string; description: string; category: string; }
interface CatalogRestricted extends CatalogItem { reason: string; }
interface ReportData { headers: string[]; rows: string[][]; }
interface RecentReport { label: string; generated_by_name: string; generated_by_role: string; display_date: string; }

const categoryColor: Record<string, string> = {
  Platform: "bg-sky-100 text-sky-700",
  Operations: "bg-amber-100 text-amber-700",
  Finance: "bg-emerald-100 text-emerald-700",
};

const accentBg: Record<AdminRole, string> = { Admin: "bg-sky-50", Moderator: "bg-amber-50", Finance: "bg-emerald-50" };
const accentBtn: Record<AdminRole, string> = { Admin: "bg-sky-600 hover:bg-sky-700", Moderator: "bg-amber-600 hover:bg-amber-700", Finance: "bg-emerald-600 hover:bg-emerald-700" };
const accentColor: Record<AdminRole, string> = { Admin: "text-sky-600", Moderator: "text-amber-600", Finance: "text-emerald-600" };

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

export default function ReportsPage() {
  const { role, can } = useAdminRole();

  const [available, setAvailable] = useState<CatalogItem[]>([]);
  const [restricted, setRestricted] = useState<CatalogRestricted[]>([]);
  const [catalogLoading, setCatalogLoading] = useState(true);

  const [activeReport, setActiveReport] = useState<ReportId | null>(null);
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [reportLabel, setReportLabel] = useState<string>("");
  const [reportCategory, setReportCategory] = useState<string>("");
  const [generating, setGenerating] = useState(false);

  const [recentReports, setRecentReports] = useState<RecentReport[]>([]);

  // Fetch catalog whenever the role changes (role-switcher in demo)
  useEffect(() => {
    setCatalogLoading(true);
    setActiveReport(null);
    setReportData(null);
    fetch(`/api/admin/reports/catalog?role=${role}`)
      .then((r) => r.json())
      .then((d) => {
        setAvailable(d.available ?? []);
        setRestricted(d.restricted ?? []);
      })
      .catch(() => {})
      .finally(() => setCatalogLoading(false));
  }, [role]);

  useEffect(() => {
    fetch("/api/admin/reports/recent")
      .then((r) => r.json())
      .then((d) => setRecentReports(d.items ?? []))
      .catch(() => {});
  }, []);

  async function generate(item: CatalogItem) {
    setGenerating(true);
    setActiveReport(item.id);
    setReportLabel(item.label);
    setReportCategory(item.category);
    setReportData(null);
    try {
      const res = await fetch("/api/admin/reports/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ report_id: item.id, role }),
      });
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

  function exportCsv() {
    if (!reportData) return;
    const rows = [reportData.headers, ...reportData.rows];
    const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeReport?.toLowerCase().replace(/\s+/g, "-")}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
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
          <h1 className="text-2xl font-extrabold text-slate-800">Reports &amp; Logs</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Generate reports within your access scope
            {!catalogLoading && ` · ${available.length} of ${available.length + restricted.length} report types available`}
          </p>
        </div>
        {activeReport && reportData && (
          <button
            onClick={exportCsv}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors shadow-sm shrink-0"
          >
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
              {!catalogLoading && <p className="text-xs text-slate-400 mt-0.5">{available.length} reports for {role} role</p>}
            </div>
            {catalogLoading ? (
              <div className="p-4 space-y-2">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-14" />)}</div>
            ) : (
              <div className="p-3 space-y-1">
                {available.map((r) => (
                  <button key={r.id} onClick={() => generate(r)} className={`w-full text-left flex items-center gap-3 px-3 py-3 rounded-xl transition-colors group ${activeReport === r.id ? `${accentBg[role]} border border-slate-200` : "hover:bg-slate-50"}`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${activeReport === r.id ? "bg-white shadow-sm" : "bg-slate-100"}`}>
                      <svg className={`w-4 h-4 ${activeReport === r.id ? accentColor[role] : "text-slate-500"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className={`text-sm font-semibold ${activeReport === r.id ? "text-slate-900" : "text-slate-700"}`}>{r.label}</p>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${categoryColor[r.category] ?? "bg-slate-100 text-slate-600"}`}>{r.category}</span>
                      </div>
                      <p className="text-xs text-slate-400 truncate mt-0.5">{r.description}</p>
                    </div>
                    <svg className={`w-4 h-4 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity ${accentColor[role]}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  </button>
                ))}
              </div>
            )}
          </div>

          {!catalogLoading && restricted.length > 0 && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100">
                <h2 className="font-bold text-slate-600">Restricted Reports</h2>
                <p className="text-xs text-slate-400 mt-0.5">Not available for {role} role</p>
              </div>
              <div className="p-3 space-y-1">
                {restricted.map((r) => (
                  <div key={r.id} className="flex items-center gap-3 px-3 py-3 rounded-xl opacity-40 cursor-not-allowed" title={r.reason}>
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-slate-400">{r.label}</p>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${categoryColor[r.category] ?? "bg-slate-100 text-slate-600"}`}>{r.category}</span>
                      </div>
                      <p className="text-xs text-slate-300 truncate">{r.reason}</p>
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
                  <h2 className="font-bold text-slate-800">{reportLabel}</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Generated {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} · {role} access scope</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${categoryColor[reportCategory] ?? "bg-slate-100 text-slate-600"}`}>{reportCategory}</span>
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

          {/* Recent reports */}
          <div className="mt-4 bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="px-5 py-4 border-b border-slate-100">
              <h2 className="font-bold text-slate-800">Recent Reports</h2>
            </div>
            <ul className="divide-y divide-slate-50">
              {recentReports.length === 0 ? (
                <li className="px-5 py-4 text-xs text-slate-400">No reports generated yet.</li>
              ) : recentReports.map((r, i) => (
                <li key={i} className="flex items-center justify-between px-5 py-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-700">{r.label}</p>
                    <p className="text-xs text-slate-400">{r.generated_by_name} · {r.generated_by_role}</p>
                  </div>
                  <span className="text-xs text-slate-400">{r.display_date}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
