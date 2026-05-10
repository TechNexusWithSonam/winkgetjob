"use client";

import { useState } from "react";

type DisputeStatus = "Open" | "Under Review" | "Resolved" | "Escalated";
type Resolution = "Release to Freelancer" | "Refund to Employer" | "Split Payment";

interface Dispute {
  id: string;
  contract: string;
  contractId: string;
  employer: string;
  freelancer: string;
  amount: number;
  raised: string;
  status: DisputeStatus;
  reason: string;
  escalated: boolean;
  resolution?: Resolution;
  resolvedBy?: string;
  resolvedAt?: string;
}

const DISPUTES: Dispute[] = [
  { id: "DIS-307", contract: "E-commerce React App", contractId: "EC-1042", employer: "TechVision Pvt Ltd", freelancer: "Rahul Sharma", amount: 145000, raised: "5 May 2026", status: "Escalated", reason: "Deliverables not matching agreed specifications. Client claims 3 of 5 modules are incomplete.", escalated: true },
  { id: "DIS-306", contract: "Backend API Development", contractId: "EC-0991", employer: "StartupCore", freelancer: "Priya Mehta", amount: 75000, raised: "4 May 2026", status: "Under Review", reason: "Freelancer claims payment not released despite approved milestone completion.", escalated: false },
  { id: "DIS-305", contract: "Logo & Branding Kit", contractId: "EC-1010", employer: "GrowEasy Ltd", freelancer: "Neha Joshi", amount: 18000, raised: "2 May 2026", status: "Open", reason: "Design submitted but employer has not responded within 5-day review window.", escalated: false },
  { id: "DIS-304", contract: "Mobile App MVP", contractId: "EC-0978", employer: "QuickLaunch", freelancer: "Sanjay Kapoor", amount: 120000, raised: "28 Apr 2026", status: "Resolved", reason: "Both parties agreed to partial release after milestone review.", escalated: false, resolution: "Split Payment", resolvedBy: "Admin Karan", resolvedAt: "1 May 2026" },
  { id: "DIS-303", contract: "SEO Audit & Strategy", contractId: "EC-0956", employer: "MediaPro", freelancer: "Ananya Singh", amount: 22000, raised: "25 Apr 2026", status: "Resolved", reason: "Freelancer completed scope, employer was unresponsive. Auto-release triggered.", escalated: false, resolution: "Release to Freelancer", resolvedBy: "System", resolvedAt: "29 Apr 2026" },
  { id: "DIS-302", contract: "Data Pipeline Setup", contractId: "EC-0940", employer: "DataNexus", freelancer: "Vikram Rao", amount: 88000, raised: "22 Apr 2026", status: "Escalated", reason: "Employer alleges IP violation. Legal review requested.", escalated: true },
  { id: "DIS-301", contract: "WordPress Migration", contractId: "EC-0921", employer: "RetailHub", freelancer: "Pooja Desai", amount: 35000, raised: "18 Apr 2026", status: "Open", reason: "Site downtime reported post-migration. Employer requesting full refund.", escalated: false },
];

const statusColor: Record<DisputeStatus, string> = {
  "Open": "bg-blue-100 text-blue-700",
  "Under Review": "bg-amber-100 text-amber-700",
  "Resolved": "bg-emerald-100 text-emerald-700",
  "Escalated": "bg-red-100 text-red-700",
};

export default function DisputesPage() {
  const [disputes, setDisputes] = useState(DISPUTES);
  const [active, setActive] = useState<Dispute | null>(null);
  const [filterStatus, setFilterStatus] = useState<DisputeStatus | "All">("All");
  const [selectedResolution, setSelectedResolution] = useState<Resolution>("Release to Freelancer");
  const [note, setNote] = useState("");

  const filtered = filterStatus === "All" ? disputes : disputes.filter((d) => d.status === filterStatus);

  function resolveDispute(id: string) {
    setDisputes((prev) =>
      prev.map((d) =>
        d.id === id
          ? { ...d, status: "Resolved", resolution: selectedResolution, resolvedBy: "Super Admin", resolvedAt: "7 May 2026" }
          : d
      )
    );
    setActive(null);
    setNote("");
  }

  function escalateDispute(id: string) {
    setDisputes((prev) => prev.map((d) => d.id === id ? { ...d, status: "Escalated", escalated: true } : d));
    setActive((prev) => prev ? { ...prev, status: "Escalated", escalated: true } : null);
  }

  const counts = {
    all: disputes.length,
    open: disputes.filter((d) => d.status === "Open").length,
    review: disputes.filter((d) => d.status === "Under Review").length,
    escalated: disputes.filter((d) => d.status === "Escalated").length,
    resolved: disputes.filter((d) => d.status === "Resolved").length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">Dispute Management</h1>
        <p className="text-sm text-slate-400 mt-0.5">Review, mediate, and resolve contract disputes between employers and freelancers</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Open", count: counts.open, color: "blue" },
          { label: "Under Review", count: counts.review, color: "amber" },
          { label: "Escalated", count: counts.escalated, color: "red" },
          { label: "Resolved", count: counts.resolved, color: "emerald" },
        ].map(({ label, count, color }) => (
          <div key={label} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 text-center">
            <p className={`text-2xl font-extrabold text-${color}-600`}>{count}</p>
            <p className="text-xs font-semibold text-slate-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2">
        {(["All", "Open", "Under Review", "Escalated", "Resolved"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-colors ${
              filterStatus === s
                ? "bg-violet-600 text-white"
                : "bg-white text-slate-500 border border-slate-200 hover:border-violet-300 hover:text-violet-600"
            }`}
          >
            {s} {s === "All" ? `(${counts.all})` : ""}
          </button>
        ))}
      </div>

      {/* Disputes table */}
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
                <th className="text-left px-6 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((d) => (
                <tr key={d.id} className={`hover:bg-slate-50/60 transition-colors ${d.escalated ? "bg-red-50/30" : ""}`}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {d.escalated && (
                        <svg className="w-4 h-4 text-red-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /></svg>
                      )}
                      <span className="font-bold text-slate-800">{d.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-slate-800 max-w-[140px] truncate">{d.contract}</p>
                    <p className="text-xs text-slate-400">{d.contractId}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-slate-700"><span className="font-medium">E:</span> {d.employer}</p>
                    <p className="text-slate-500 text-xs"><span className="font-medium">F:</span> {d.freelancer}</p>
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-800">₹{d.amount.toLocaleString("en-IN")}</td>
                  <td className="px-6 py-4 text-slate-400">{d.raised}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusColor[d.status]}`}>{d.status}</span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => setActive(d)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                        d.status === "Resolved"
                          ? "text-slate-500 hover:bg-slate-100"
                          : "text-violet-600 hover:bg-violet-50 hover:text-violet-800"
                      }`}
                    >
                      {d.status === "Resolved" ? "View" : "Review"}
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
          <div
            className="h-full w-full max-w-lg bg-white shadow-2xl flex flex-col overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className={`px-6 py-5 border-b border-slate-100 ${active.escalated ? "bg-red-50" : "bg-white"}`}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg font-extrabold text-slate-800">{active.id}</span>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusColor[active.status]}`}>{active.status}</span>
                  </div>
                  <p className="text-sm text-slate-500">{active.contract} ({active.contractId})</p>
                </div>
                <button onClick={() => setActive(null)} className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            </div>

            <div className="flex-1 p-6 space-y-5">
              {/* Parties */}
              <div className="grid grid-cols-2 gap-3">
                {[{ role: "Employer", name: active.employer, color: "blue" }, { role: "Freelancer", name: active.freelancer, color: "emerald" }].map(({ role, name, color }) => (
                  <div key={role} className={`p-3 bg-${color}-50 rounded-xl`}>
                    <p className={`text-xs font-bold text-${color}-600 uppercase mb-1`}>{role}</p>
                    <p className="text-sm font-semibold text-slate-800">{name}</p>
                  </div>
                ))}
              </div>

              {/* Financials */}
              <div className="p-4 bg-slate-50 rounded-xl">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">Contract Value</p>
                <p className="text-2xl font-extrabold text-slate-800">₹{active.amount.toLocaleString("en-IN")}</p>
                <p className="text-xs text-slate-400 mt-0.5">Currently held in escrow</p>
              </div>

              {/* Reason */}
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Dispute Reason</p>
                <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-xl leading-relaxed">{active.reason}</p>
              </div>

              {/* Timeline */}
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Timeline</p>
                <div className="space-y-2">
                  {[
                    { label: "Dispute raised", date: active.raised, done: true },
                    { label: "Mediation initiated (24hr window)", date: active.status !== "Open" ? "Within 24h" : "Pending", done: active.status !== "Open" },
                    { label: "Resolution proposed", date: active.resolution ? "Proposed" : "Pending", done: !!active.resolution },
                    { label: "Funds disbursed", date: active.resolvedAt ?? "Pending", done: active.status === "Resolved" },
                  ].map((step, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${step.done ? "bg-emerald-500" : "bg-slate-200"}`}>
                        {step.done && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                      </div>
                      <div className="flex-1 flex justify-between">
                        <span className={`text-xs ${step.done ? "text-slate-700 font-medium" : "text-slate-400"}`}>{step.label}</span>
                        <span className="text-xs text-slate-400">{step.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Resolution info for resolved */}
              {active.status === "Resolved" && (
                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
                  <p className="text-xs font-bold text-emerald-700 uppercase mb-2">Resolution</p>
                  <p className="text-sm font-semibold text-emerald-800">{active.resolution}</p>
                  <p className="text-xs text-emerald-600 mt-1">Resolved by {active.resolvedBy} on {active.resolvedAt}</p>
                </div>
              )}

              {/* Actions for unresolved */}
              {active.status !== "Resolved" && (
                <div className="space-y-4 pt-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Resolution Decision</label>
                    <div className="space-y-2">
                      {(["Release to Freelancer", "Refund to Employer", "Split Payment"] as Resolution[]).map((opt) => (
                        <label key={opt} className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer border transition-colors ${selectedResolution === opt ? "border-violet-400 bg-violet-50" : "border-slate-200 hover:border-slate-300"}`}>
                          <input
                            type="radio"
                            name="resolution"
                            checked={selectedResolution === opt}
                            onChange={() => setSelectedResolution(opt)}
                            className="accent-violet-600"
                          />
                          <div>
                            <p className="text-sm font-semibold text-slate-800">{opt}</p>
                            <p className="text-xs text-slate-400">
                              {opt === "Release to Freelancer" && `Release ₹${active.amount.toLocaleString("en-IN")} to freelancer`}
                              {opt === "Refund to Employer" && `Refund ₹${active.amount.toLocaleString("en-IN")} to employer`}
                              {opt === "Split Payment" && "50/50 split between both parties"}
                            </p>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Resolution Notes</label>
                    <textarea
                      rows={3}
                      className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
                      placeholder="Document your reasoning for this decision..."
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                    />
                  </div>
                  <div className="flex gap-3">
                    {!active.escalated && (
                      <button
                        onClick={() => escalateDispute(active.id)}
                        className="px-4 py-2.5 border border-red-200 text-red-600 hover:bg-red-50 rounded-xl text-sm font-semibold transition-colors"
                      >
                        Escalate
                      </button>
                    )}
                    <button
                      onClick={() => resolveDispute(active.id)}
                      className="flex-1 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
                    >
                      Resolve Dispute
                    </button>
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
