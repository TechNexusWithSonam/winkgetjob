"use client";

import { useState } from "react";

type PaymentStatus = "Held" | "Pending Release" | "Released" | "On Hold" | "Disputed" | "Refunded";

interface EscrowContract {
  id: string;
  contractId: string;
  title: string;
  employer: string;
  freelancer: string;
  totalAmount: number;
  releasedAmount: number;
  status: PaymentStatus;
  progress: number;
  lastActivity: string;
  flagged?: boolean;
}

interface Transaction {
  id: string;
  type: "Funded" | "Released" | "Refunded" | "Fee" | "Hold";
  contract: string;
  party: string;
  amount: number;
  date: string;
  by?: string;
}

const CONTRACTS: EscrowContract[] = [
  { id: "ESC-001", contractId: "EC-1042", title: "E-commerce React App", employer: "TechVision Pvt Ltd", freelancer: "Rahul Sharma", totalAmount: 145000, releasedAmount: 45000, status: "Disputed", progress: 65, lastActivity: "5 May 2026", flagged: true },
  { id: "ESC-002", contractId: "EC-0991", title: "Backend API Development", employer: "StartupCore", freelancer: "Priya Mehta", totalAmount: 75000, releasedAmount: 0, status: "On Hold", progress: 30, lastActivity: "4 May 2026", flagged: true },
  { id: "ESC-003", contractId: "EC-1010", title: "Logo & Branding Kit", employer: "GrowEasy Ltd", freelancer: "Neha Joshi", totalAmount: 18000, releasedAmount: 0, status: "Pending Release", progress: 100, lastActivity: "2 May 2026" },
  { id: "ESC-004", contractId: "EC-0978", title: "Mobile App MVP", employer: "QuickLaunch", freelancer: "Sanjay Kapoor", totalAmount: 120000, releasedAmount: 85000, status: "Held", progress: 88, lastActivity: "7 May 2026" },
  { id: "ESC-005", contractId: "EC-0956", title: "SEO Audit & Strategy", employer: "MediaPro", freelancer: "Ananya Singh", totalAmount: 22000, releasedAmount: 22000, status: "Released", progress: 100, lastActivity: "29 Apr 2026" },
  { id: "ESC-006", contractId: "EC-0940", title: "Data Pipeline Setup", employer: "DataNexus", freelancer: "Vikram Rao", totalAmount: 88000, releasedAmount: 0, status: "On Hold", progress: 45, lastActivity: "22 Apr 2026", flagged: true },
];

const TRANSACTIONS: Transaction[] = [
  { id: "TXN-1041", type: "Hold", contract: "EC-0991", party: "StartupCore", amount: 75000, date: "4 May 2026", by: "Admin Rohan" },
  { id: "TXN-1040", type: "Released", contract: "EC-0978", party: "Sanjay Kapoor", amount: 25000, date: "3 May 2026", by: "Admin Priya" },
  { id: "TXN-1039", type: "Funded", contract: "EC-1042", party: "TechVision Pvt Ltd", amount: 145000, date: "1 May 2026" },
  { id: "TXN-1038", type: "Refunded", contract: "EC-0921", party: "RetailHub", amount: 35000, date: "29 Apr 2026", by: "Super Admin" },
  { id: "TXN-1037", type: "Released", contract: "EC-0956", party: "Ananya Singh", amount: 22000, date: "29 Apr 2026", by: "System" },
  { id: "TXN-1036", type: "Fee", contract: "EC-0956", party: "Platform", amount: 550, date: "29 Apr 2026" },
  { id: "TXN-1035", type: "Funded", contract: "EC-0940", party: "DataNexus", amount: 88000, date: "22 Apr 2026" },
];

const statusColor: Record<PaymentStatus, string> = {
  "Held": "bg-blue-100 text-blue-700",
  "Pending Release": "bg-amber-100 text-amber-700",
  "Released": "bg-emerald-100 text-emerald-700",
  "On Hold": "bg-red-100 text-red-700",
  "Disputed": "bg-red-100 text-red-700",
  "Refunded": "bg-slate-100 text-slate-600",
};

const txnTypeColor: Record<Transaction["type"], string> = {
  "Funded": "bg-blue-50 text-blue-700",
  "Released": "bg-emerald-50 text-emerald-700",
  "Refunded": "bg-slate-50 text-slate-600",
  "Fee": "bg-violet-50 text-violet-700",
  "Hold": "bg-red-50 text-red-600",
};

type ConfirmAction = { contractId: string; title: string; action: "release" | "hold" | "refund" } | null;

export default function PaymentControlPage() {
  const [contracts, setContracts] = useState(CONTRACTS);
  const [txFilter, setTxFilter] = useState<Transaction["type"] | "All">("All");
  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null);

  const totalHeld = contracts.filter((c) => ["Held", "On Hold", "Disputed", "Pending Release"].includes(c.status)).reduce((s, c) => s + (c.totalAmount - c.releasedAmount), 0);
  const totalReleased = contracts.filter((c) => c.status === "Released").reduce((s, c) => s + c.releasedAmount, 0);
  const onHoldCount = contracts.filter((c) => ["On Hold", "Disputed"].includes(c.status)).length;
  const pendingReleaseAmt = contracts.filter((c) => c.status === "Pending Release").reduce((s, c) => s + c.totalAmount, 0);

  function applyAction(contractId: string, action: "release" | "hold" | "refund") {
    setContracts((prev) => prev.map((c) => {
      if (c.id !== contractId) return c;
      if (action === "release") return { ...c, status: "Released", releasedAmount: c.totalAmount, flagged: false };
      if (action === "hold") return { ...c, status: "On Hold", flagged: true };
      if (action === "refund") return { ...c, status: "Refunded", flagged: false };
      return c;
    }));
    setConfirmAction(null);
  }

  const filteredTxns = txFilter === "All" ? TRANSACTIONS : TRANSACTIONS.filter((t) => t.type === txFilter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">Payment Control</h1>
        <p className="text-sm text-slate-400 mt-0.5">Monitor all escrow contracts and manually control payment flows</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total in Escrow", value: `₹${(totalHeld / 100000).toFixed(2)}L`, sub: "Active contracts", color: "violet" },
          { label: "Pending Release", value: `₹${(pendingReleaseAmt / 1000).toFixed(0)}K`, sub: `${contracts.filter(c => c.status === "Pending Release").length} contracts`, color: "amber" },
          { label: "Flagged / On Hold", value: onHoldCount.toString(), sub: "Needs attention", color: "red" },
          { label: "Total Released", value: `₹${(totalReleased / 100000).toFixed(2)}L`, sub: "All time", color: "emerald" },
        ].map(({ label, value, sub, color }) => (
          <div key={label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <p className={`text-2xl font-extrabold text-${color}-600`}>{value}</p>
            <p className="text-sm font-semibold text-slate-700 mt-1">{label}</p>
            <p className="text-xs text-slate-400 mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      {/* Flagged contracts alert */}
      {contracts.some((c) => c.flagged) && (
        <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-2xl">
          <svg className="w-5 h-5 text-red-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /></svg>
          <div>
            <p className="text-sm font-bold text-red-700">
              {contracts.filter((c) => c.flagged).length} contracts require immediate attention
            </p>
            <p className="text-xs text-red-500 mt-0.5">These have been flagged due to disputes, manual holds, or compliance concerns.</p>
          </div>
        </div>
      )}

      {/* Contracts table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-800">All Escrow Contracts</h2>
        </div>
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
                <tr key={c.id} className={`hover:bg-slate-50/60 transition-colors ${c.flagged ? "bg-red-50/30" : ""}`}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {c.flagged && <span className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0" />}
                      <div>
                        <p className="font-semibold text-slate-800 max-w-[160px] truncate">{c.title}</p>
                        <p className="text-xs text-slate-400">{c.contractId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-slate-700 text-xs">{c.employer}</p>
                    <p className="text-slate-500 text-xs">{c.freelancer}</p>
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-800">₹{c.totalAmount.toLocaleString("en-IN")}</td>
                  <td className="px-6 py-4 text-slate-600">₹{c.releasedAmount.toLocaleString("en-IN")}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-violet-500 rounded-full" style={{ width: `${c.progress}%` }} />
                      </div>
                      <span className="text-xs text-slate-500">{c.progress}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusColor[c.status]}`}>{c.status}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      {c.status !== "Released" && c.status !== "Refunded" && (
                        <>
                          <button
                            onClick={() => setConfirmAction({ contractId: c.id, title: c.title, action: "release" })}
                            className="text-xs font-semibold text-emerald-600 hover:bg-emerald-50 px-2 py-1 rounded-lg transition-colors"
                          >
                            Release
                          </button>
                          {c.status !== "On Hold" && (
                            <button
                              onClick={() => setConfirmAction({ contractId: c.id, title: c.title, action: "hold" })}
                              className="text-xs font-semibold text-red-600 hover:bg-red-50 px-2 py-1 rounded-lg transition-colors"
                            >
                              Hold
                            </button>
                          )}
                          <button
                            onClick={() => setConfirmAction({ contractId: c.id, title: c.title, action: "refund" })}
                            className="text-xs font-semibold text-slate-500 hover:bg-slate-100 px-2 py-1 rounded-lg transition-colors"
                          >
                            Refund
                          </button>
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
      </div>

      {/* Transaction history */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-800">Transaction History</h2>
          <div className="flex flex-wrap gap-2">
            {(["All", "Funded", "Released", "Refunded", "Hold", "Fee"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTxFilter(t)}
                className={`text-xs font-semibold px-3 py-1 rounded-lg transition-colors ${
                  txFilter === t ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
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
              {filteredTxns.map((txn) => (
                <tr key={txn.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-6 py-3 font-mono text-xs text-slate-500">{txn.id}</td>
                  <td className="px-6 py-3">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${txnTypeColor[txn.type]}`}>{txn.type}</span>
                  </td>
                  <td className="px-6 py-3 text-slate-600">{txn.contract}</td>
                  <td className="px-6 py-3 text-slate-600">{txn.party}</td>
                  <td className="px-6 py-3 font-semibold text-slate-800">₹{txn.amount.toLocaleString("en-IN")}</td>
                  <td className="px-6 py-3 text-slate-400">{txn.date}</td>
                  <td className="px-6 py-3 text-slate-400">{txn.by ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirm action modal */}
      {confirmAction && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setConfirmAction(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6" onClick={(e) => e.stopPropagation()}>
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 ${
              confirmAction.action === "release" ? "bg-emerald-100" :
              confirmAction.action === "hold" ? "bg-red-100" : "bg-slate-100"
            }`}>
              <svg className={`w-6 h-6 ${confirmAction.action === "release" ? "text-emerald-600" : confirmAction.action === "hold" ? "text-red-600" : "text-slate-600"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <h3 className="text-lg font-extrabold text-slate-800 text-center mb-1 capitalize">
              {confirmAction.action === "release" ? "Release Payment" :
               confirmAction.action === "hold" ? "Put on Hold" : "Refund Payment"}
            </h3>
            <p className="text-sm text-slate-500 text-center mb-6">
              {confirmAction.action === "release" && `This will release the full escrow amount for "${confirmAction.title}" to the freelancer.`}
              {confirmAction.action === "hold" && `This will freeze the escrow for "${confirmAction.title}" pending review. No funds can be released until the hold is removed.`}
              {confirmAction.action === "refund" && `This will refund the full escrow amount for "${confirmAction.title}" back to the employer.`}
            </p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmAction(null)} className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
              <button
                onClick={() => applyAction(confirmAction.contractId, confirmAction.action)}
                className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors ${
                  confirmAction.action === "release" ? "bg-emerald-600 hover:bg-emerald-700" :
                  confirmAction.action === "hold" ? "bg-red-600 hover:bg-red-700" : "bg-slate-700 hover:bg-slate-800"
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
