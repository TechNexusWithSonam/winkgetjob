"use client";

import { useState } from "react";

type EscrowStatus = "Held" | "Pending Release" | "Released" | "Disputed";
type TxType = "Funded" | "Released" | "Refunded" | "Fee";

interface EscrowContract {
  id: number;
  jobTitle: string;
  freelancer: { name: string; initials: string; color: string };
  totalAmount: number;
  releasedAmount: number;
  milestone: string;
  dueDate: string;
  status: EscrowStatus;
  progress: number;
}

interface Transaction {
  id: number;
  description: string;
  amount: number;
  type: TxType;
  date: string;
  ref: string;
}

const ESCROW_CONTRACTS: EscrowContract[] = [
  {
    id: 1,
    jobTitle: "E-commerce React App",
    freelancer: { name: "Rahul Sharma", initials: "RS", color: "bg-green-600" },
    totalAmount: 145000,
    releasedAmount: 45000,
    milestone: "Milestone 3: Checkout & Payments",
    dueDate: "8 May 2026",
    status: "Held",
    progress: 65,
  },
  {
    id: 2,
    jobTitle: "Backend API (Django)",
    freelancer: { name: "Priya Mehta", initials: "PM", color: "bg-indigo-500" },
    totalAmount: 75000,
    releasedAmount: 0,
    milestone: "Milestone 1: Core API Setup",
    dueDate: "17 May 2026",
    status: "Held",
    progress: 30,
  },
  {
    id: 3,
    jobTitle: "Mobile App (React Native)",
    freelancer: { name: "Sanjay Joshi", initials: "SJ", color: "bg-orange-500" },
    totalAmount: 120000,
    releasedAmount: 85000,
    milestone: "Final Milestone: App Store Release",
    dueDate: "5 May 2026",
    status: "Pending Release",
    progress: 88,
  },
];

const TRANSACTIONS: Transaction[] = [
  { id: 1, description: "Escrow funded — E-commerce React App", amount: 145000, type: "Funded", date: "28 Apr 2026", ref: "TXN-2026-0481" },
  { id: 2, description: "Milestone released — Rahul Sharma", amount: 45000, type: "Released", date: "22 Apr 2026", ref: "TXN-2026-0399" },
  { id: 3, description: "Escrow funded — Backend API (Django)", amount: 75000, type: "Funded", date: "20 Apr 2026", ref: "TXN-2026-0371" },
  { id: 4, description: "Platform fee", amount: 2250, type: "Fee", date: "22 Apr 2026", ref: "FEE-2026-0088" },
  { id: 5, description: "Escrow funded — Mobile App", amount: 120000, type: "Funded", date: "10 Apr 2026", ref: "TXN-2026-0290" },
  { id: 6, description: "Milestone released — Sanjay Joshi", amount: 85000, type: "Released", date: "15 Apr 2026", ref: "TXN-2026-0322" },
  { id: 7, description: "Platform fee", amount: 4250, type: "Fee", date: "15 Apr 2026", ref: "FEE-2026-0071" },
];

const ESCROW_STATUS_STYLE: Record<EscrowStatus, string> = {
  "Held": "bg-violet-100 text-violet-700",
  "Pending Release": "bg-amber-100 text-amber-700",
  "Released": "bg-green-100 text-green-700",
  "Disputed": "bg-red-100 text-red-600",
};

const TX_STYLE: Record<TxType, { badge: string; sign: string; color: string }> = {
  Funded: { badge: "bg-blue-100 text-blue-700", sign: "-", color: "text-blue-700" },
  Released: { badge: "bg-green-100 text-green-700", sign: "-", color: "text-green-700" },
  Refunded: { badge: "bg-slate-100 text-slate-600", sign: "+", color: "text-slate-700" },
  Fee: { badge: "bg-red-100 text-red-600", sign: "-", color: "text-red-600" },
};

function fmt(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

function ProgressBar({ pct }: { pct: number }) {
  const color = pct >= 80 ? "bg-green-500" : pct >= 50 ? "bg-blue-500" : "bg-amber-400";
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs font-semibold text-slate-500 w-8 text-right">{pct}%</span>
    </div>
  );
}

export default function PaymentsPage() {
  const [showFundModal, setShowFundModal] = useState(false);
  const [fundAmount, setFundAmount] = useState("");
  const [txFilter, setTxFilter] = useState<"All" | TxType>("All");

  const totalEscrow = ESCROW_CONTRACTS.reduce((sum, c) => sum + c.totalAmount - c.releasedAmount, 0);
  const pendingRelease = ESCROW_CONTRACTS.filter((c) => c.status === "Pending Release").reduce((sum, c) => sum + (c.totalAmount - c.releasedAmount), 0);
  const totalReleased = TRANSACTIONS.filter((t) => t.type === "Released").reduce((sum, t) => sum + t.amount, 0);

  const filteredTx = txFilter === "All" ? TRANSACTIONS : TRANSACTIONS.filter((t) => t.type === txFilter);

  return (
    <div className="space-y-6 max-w-[1200px]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Payments & Escrow</h1>
          <p className="text-sm text-slate-400 mt-0.5">Manage your escrow accounts and payment history</p>
        </div>
        <button
          onClick={() => setShowFundModal(true)}
          className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          Fund Escrow
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-violet-600 to-indigo-700 rounded-xl p-5 text-white">
          <div className="flex items-center gap-2 mb-3">
            <svg className="w-5 h-5 text-violet-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            <span className="text-sm font-semibold text-violet-200">Total in Escrow</span>
          </div>
          <p className="text-3xl font-extrabold">{fmt(totalEscrow)}</p>
          <p className="text-xs text-violet-300 mt-1">{ESCROW_CONTRACTS.filter(c => c.status === "Held").length} contracts held</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-slate-700">Pending Release</span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{fmt(pendingRelease)}</p>
          <p className="text-xs text-slate-400 mt-1">Awaiting approval</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-slate-700">Total Released</span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{fmt(totalReleased)}</p>
          <p className="text-xs text-slate-400 mt-1">All time payments</p>
        </div>
      </div>

      {/* Active Escrow Contracts */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-900">Active Escrow Contracts</h2>
          <p className="text-xs text-slate-400 mt-0.5">{ESCROW_CONTRACTS.length} contracts</p>
        </div>

        <div className="divide-y divide-slate-50">
          {ESCROW_CONTRACTS.map((c) => (
            <div key={c.id} className="px-5 py-5 hover:bg-slate-50/50 transition-colors">
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Avatar + Info */}
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className={`w-10 h-10 rounded-xl ${c.freelancer.color} flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm`}>
                    {c.freelancer.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <p className="font-bold text-slate-900">{c.jobTitle}</p>
                      <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${ESCROW_STATUS_STYLE[c.status]}`}>
                        {c.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mb-1">{c.freelancer.name} · {c.milestone}</p>
                    <p className="text-xs text-slate-400">Due: {c.dueDate}</p>
                  </div>
                </div>

                {/* Amounts */}
                <div className="flex sm:flex-col items-center sm:items-end gap-4 sm:gap-1 shrink-0">
                  <div className="text-right">
                    <p className="text-lg font-extrabold text-slate-900">{fmt(c.totalAmount)}</p>
                    <p className="text-xs text-slate-400">Total contract</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-green-700">{fmt(c.releasedAmount)} released</p>
                  </div>
                </div>
              </div>

              {/* Progress */}
              <div className="mt-4">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-slate-500">Project Progress</span>
                </div>
                <ProgressBar pct={c.progress} />
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 mt-4 flex-wrap">
                {c.status === "Pending Release" && (
                  <button className="text-sm font-semibold text-white bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition-colors">
                    Release Payment ({fmt(c.totalAmount - c.releasedAmount)})
                  </button>
                )}
                <button className="text-sm font-semibold text-slate-600 border border-slate-200 hover:bg-slate-100 px-4 py-2 rounded-lg transition-colors">
                  View Contract
                </button>
                <button className="text-sm font-semibold text-blue-600 border border-blue-200 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg transition-colors">
                  Message Freelancer
                </button>
                <button className="text-sm font-semibold text-red-600 border border-red-200 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-lg transition-colors ml-auto">
                  Raise Dispute
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transaction History */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-slate-100">
          <div>
            <h2 className="font-bold text-slate-900">Transaction History</h2>
            <p className="text-xs text-slate-400 mt-0.5">{TRANSACTIONS.length} transactions</p>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
            {(["All", "Funded", "Released", "Fee"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setTxFilter(f)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${
                  txFilter === f ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-50">
          {filteredTx.map((tx) => {
            const style = TX_STYLE[tx.type];
            return (
              <div key={tx.id} className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50/50 transition-colors">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${style.badge}`}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{tx.description}</p>
                  <p className="text-xs text-slate-400">{tx.date} · {tx.ref}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className={`text-sm font-bold ${style.color}`}>{style.sign}{fmt(tx.amount)}</p>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${style.badge}`}>{tx.type}</span>
                </div>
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
              <button onClick={() => setShowFundModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Select Contract</label>
                <select className="w-full text-sm text-slate-700 bg-white border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition-all">
                  {ESCROW_CONTRACTS.map((c) => (
                    <option key={c.id}>{c.jobTitle} — {c.freelancer.name}</option>
                  ))}
                  <option>New Contract</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Amount (₹)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold text-sm">₹</span>
                  <input
                    type="number"
                    value={fundAmount}
                    onChange={(e) => setFundAmount(e.target.value)}
                    placeholder="e.g. 50000"
                    className="w-full text-sm text-slate-800 bg-white border border-slate-200 rounded-lg pl-8 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Payment Method</label>
                <select className="w-full text-sm text-slate-700 bg-white border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition-all">
                  <option>Bank Transfer (NEFT/IMPS)</option>
                  <option>UPI</option>
                  <option>Credit/Debit Card</option>
                </select>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                <p className="text-xs text-amber-700">
                  <strong>Note:</strong> Funds are held securely in escrow and released only upon your approval. A 2.5% platform fee applies.
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowFundModal(false)}
                  className="flex-1 text-sm font-semibold text-slate-600 border border-slate-200 py-2.5 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowFundModal(false)}
                  className="flex-1 text-sm font-bold bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-lg transition-colors"
                >
                  Confirm & Fund
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
