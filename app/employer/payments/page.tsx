"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type EscrowStatus = "Held" | "Pending Release" | "Released" | "Disputed";
type TxType = "Funded" | "Released" | "Refunded" | "Fee";

interface EscrowContract {
  id: string;
  jobTitle: string;
  freelancer: { name: string; initials: string; color: string };
  totalAmount: number;
  releasedAmount: number;
  milestone: string;
  dueDate: string;
  startDate: string;
  status: EscrowStatus;
  progress: number;
  conversationId: string;
  milestones: { label: string; amount: number; status: "Paid" | "Pending" | "Upcoming" }[];
  terms: string;
}

interface Transaction { id: string; description: string; amount: number; type: TxType; date: string; ref: string; }

const ESCROW_STATUS_STYLE: Record<EscrowStatus, string> = { Held: "bg-violet-100 text-violet-700", "Pending Release": "bg-amber-100 text-amber-700", Released: "bg-green-100 text-green-700", Disputed: "bg-red-100 text-red-600" };
const TX_STYLE: Record<TxType, { badge: string; sign: string; color: string }> = { Funded: { badge: "bg-blue-100 text-blue-700", sign: "-", color: "text-blue-700" }, Released: { badge: "bg-green-100 text-green-700", sign: "-", color: "text-green-700" }, Refunded: { badge: "bg-slate-100 text-slate-600", sign: "+", color: "text-slate-700" }, Fee: { badge: "bg-red-100 text-red-600", sign: "-", color: "text-red-600" } };
const MILESTONE_STYLE: Record<string, string> = { Paid: "bg-green-100 text-green-700", Pending: "bg-amber-100 text-amber-700", Upcoming: "bg-slate-100 text-slate-500" };

function fmt(n: number | undefined | null) { return "₹" + (n ?? 0).toLocaleString("en-IN"); }
function ProgressBar({ pct }: { pct: number }) {
  const color = pct >= 80 ? "bg-green-500" : pct >= 50 ? "bg-blue-500" : "bg-amber-400";
  return <div className="flex items-center gap-3"><div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${pct}%` }} /></div><span className="text-xs font-semibold text-slate-500 w-8 text-right">{pct}%</span></div>;
}
function Skeleton({ className }: { className: string }) { return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />; }

export default function PaymentsPage() {
  const [contracts, setContracts] = useState<EscrowContract[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState({ totalEscrow: 0, pendingRelease: 0, heldCount: 0 });
  const [totalReleased, setTotalReleased] = useState(0);
  const [txFilter, setTxFilter] = useState<"All" | TxType>("All");
  const [showFundModal, setShowFundModal] = useState(false);
  const [fundAmount, setFundAmount] = useState("");
  const [fundContractId, setFundContractId] = useState("");
  const [fundLoading, setFundLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [contractModal, setContractModal] = useState<EscrowContract | null>(null);

  useEffect(() => {
    Promise.all([
      fetch("/api/employer/payments").then((r) => r.json()),
      fetch("/api/employer/payments/transactions").then((r) => r.json()),
    ]).then(([pay, tx]) => {
      const payData = pay.data ?? pay;
      setContracts(payData.contracts ?? pay.contracts ?? []);
      const raw = payData.summary ?? pay.summary ?? {};
      setSummary({ totalEscrow: raw.totalEscrow ?? 0, pendingRelease: raw.pendingRelease ?? 0, heldCount: raw.heldCount ?? 0 });
      setTransactions(tx.data ?? []);
      setTotalReleased(tx.totalReleased ?? 0);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetch(`/api/employer/payments/transactions?type=${txFilter}`)
      .then((r) => r.json())
      .then((d) => setTransactions(d.data ?? []))
      .catch(() => {});
  }, [txFilter]);

  return (
    <div className="space-y-6 max-w-[1200px]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div><h1 className="text-2xl font-extrabold text-slate-900">Payments & Escrow</h1><p className="text-sm text-slate-400 mt-0.5">Manage your escrow accounts and payment history</p></div>
        <button onClick={() => { setFundContractId(""); setFundAmount(""); setShowFundModal(true); }} className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors shadow-sm">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
          Fund Escrow
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-28" />)}</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-violet-600 to-indigo-700 rounded-xl p-5 text-white">
            <div className="flex items-center gap-2 mb-3"><svg className="w-5 h-5 text-violet-200" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg><span className="text-sm font-semibold text-violet-200">Total in Escrow</span></div>
            <p className="text-3xl font-extrabold">{fmt(summary.totalEscrow)}</p>
            <p className="text-xs text-violet-300 mt-1">{summary.heldCount} contracts held</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-3"><div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center"><svg className="w-4 h-4 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div><span className="text-sm font-semibold text-slate-700">Pending Release</span></div>
            <p className="text-2xl font-extrabold text-slate-900">{fmt(summary.pendingRelease)}</p>
            <p className="text-xs text-slate-400 mt-1">Awaiting approval</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-3"><div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center"><svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div><span className="text-sm font-semibold text-slate-700">Total Released</span></div>
            <p className="text-2xl font-extrabold text-slate-900">{fmt(totalReleased)}</p>
            <p className="text-xs text-slate-400 mt-1">All time payments</p>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100"><h2 className="font-bold text-slate-900">Active Escrow Contracts</h2><p className="text-xs text-slate-400 mt-0.5">{contracts.length} contracts</p></div>
        {loading ? <div className="p-4 space-y-2">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-24" />)}</div> : (
          <div className="divide-y divide-slate-50">
            {contracts.map((c) => (
              <div key={c.id} className="px-5 py-5 hover:bg-slate-50/50 transition-colors">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className={`w-10 h-10 rounded-xl ${c.freelancer.color} flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm`}>{c.freelancer.initials}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <p className="font-bold text-slate-900">{c.jobTitle}</p>
                        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${ESCROW_STATUS_STYLE[c.status]}`}>{c.status}</span>
                      </div>
                      <p className="text-xs text-slate-500 mb-1">{c.freelancer.name} · {c.milestone}</p>
                      <p className="text-xs text-slate-400">Due: {c.dueDate}</p>
                    </div>
                  </div>
                  <div className="flex sm:flex-col items-center sm:items-end gap-4 sm:gap-1 shrink-0">
                    <div className="text-right"><p className="text-lg font-extrabold text-slate-900">{fmt(c.totalAmount)}</p><p className="text-xs text-slate-400">Total contract</p></div>
                    <div className="text-right"><p className="text-sm font-bold text-green-700">{fmt(c.releasedAmount)} released</p></div>
                  </div>
                </div>
                <div className="mt-4"><ProgressBar pct={c.progress} /></div>
                <div className="flex items-center gap-2 mt-4 flex-wrap">
                  {c.status === "Pending Release" && (
                    <button onClick={async () => {
                      await fetch(`/api/employer/payments/${c.id}/release`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({}) });
                      setContracts((prev) => prev.map((x) => x.id === c.id ? { ...x, releasedAmount: x.totalAmount, status: "Released" } : x));
                    }} className="text-sm font-semibold text-white bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition-colors">
                      Release Payment ({fmt(c.totalAmount - c.releasedAmount)})
                    </button>
                  )}
                  <button
                    onClick={() => setContractModal(c)}
                    className="text-sm font-semibold text-slate-600 border border-slate-200 hover:bg-slate-100 px-4 py-2 rounded-lg transition-colors"
                  >
                    View Contract
                  </button>
                  <Link
                    href={`/employer/messages?conversation=${c.conversationId}`}
                    className="text-sm font-semibold text-blue-600 border border-blue-200 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg transition-colors"
                  >
                    Message Freelancer
                  </Link>
                  <button onClick={async () => {
                    const reason = prompt("Reason for dispute:");
                    if (!reason) return;
                    await fetch("/api/employer/payments/dispute", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contractId: c.id, reason, description: reason }) });
                    setContracts((prev) => prev.map((x) => x.id === c.id ? { ...x, status: "Disputed" } : x));
                  }} className="text-sm font-semibold text-red-600 border border-red-200 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-lg transition-colors ml-auto">
                    Raise Dispute
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-slate-100">
          <div><h2 className="font-bold text-slate-900">Transaction History</h2><p className="text-xs text-slate-400 mt-0.5">{transactions.length} transactions</p></div>
          <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
            {(["All", "Funded", "Released", "Fee"] as const).map((f) => (
              <button key={f} onClick={() => setTxFilter(f)} className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${txFilter === f ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>{f}</button>
            ))}
          </div>
        </div>
        <div className="divide-y divide-slate-50">
          {transactions.map((tx, i) => {
            const style = TX_STYLE[tx.type];
            return (
              <div key={`${tx.id}-${i}`} className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50/50 transition-colors">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${style.badge}`}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                </div>
                <div className="flex-1 min-w-0"><p className="text-sm font-semibold text-slate-800 truncate">{tx.description}</p><p className="text-xs text-slate-400">{tx.date} · {tx.ref}</p></div>
                <div className="text-right shrink-0"><p className={`text-sm font-bold ${style.color}`}>{style.sign}{fmt(tx.amount)}</p><span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${style.badge}`}>{tx.type}</span></div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fund Escrow Modal */}
      {showFundModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-slate-900 text-lg">Fund Escrow Account</h3>
              <button onClick={() => setShowFundModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
            </div>
            <div className="space-y-4">
              <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Select Contract</label>
                <select value={fundContractId} onChange={(e) => setFundContractId(e.target.value)} className="w-full text-sm text-slate-700 bg-white border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500">
                  <option value="">Select a contract</option>
                  {contracts.map((c) => <option key={c.id} value={c.id}>{c.jobTitle} — {c.freelancer.name}</option>)}
                  <option value="new">New Contract</option>
                </select>
              </div>
              <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Amount (₹)</label>
                <div className="relative"><span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold text-sm">₹</span>
                  <input type="number" value={fundAmount} onChange={(e) => setFundAmount(e.target.value)} placeholder="e.g. 50000" className="w-full text-sm text-slate-800 bg-white border border-slate-200 rounded-lg pl-8 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400" />
                </div>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3"><p className="text-xs text-amber-700"><strong>Note:</strong> Funds are held securely in escrow and released only upon your approval. A 2.5% platform fee applies.</p></div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setShowFundModal(false)} className="flex-1 text-sm font-semibold text-slate-600 border border-slate-200 py-2.5 rounded-lg hover:bg-slate-50 transition-colors">Cancel</button>
                <button disabled={fundLoading || !fundAmount} onClick={async () => {
                  if (!fundAmount || !fundContractId) return;
                  setFundLoading(true);
                  await fetch("/api/employer/payments/fund", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contractId: fundContractId, amount: Number(fundAmount) }) }).catch(() => {});
                  setFundLoading(false);
                  setShowFundModal(false);
                }} className="flex-1 text-sm font-bold bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white py-2.5 rounded-lg transition-colors">{fundLoading ? "Processing…" : "Confirm & Fund"}</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Contract Modal */}
      {contractModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={() => setContractModal(null)}>
          <div className="bg-white rounded-t-2xl sm:rounded-2xl shadow-xl w-full sm:max-w-lg max-h-[90dvh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 sticky top-0 bg-white z-10">
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Contract Details</h3>
                <p className="text-xs text-slate-400 mt-0.5">#{contractModal.id.toUpperCase()}</p>
              </div>
              <button onClick={() => setContractModal(null)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            <div className="px-6 py-5 space-y-5">
              {/* Parties */}
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                <div className={`w-11 h-11 rounded-xl ${contractModal.freelancer.color} flex items-center justify-center text-white font-bold shrink-0`}>{contractModal.freelancer.initials}</div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-900">{contractModal.freelancer.name}</p>
                  <p className="text-xs text-slate-500 truncate">{contractModal.jobTitle}</p>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${ESCROW_STATUS_STYLE[contractModal.status]}`}>{contractModal.status}</span>
              </div>

              {/* Payment summary */}
              <div>
                <h4 className="text-sm font-bold text-slate-700 mb-3">Payment Summary</h4>
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between"><span className="text-slate-500">Contract value</span><span className="font-bold text-slate-900">{fmt(contractModal.totalAmount)}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Released so far</span><span className="font-semibold text-green-700">{fmt(contractModal.releasedAmount)}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Remaining in escrow</span><span className="font-semibold text-violet-700">{fmt(contractModal.totalAmount - contractModal.releasedAmount)}</span></div>
                  <hr className="border-slate-100" />
                  <div className="flex justify-between"><span className="text-slate-500">Start date</span><span className="font-semibold text-slate-700">{contractModal.startDate}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Due date</span><span className="font-semibold text-slate-700">{contractModal.dueDate}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Current milestone</span><span className="font-semibold text-slate-700">{contractModal.milestone}</span></div>
                </div>
                <div className="mt-3"><ProgressBar pct={contractModal.progress} /></div>
              </div>

              {/* Milestones */}
              {contractModal.milestones?.length > 0 && (
                <div>
                  <h4 className="text-sm font-bold text-slate-700 mb-3">Milestones</h4>
                  <div className="space-y-2">
                    {contractModal.milestones.map((m, i) => (
                      <div key={i} className="flex items-center justify-between py-2.5 px-3 bg-slate-50 rounded-lg">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${m.status === "Paid" ? "bg-green-600" : m.status === "Pending" ? "bg-amber-400" : "bg-slate-200"}`}>
                            {m.status === "Paid"
                              ? <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                              : <span className="text-white text-xs font-bold">{i + 1}</span>
                            }
                          </div>
                          <span className="text-sm font-medium text-slate-700">{m.label}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-slate-900">{fmt(m.amount)}</span>
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${MILESTONE_STYLE[m.status]}`}>{m.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Terms */}
              {contractModal.terms && (
                <div>
                  <h4 className="text-sm font-bold text-slate-700 mb-2">Contract Terms</h4>
                  <p className="text-sm text-slate-500 leading-relaxed bg-slate-50 p-3 rounded-lg">{contractModal.terms}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3 pt-1">
                <Link
                  href={`/employer/messages?conversation=${contractModal.conversationId}`}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-semibold rounded-xl transition-colors"
                  onClick={() => setContractModal(null)}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                  Message
                </Link>
                {contractModal.status === "Pending Release" && (
                  <button
                    onClick={async () => {
                      await fetch(`/api/employer/payments/${contractModal.id}/release`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({}) });
                      setContracts((prev) => prev.map((x) => x.id === contractModal.id ? { ...x, releasedAmount: x.totalAmount, status: "Released" as EscrowStatus } : x));
                      setContractModal((prev) => prev ? { ...prev, status: "Released" } : prev);
                    }}
                    className="flex-1 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-xl transition-colors"
                  >
                    Release Payment
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
