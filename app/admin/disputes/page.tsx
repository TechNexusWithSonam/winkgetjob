"use client";

import { useState } from "react";
import Link from "next/link";
import { useAdminRole, type AdminRole } from "../admin-context";

type DisputeStatus = "Open" | "Under Review" | "Escalated" | "Resolved";

interface Dispute {
  id: string;
  contractId: string;
  title: string;
  employer: string;
  freelancer: string;
  amount: number;
  raised: string;
  status: DisputeStatus;
  reason: string;
  adminNotes: string[];
  escalated: boolean;
}

const DISPUTES: Dispute[] = [
  { id: "DIS-307", contractId: "EC-1042", title: "E-commerce React App", employer: "TechVision Pvt Ltd", freelancer: "Rahul Sharma", amount: 145000, raised: "5 May 2026", status: "Escalated", reason: "Deliverables not matching agreed specifications. Client claims 3 of 5 modules are incomplete.", adminNotes: ["Contacted both parties on 5 May — awaiting freelancer's response"], escalated: true },
  { id: "DIS-306", contractId: "EC-0991", title: "Backend API Development", employer: "StartupCore", freelancer: "Priya Mehta", amount: 75000, raised: "4 May 2026", status: "Under Review", reason: "Freelancer claims payment not released despite approved milestone completion.", adminNotes: [], escalated: false },
  { id: "DIS-305", contractId: "EC-1010", title: "Logo & Branding Kit", employer: "GrowEasy Ltd", freelancer: "Neha Joshi", amount: 18000, raised: "2 May 2026", status: "Open", reason: "Design submitted but employer has not responded within 5-day review window.", adminNotes: [], escalated: false },
  { id: "DIS-302", contractId: "EC-0940", title: "Data Pipeline Setup", employer: "DataNexus", freelancer: "Vikram Rao", amount: 88000, raised: "22 Apr 2026", status: "Escalated", reason: "Employer alleges IP violation. Legal review requested.", adminNotes: ["Escalated to Super Admin on 25 Apr — legal team notified"], escalated: true },
  { id: "DIS-301", contractId: "EC-0921", title: "WordPress Migration", employer: "RetailHub", freelancer: "Pooja Desai", amount: 35000, raised: "18 Apr 2026", status: "Open", reason: "Site downtime reported post-migration. Employer requesting full refund.", adminNotes: [], escalated: false },
];

const statusColor: Record<DisputeStatus, string> = {
  Open: "bg-blue-100 text-blue-700",
  "Under Review": "bg-amber-100 text-amber-700",
  Escalated: "bg-red-100 text-red-700",
  Resolved: "bg-emerald-100 text-emerald-700",
};

const accentColor: Record<AdminRole, string> = {
  Admin: "text-sky-600", Moderator: "text-amber-600", Finance: "text-emerald-600",
};
const accentBg: Record<AdminRole, string> = {
  Admin: "bg-sky-50", Moderator: "bg-amber-50", Finance: "bg-emerald-50",
};
const accentBtn: Record<AdminRole, string> = {
  Admin: "bg-sky-600 hover:bg-sky-700", Moderator: "bg-amber-600 hover:bg-amber-700", Finance: "bg-emerald-600 hover:bg-emerald-700",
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
      <p className="text-sm text-slate-400 max-w-xs">Dispute management is not available for the Finance role. Contact a Super Admin to request access.</p>
      <Link href="/admin" className="mt-6 text-sm font-semibold text-slate-500 hover:text-slate-700 transition-colors">← Back to Dashboard</Link>
    </div>
  );
}

export default function DisputesPage() {
  const { role, can } = useAdminRole();

  if (!can("disputes.view")) return <AccessDenied />;

  const canManage = can("disputes.manage");
  const canEscalate = can("disputes.escalate");

  const [disputes, setDisputes] = useState(DISPUTES);
  const [active, setActive] = useState<Dispute | null>(null);
  const [noteText, setNoteText] = useState("");
  const [filterStatus, setFilterStatus] = useState<DisputeStatus | "All">("All");

  const filtered = filterStatus === "All" ? disputes : disputes.filter((d) => d.status === filterStatus);

  function addNote(id: string) {
    if (!noteText.trim()) return;
    setDisputes((prev) => prev.map((d) =>
      d.id === id ? { ...d, adminNotes: [...d.adminNotes, `${new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })} — ${noteText.trim()}`] } : d
    ));
    setActive((prev) => prev ? { ...prev, adminNotes: [...prev.adminNotes, `Now — ${noteText.trim()}`] } : null);
    setNoteText("");
  }

  function setUnderReview(id: string) {
    setDisputes((prev) => prev.map((d) => d.id === id ? { ...d, status: "Under Review" } : d));
    setActive((prev) => prev ? { ...prev, status: "Under Review" } : null);
  }

  function escalateToSuperAdmin(id: string) {
    setDisputes((prev) => prev.map((d) => d.id === id ? { ...d, status: "Escalated", escalated: true } : d));
    setActive((prev) => prev ? { ...prev, status: "Escalated", escalated: true } : null);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">Dispute Management</h1>
        <p className="text-sm text-slate-400 mt-0.5">Review and manage disputes — escalate to Super Admin for final resolution</p>
      </div>

      {/* Scope notice */}
      <div className={`flex items-start gap-3 px-4 py-3 rounded-xl ${accentBg[role]} border border-slate-200`}>
        <svg className={`w-4 h-4 shrink-0 mt-0.5 ${accentColor[role]}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        <p className={`text-xs font-semibold ${accentColor[role]}`}>
          {role} scope: You can add notes, mark disputes under review, and escalate to Super Admin.
          Final payment resolution (release/refund/split) is restricted to Super Admin.
        </p>
      </div>

      {/* Counts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Open", count: disputes.filter(d => d.status === "Open").length, color: "blue" },
          { label: "Under Review", count: disputes.filter(d => d.status === "Under Review").length, color: "amber" },
          { label: "Escalated", count: disputes.filter(d => d.status === "Escalated").length, color: "red" },
          { label: "Resolved", count: disputes.filter(d => d.status === "Resolved").length, color: "emerald" },
        ].map(({ label, count, color }) => (
          <div key={label} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 text-center">
            <p className={`text-2xl font-extrabold text-${color}-600`}>{count}</p>
            <p className="text-xs font-semibold text-slate-400 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2">
        {(["All", "Open", "Under Review", "Escalated", "Resolved"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-colors ${
              filterStatus === s
                ? `${accentBtn[role]} text-white`
                : "bg-white text-slate-500 border border-slate-200 hover:border-slate-300"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <th className="text-left px-6 py-3">Dispute</th>
                <th className="text-left px-6 py-3">Contract</th>
                <th className="text-left px-6 py-3">Parties</th>
                <th className="text-left px-6 py-3">Amount</th>
                <th className="text-left px-6 py-3">Raised</th>
                <th className="text-left px-6 py-3">Status</th>
                <th className="text-left px-6 py-3">Notes</th>
                <th className="text-left px-6 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((d) => (
                <tr key={d.id} className={`hover:bg-slate-50/60 transition-colors ${d.escalated ? "bg-red-50/20" : ""}`}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {d.escalated && <span className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0" />}
                      <span className="font-bold text-slate-800">{d.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-slate-800 max-w-[140px] truncate">{d.title}</p>
                    <p className="text-xs text-slate-400">{d.contractId}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs text-slate-600">{d.employer}</p>
                    <p className="text-xs text-slate-400">{d.freelancer}</p>
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-800">₹{d.amount.toLocaleString("en-IN")}</td>
                  <td className="px-6 py-4 text-slate-400">{d.raised}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusColor[d.status]}`}>{d.status}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${d.adminNotes.length ? "bg-slate-100 text-slate-600" : "text-slate-300"}`}>
                      {d.adminNotes.length} note{d.adminNotes.length !== 1 ? "s" : ""}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => { setActive(d); setNoteText(""); }}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${accentColor[role]} hover:${accentBg[role]}`}
                    >
                      {canManage ? "Manage" : "View"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail drawer */}
      {active && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-end" onClick={() => setActive(null)}>
          <div className="h-full w-full max-w-lg bg-white shadow-2xl flex flex-col overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className={`px-6 py-5 border-b border-slate-100 ${active.escalated ? "bg-red-50" : "bg-white"}`}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg font-extrabold text-slate-800">{active.id}</span>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusColor[active.status]}`}>{active.status}</span>
                  </div>
                  <p className="text-sm text-slate-500">{active.title} ({active.contractId})</p>
                </div>
                <button onClick={() => setActive(null)} className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            </div>

            <div className="flex-1 p-6 space-y-5 overflow-y-auto">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-blue-50 rounded-xl">
                  <p className="text-xs font-bold text-blue-600 mb-1">Employer</p>
                  <p className="text-sm font-semibold text-slate-800">{active.employer}</p>
                </div>
                <div className="p-3 bg-emerald-50 rounded-xl">
                  <p className="text-xs font-bold text-emerald-600 mb-1">Freelancer</p>
                  <p className="text-sm font-semibold text-slate-800">{active.freelancer}</p>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Contract Value</p>
                <p className="text-2xl font-extrabold text-slate-800">₹{active.amount.toLocaleString("en-IN")}</p>
                <p className="text-xs text-slate-400 mt-0.5">Currently held in escrow</p>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Dispute Reason</p>
                <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-xl leading-relaxed">{active.reason}</p>
              </div>

              {/* Admin notes */}
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Admin Notes ({active.adminNotes.length})</p>
                {active.adminNotes.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">No notes yet</p>
                ) : (
                  <ul className="space-y-2">
                    {active.adminNotes.map((note, i) => (
                      <li key={i} className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl">{note}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Restricted resolution notice */}
              <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-100 rounded-xl">
                <svg className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                <p className="text-xs font-medium text-amber-700">
                  Final resolution (release / refund / split) is restricted to Super Admin. Use Escalate to forward for final action.
                </p>
              </div>

              {/* Actions */}
              {canManage && (
                <div className="space-y-3 pt-1">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Add Admin Note</label>
                    <textarea
                      rows={3}
                      className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none"
                      placeholder="Document your action or observation..."
                      value={noteText}
                      onChange={(e) => setNoteText(e.target.value)}
                    />
                    <button
                      disabled={!noteText.trim()}
                      onClick={() => addNote(active.id)}
                      className={`w-full mt-2 py-2 rounded-xl text-sm font-semibold text-white transition-colors disabled:opacity-50 ${accentBtn[role]}`}
                    >
                      Save Note
                    </button>
                  </div>

                  <div className="flex gap-2">
                    {active.status === "Open" && (
                      <button
                        onClick={() => setUnderReview(active.id)}
                        className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl text-sm font-semibold transition-colors"
                      >
                        Mark Under Review
                      </button>
                    )}
                    {canEscalate && !active.escalated && (
                      <button
                        onClick={() => escalateToSuperAdmin(active.id)}
                        className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-semibold transition-colors"
                      >
                        Escalate to Super Admin
                      </button>
                    )}
                    {active.escalated && (
                      <div className="flex-1 px-4 py-2.5 bg-red-50 border border-red-100 rounded-xl text-center">
                        <p className="text-xs font-bold text-red-600">Escalated — awaiting Super Admin</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
