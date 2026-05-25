"use client";

import { useEffect, useState, useCallback } from "react";

type EscrowStatus = "Held" | "Pending Release" | "Released" | "On Hold" | "Disputed" | "Refunded";
type TxnType = "Funded" | "Released" | "Refunded" | "Fee" | "Hold";

interface EscrowContract {
  id: string;
  contract_id: string;
  title: string;
  employer_name: string;
  freelancer_name: string;
  total_amount_inr: number;
  released_amount_inr: number;
  status: EscrowStatus;
  progress_percent: number;
  last_activity_at: string;
  is_flagged: boolean;
}

interface Transaction {
  id: string;
  type: TxnType;
  contract_id: string;
  party_name: string;
  amount_inr: number;
  created_at: string;
  actioned_by: string | null;
}

interface EscrowSummary {
  total_held_inr: number;
  pending_release_inr: number;
  flagged_count: number;
  total_released_inr: number;
}

const statusColor: Record<EscrowStatus, string> = {
  "Held": "bg-blue-100 text-blue-700",
  "Pending Release": "bg-amber-100 text-amber-700",
  "Released": "bg-emerald-100 text-emerald-700",
  "On Hold": "bg-red-100 text-red-700",
  "Disputed": "bg-red-100 text-red-700",
  "Refunded": "bg-slate-100 text-slate-600",
};

const txnTypeColor: Record<TxnType, string> = {
  "Funded": "bg-blue-50 text-blue-700",
  "Released": "bg-emerald-50 text-emerald-700",
  "Refunded": "bg-slate-50 text-slate-600",
  "Fee": "bg-violet-50 text-violet-700",
  "Hold": "bg-red-50 text-red-600",
};

type ConfirmAction = { contractId: string; title: string; action: "release" | "hold" | "refund" } | null;

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

export default function PaymentControlPage() {
  const [contracts, setContracts] = useState<EscrowContract[]>([]);
  const [summary, setSummary] = useState<EscrowSummary>({ total_held_inr: 0, pending_release_inr: 0, flagged_count: 0, total_released_inr: 0 });
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [txLoading, setTxLoading] = useState(true);
  const [txFilter, setTxFilter] = useState<TxnType | "All">("All");
  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null);
  const [submitting, setSubmitting] = useState(false);

  const loadContracts = useCallback(() => {
    setLoading(true);
    fetch("/api/super-admin/payments/escrow?limit=50")
      .then((r) => r.json())
      .then((res) => {
        setContracts(res.data ?? []);
        if (res.summary) setSummary(res.summary);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const loadTransactions = useCallback(() => {
    setTxLoading(true);
    const params = new URLSearchParams({ limit: "50" });
    if (txFilter !== "All") params.set("type", txFilter);
    fetch(`/api/super-admin/payments/transactions?${params}`)
      .then((r) => r.json())
      .then((res) => { setTransactions(res.data ?? []); })
      .catch(() => {})
      .finally(() => setTxLoading(false));
  }, [txFilter]);

  useEffect(() => { loadContracts(); }, [loadContracts]);
  useEffect(() => { loadTransactions(); }, [loadTransactions]);

  async function applyAction(contractId: string, action: "release" | "hold" | "refund") {
    setSubmitting(true);
    await fetch(`/api/super-admin/payments/escrow/${contractId}/${action}`, { method: "POST" });
    setConfirmAction(null);
    setSubmitting(false);
    loadContracts();
    loadTransactions();
  }

  const statCards = [
    { label: "Total in Escrow", value: `₹${(summary.total_held_inr / 100000).toFixed(2)}L`, sub: "Active contracts", color: "violet" },
    { label: "Pending Release", value: `₹${(summary.pending_release_inr / 1000).toFixed(0)}K`, sub: `${contracts.filter((c) => c.status === "Pending Release").length} contracts`, color: "amber" },
    { label: "Flagged / On Hold", value: String(summary.flagged_count), sub: "Needs attention", color: "red" },
    { label: "Total Released", value: `₹${(summary.total_released_inr / 100000).toFixed(2)}L`, sub: "All time", color: "emerald" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">Payment Control</h1>
        <p className="text-sm text-slate-400 mt-0.5">Monitor all escrow contracts and manually control payment flows</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ label, value, sub, color }) => (
          <div key={label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            {loading ? <Skeleton className="h-8 mb-2" /> : <p className={`text-2xl font-extrabold text-${color}-600`}>{value}</p>}
            <p className="text-sm font-semibold text-slate-700 mt-1">{label}</p>
            <p className="text-xs text-slate-400 mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      {/* Flagged alert */}
      {!loading && summary.flagged_count > 0 && (
        <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-2xl">
          <svg className="w-5 h-5 text-red-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /></svg>
          <div>
            <p className="text-sm font-bold text-red-700">{summary.flagged_count} contracts require immediate attention</p>
            <p className="text-xs text-red-500 mt-0.5">These have been flagged due to disputes, manual holds, or compliance concerns.</p>
          </div>
        </div>
      )}

      {/* Contracts table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-800">All Escrow Contracts</h2>
        </div>
        {loading ? (
          <div className="p-6 space-y-3">{[...Array(6)].map((_, i) => <Skeleton key={i} className="h-12" />)}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th className="text-left px-6 py-3">Contract</th>
                  <th className="text-left px-6 py-3">Employer / Freelancer</th>
                  <th className="text-left px-6 py-3">Total</th>
                  <th className="text-left px-6 py-3">Released</th>
                  <th className="text-left px-6 py-3">Progress</th>
                  <th className="text-left px-6 py-3">Status</th>
                  <th className="text-left px-6 py-3">Controls</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {contracts.map((c) => (
                  <tr key={c.id} className={`hover:bg-slate-50/60 transition-colors ${c.is_flagged ? "bg-red-50/30" : ""}`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {c.is_flagged && <span className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0" />}
                        <div>
                          <p className="font-semibold text-slate-800 max-w-[160px] truncate">{c.title}</p>
                          <p className="text-xs text-slate-400">{c.contract_id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-slate-700 text-xs">{c.employer_name}</p>
                      <p className="text-slate-500 text-xs">{c.freelancer_name}</p>
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-800">₹{c.total_amount_inr.toLocaleString("en-IN")}</td>
                    <td className="px-6 py-4 text-slate-600">₹{c.released_amount_inr.toLocaleString("en-IN")}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-violet-500 rounded-full" style={{ width: `${c.progress_percent}%` }} />
                        </div>
                        <span className="text-xs text-slate-500">{c.progress_percent}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusColor[c.status]}`}>{c.status}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1">
                        {c.status !== "Released" && c.status !== "Refunded" && (
                          <>
                            <button onClick={() => setConfirmAction({ contractId: c.id, title: c.title, action: "release" })} className="text-xs font-semibold text-emerald-600 hover:bg-emerald-50 px-2 py-1 rounded-lg transition-colors">Release</button>
                            {c.status !== "On Hold" && (
                              <button onClick={() => setConfirmAction({ contractId: c.id, title: c.title, action: "hold" })} className="text-xs font-semibold text-red-600 hover:bg-red-50 px-2 py-1 rounded-lg transition-colors">Hold</button>
                            )}
                            <button onClick={() => setConfirmAction({ contractId: c.id, title: c.title, action: "refund" })} className="text-xs font-semibold text-slate-500 hover:bg-slate-100 px-2 py-1 rounded-lg transition-colors">Refund</button>
                          </>
                        )}
                        {(c.status === "Released" || c.status === "Refunded") && (
                          <span className="text-xs text-slate-400">Settled</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Transaction history */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-6 py-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-800">Transaction History</h2>
          <div className="flex flex-wrap gap-2">
            {(["All", "Funded", "Released", "Refunded", "Hold", "Fee"] as const).map((t) => (
              <button key={t} onClick={() => setTxFilter(t)} className={`text-xs font-semibold px-3 py-1 rounded-lg transition-colors ${txFilter === t ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>{t}</button>
            ))}
          </div>
        </div>
        {txLoading ? (
          <div className="p-6 space-y-3">{[...Array(5)].map((_, i) => <Skeleton key={i} className="h-10" />)}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th className="text-left px-6 py-3">TXN ID</th>
                  <th className="text-left px-6 py-3">Type</th>
                  <th className="text-left px-6 py-3">Contract</th>
                  <th className="text-left px-6 py-3">Party</th>
                  <th className="text-left px-6 py-3">Amount</th>
                  <th className="text-left px-6 py-3">Date</th>
                  <th className="text-left px-6 py-3">By</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {transactions.map((txn) => (
                  <tr key={txn.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-6 py-3 font-mono text-xs text-slate-500">{txn.id}</td>
                    <td className="px-6 py-3"><span className={`text-xs font-bold px-2.5 py-1 rounded-full ${txnTypeColor[txn.type]}`}>{txn.type}</span></td>
                    <td className="px-6 py-3 text-slate-600">{txn.contract_id}</td>
                    <td className="px-6 py-3 text-slate-600">{txn.party_name}</td>
                    <td className="px-6 py-3 font-semibold text-slate-800">₹{txn.amount_inr.toLocaleString("en-IN")}</td>
                    <td className="px-6 py-3 text-slate-400">{fmtDate(txn.created_at)}</td>
                    <td className="px-6 py-3 text-slate-400">{txn.actioned_by ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Confirm action modal */}
      {confirmAction && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setConfirmAction(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6" onClick={(e) => e.stopPropagation()}>
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 ${confirmAction.action === "release" ? "bg-emerald-100" : confirmAction.action === "hold" ? "bg-red-100" : "bg-slate-100"}`}>
              <svg className={`w-6 h-6 ${confirmAction.action === "release" ? "text-emerald-600" : confirmAction.action === "hold" ? "text-red-600" : "text-slate-600"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <h3 className="text-lg font-extrabold text-slate-800 text-center mb-1 capitalize">
              {confirmAction.action === "release" ? "Release Payment" : confirmAction.action === "hold" ? "Put on Hold" : "Refund Payment"}
            </h3>
            <p className="text-sm text-slate-500 text-center mb-6">
              {confirmAction.action === "release" && `This will release the full escrow amount for "${confirmAction.title}" to the freelancer.`}
              {confirmAction.action === "hold" && `This will freeze the escrow for "${confirmAction.title}". No funds can be released until the hold is removed.`}
              {confirmAction.action === "refund" && `This will refund the full escrow amount for "${confirmAction.title}" back to the employer.`}
            </p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmAction(null)} className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
              <button
                onClick={() => applyAction(confirmAction.contractId, confirmAction.action)}
                disabled={submitting}
                className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors disabled:opacity-60 ${confirmAction.action === "release" ? "bg-emerald-600 hover:bg-emerald-700" : confirmAction.action === "hold" ? "bg-red-600 hover:bg-red-700" : "bg-slate-700 hover:bg-slate-800"}`}
              >
                {submitting ? "Processing…" : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
