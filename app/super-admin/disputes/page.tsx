"use client";

import { useEffect, useState, useCallback } from "react";

type DisputeStatus = "Open" | "Under Review" | "Resolved" | "Escalated";
type Resolution = "Release to Freelancer" | "Refund to Employer" | "Split Payment";

interface Dispute {
  id: string;
  contract_title: string;
  contract_id: string;
  employer_name: string;
  freelancer_name: string;
  amount_inr: number;
  raised_at: string;
  status: DisputeStatus;
  reason: string;
  is_escalated: boolean;
  resolution: Resolution | null;
  resolved_by: string | null;
  resolved_at: string | null;
  timeline?: { label: string; completed: boolean; date: string | null }[];
}

interface DisputeCounts {
  open: number;
  under_review: number;
  escalated: number;
  resolved: number;
}

const statusColor: Record<DisputeStatus, string> = {
  "Open": "bg-blue-100 text-blue-700",
  "Under Review": "bg-amber-100 text-amber-700",
  "Resolved": "bg-emerald-100 text-emerald-700",
  "Escalated": "bg-red-100 text-red-700",
};

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

export default function DisputesPage() {
  const [disputes, setDisputes] = useState<Dispute[]>([]);
  const [counts, setCounts] = useState<DisputeCounts>({ open: 0, under_review: 0, escalated: 0, resolved: 0 });
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<Dispute | null>(null);
  const [activeDetail, setActiveDetail] = useState<Dispute | null>(null);
  const [filterStatus, setFilterStatus] = useState<DisputeStatus | "All">("All");
  const [selectedResolution, setSelectedResolution] = useState<Resolution>("Release to Freelancer");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadDisputes = useCallback(() => {
    setLoading(true);
    fetch("/api/super-admin/disputes?limit=50")
      .then((r) => r.json())
      .then((res) => {
        setDisputes(res.data ?? []);
        if (res.counts) setCounts(res.counts);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { loadDisputes(); }, [loadDisputes]);

  async function openDispute(d: Dispute) {
    setActive(d);
    setActiveDetail(null);
    const res = await fetch(`/api/super-admin/disputes/${d.id}`).then((r) => r.json());
    setActiveDetail(res);
  }

  async function resolveDispute(id: string) {
    setSubmitting(true);
    const res = await fetch(`/api/super-admin/disputes/${id}/resolve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resolution: selectedResolution, notes: note }),
    }).then((r) => r.json());
    setDisputes((prev) => prev.map((d) => d.id === id ? { ...d, ...res } : d));
    setCounts((prev) => ({ ...prev, resolved: prev.resolved + 1, [active?.status === "Open" ? "open" : active?.status === "Under Review" ? "under_review" : "escalated"]: Math.max(0, prev[active?.status === "Open" ? "open" : active?.status === "Under Review" ? "under_review" : "escalated"] - 1) }));
    setActive(null);
    setActiveDetail(null);
    setNote("");
    setSubmitting(false);
  }

  async function escalateDispute(id: string) {
    setSubmitting(true);
    const res = await fetch(`/api/super-admin/disputes/${id}/escalate`, { method: "POST" }).then((r) => r.json());
    setDisputes((prev) => prev.map((d) => d.id === id ? { ...d, ...res } : d));
    setActive((prev) => prev ? { ...prev, ...res } : null);
    setActiveDetail((prev) => prev ? { ...prev, ...res } : null);
    setCounts((prev) => ({ ...prev, escalated: prev.escalated + 1, open: Math.max(0, prev.open - 1) }));
    setSubmitting(false);
  }

  const filtered = filterStatus === "All" ? disputes : disputes.filter((d) => d.status === filterStatus);

  const drawer = activeDetail ?? active;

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
          { label: "Under Review", count: counts.under_review, color: "amber" },
          { label: "Escalated", count: counts.escalated, color: "red" },
          { label: "Resolved", count: counts.resolved, color: "emerald" },
        ].map(({ label, count, color }) => (
          <div key={label} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 text-center">
            {loading ? <Skeleton className="h-8 mb-1" /> : <p className={`text-2xl font-extrabold text-${color}-600`}>{count}</p>}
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
            className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-colors ${filterStatus === s ? "bg-violet-600 text-white" : "bg-white text-slate-500 border border-slate-200 hover:border-violet-300 hover:text-violet-600"}`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Disputes table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">{[...Array(7)].map((_, i) => <Skeleton key={i} className="h-12" />)}</div>
        ) : (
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
                  <tr key={d.id} className={`hover:bg-slate-50/60 transition-colors ${d.is_escalated ? "bg-red-50/30" : ""}`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {d.is_escalated && (
                          <svg className="w-4 h-4 text-red-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /></svg>
                        )}
                        <span className="font-bold text-slate-800">{d.id}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-800 max-w-[140px] truncate">{d.contract_title}</p>
                      <p className="text-xs text-slate-400">{d.contract_id}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-slate-700"><span className="font-medium">E:</span> {d.employer_name}</p>
                      <p className="text-slate-500 text-xs"><span className="font-medium">F:</span> {d.freelancer_name}</p>
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-800">₹{d.amount_inr.toLocaleString("en-IN")}</td>
                    <td className="px-6 py-4 text-slate-400">{fmtDate(d.raised_at)}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusColor[d.status]}`}>{d.status}</span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => openDispute(d)}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${d.status === "Resolved" ? "text-slate-500 hover:bg-slate-100" : "text-violet-600 hover:bg-violet-50 hover:text-violet-800"}`}
                      >
                        {d.status === "Resolved" ? "View" : "Review"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail drawer */}
      {active && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-end" onClick={() => { setActive(null); setActiveDetail(null); }}>
          <div className="h-full w-full max-w-lg bg-white shadow-2xl flex flex-col overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className={`px-6 py-5 border-b border-slate-100 ${drawer?.is_escalated ? "bg-red-50" : "bg-white"}`}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg font-extrabold text-slate-800">{drawer?.id ?? active.id}</span>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusColor[drawer?.status ?? active.status]}`}>{drawer?.status ?? active.status}</span>
                  </div>
                  <p className="text-sm text-slate-500">{drawer?.contract_title ?? active.contract_title} ({drawer?.contract_id ?? active.contract_id})</p>
                </div>
                <button onClick={() => { setActive(null); setActiveDetail(null); }} className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            </div>

            <div className="flex-1 p-6 space-y-5">
              {!activeDetail ? (
                <div className="space-y-3">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-10" />)}</div>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { role: "Employer", name: (activeDetail as { employer?: { name: string } }).employer?.name ?? activeDetail.employer_name, color: "blue" },
                      { role: "Freelancer", name: (activeDetail as { freelancer?: { name: string } }).freelancer?.name ?? activeDetail.freelancer_name, color: "emerald" },
                    ].map(({ role, name, color }) => (
                      <div key={role} className={`p-3 bg-${color}-50 rounded-xl`}>
                        <p className={`text-xs font-bold text-${color}-600 uppercase mb-1`}>{role}</p>
                        <p className="text-sm font-semibold text-slate-800">{name}</p>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">Contract Value</p>
                    <p className="text-2xl font-extrabold text-slate-800">₹{activeDetail.amount_inr.toLocaleString("en-IN")}</p>
                    <p className="text-xs text-slate-400 mt-0.5">Currently held in escrow</p>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Dispute Reason</p>
                    <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-xl leading-relaxed">{activeDetail.reason}</p>
                  </div>

                  {activeDetail.timeline && (
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Timeline</p>
                      <div className="space-y-2">
                        {activeDetail.timeline.map((step, i) => (
                          <div key={i} className="flex items-center gap-3">
                            <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${step.completed ? "bg-emerald-500" : "bg-slate-200"}`}>
                              {step.completed && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                            </div>
                            <div className="flex-1 flex justify-between">
                              <span className={`text-xs ${step.completed ? "text-slate-700 font-medium" : "text-slate-400"}`}>{step.label}</span>
                              <span className="text-xs text-slate-400">{step.date ?? "Pending"}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeDetail.status === "Resolved" && (
                    <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
                      <p className="text-xs font-bold text-emerald-700 uppercase mb-2">Resolution</p>
                      <p className="text-sm font-semibold text-emerald-800">{activeDetail.resolution}</p>
                      <p className="text-xs text-emerald-600 mt-1">Resolved by {activeDetail.resolved_by} on {activeDetail.resolved_at ? fmtDate(activeDetail.resolved_at) : ""}</p>
                    </div>
                  )}

                  {activeDetail.status !== "Resolved" && (
                    <div className="space-y-4 pt-2">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Resolution Decision</label>
                        <div className="space-y-2">
                          {(["Release to Freelancer", "Refund to Employer", "Split Payment"] as Resolution[]).map((opt) => (
                            <label key={opt} className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer border transition-colors ${selectedResolution === opt ? "border-violet-400 bg-violet-50" : "border-slate-200 hover:border-slate-300"}`}>
                              <input type="radio" name="resolution" checked={selectedResolution === opt} onChange={() => setSelectedResolution(opt)} className="accent-violet-600" />
                              <div>
                                <p className="text-sm font-semibold text-slate-800">{opt}</p>
                                <p className="text-xs text-slate-400">
                                  {opt === "Release to Freelancer" && `Release ₹${activeDetail.amount_inr.toLocaleString("en-IN")} to freelancer`}
                                  {opt === "Refund to Employer" && `Refund ₹${activeDetail.amount_inr.toLocaleString("en-IN")} to employer`}
                                  {opt === "Split Payment" && "50/50 split between both parties"}
                                </p>
                              </div>
                            </label>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Resolution Notes</label>
                        <textarea rows={3} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none" placeholder="Document your reasoning for this decision..." value={note} onChange={(e) => setNote(e.target.value)} />
                      </div>
                      <div className="flex gap-3">
                        {!activeDetail.is_escalated && (
                          <button onClick={() => escalateDispute(activeDetail.id)} disabled={submitting} className="px-4 py-2.5 border border-red-200 text-red-600 hover:bg-red-50 rounded-xl text-sm font-semibold transition-colors disabled:opacity-60">Escalate</button>
                        )}
                        <button onClick={() => resolveDispute(activeDetail.id)} disabled={submitting} className="flex-1 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors disabled:opacity-60">
                          {submitting ? "Processing…" : "Resolve Dispute"}
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
