"use client";

import { useState } from "react";
import Link from "next/link";
import { useAdminRole, type AdminRole } from "../admin-context";

type TxnStatus = "Pending Verification" | "Verified" | "Flagged" | "Suspicious" | "Processing" | "Completed";
type TxnType = "Funded" | "Milestone Release" | "Fee" | "Refund";

interface Transaction {
  id: string;
  contractId: string;
  type: TxnType;
  employer: string;
  freelancer: string;
  amount: number;
  date: string;
  status: TxnStatus;
  gateway: string;
  flagNote?: string;
}

const TRANSACTIONS: Transaction[] = [
  { id: "TXN-1049", contractId: "EC-1048", type: "Funded", employer: "TechBridge Ltd", freelancer: "—", amount: 180000, date: "7 May 2026, 11:30", status: "Pending Verification", gateway: "Razorpay" },
  { id: "TXN-1048", contractId: "EC-1042", type: "Milestone Release", employer: "TechVision Pvt Ltd", freelancer: "Rahul Sharma", amount: 45000, date: "7 May 2026, 10:15", status: "Pending Verification", gateway: "NEFT" },
  { id: "TXN-1047", contractId: "EC-0998", type: "Funded", employer: "DevHouse Pvt Ltd", freelancer: "—", amount: 95000, date: "6 May 2026, 17:40", status: "Verified", gateway: "UPI" },
  { id: "TXN-1046", contractId: "EC-1011", type: "Funded", employer: "MediaPro", freelancer: "—", amount: 420000, date: "6 May 2026, 14:55", status: "Suspicious", gateway: "Card", flagNote: "Unusually large single transaction from new employer account. Card registered < 24hr ago." },
  { id: "TXN-1045", contractId: "EC-0991", type: "Funded", employer: "StartupCore", freelancer: "—", amount: 75000, date: "6 May 2026, 12:20", status: "Flagged", gateway: "Razorpay", flagNote: "Employer has active dispute DIS-306. Payment on hold pending resolution." },
  { id: "TXN-1044", contractId: "EC-1009", type: "Fee", employer: "Platform", freelancer: "—", amount: 2400, date: "5 May 2026, 09:00", status: "Completed", gateway: "Internal" },
  { id: "TXN-1043", contractId: "EC-0978", type: "Milestone Release", employer: "QuickLaunch", freelancer: "Sanjay Kapoor", amount: 25000, date: "3 May 2026, 16:10", status: "Verified", gateway: "IMPS" },
  { id: "TXN-1042", contractId: "EC-0956", type: "Refund", employer: "RetailHub", freelancer: "Pooja Desai", amount: 35000, date: "29 Apr 2026, 14:30", status: "Completed", gateway: "NEFT" },
  { id: "TXN-1041", contractId: "EC-0940", type: "Funded", employer: "DataNexus", freelancer: "—", amount: 88000, date: "22 Apr 2026, 10:45", status: "Flagged", gateway: "Razorpay", flagNote: "Flagged: account under legal dispute investigation. Funds frozen." },
];

const statusColor: Record<TxnStatus, string> = {
  "Pending Verification": "bg-amber-100 text-amber-700",
  "Verified": "bg-emerald-100 text-emerald-700",
  "Flagged": "bg-red-100 text-red-700",
  "Suspicious": "bg-red-100 text-red-800",
  "Processing": "bg-blue-100 text-blue-700",
  "Completed": "bg-slate-100 text-slate-600",
};

const typeColor: Record<TxnType, string> = {
  Funded: "bg-blue-50 text-blue-700",
  "Milestone Release": "bg-emerald-50 text-emerald-700",
  Fee: "bg-violet-50 text-violet-700",
  Refund: "bg-slate-50 text-slate-600",
};

const accentBg: Record<AdminRole, string> = {
  Admin: "bg-sky-50", Moderator: "bg-amber-50", Finance: "bg-emerald-50",
};
const accentBtn: Record<AdminRole, string> = {
  Admin: "bg-sky-600 hover:bg-sky-700", Moderator: "bg-amber-600 hover:bg-amber-700", Finance: "bg-emerald-600 hover:bg-emerald-700",
};
const accentBorder: Record<AdminRole, string> = {
  Admin: "border-sky-200", Moderator: "border-amber-200", Finance: "border-emerald-200",
};
const accentColor: Record<AdminRole, string> = {
  Admin: "text-sky-600", Moderator: "text-amber-600", Finance: "text-emerald-600",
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
      <p className="text-sm text-slate-400 max-w-xs">Payment verification is not available for the Moderator role. Contact a Super Admin to request access.</p>
      <Link href="/admin" className="mt-6 text-sm font-semibold text-slate-500 hover:text-slate-700 transition-colors">← Back to Dashboard</Link>
    </div>
  );
}

export default function PaymentsPage() {
  const { role, can } = useAdminRole();

  if (!can("payments.view")) return <AccessDenied />;

  const canVerify = can("payments.verify");
  const canFlag = can("payments.flag");

  const [txns, setTxns] = useState(TRANSACTIONS);
  const [filterStatus, setFilterStatus] = useState<TxnStatus | "All">("All");
  const [active, setActive] = useState<Transaction | null>(null);
  const [flagNote, setFlagNote] = useState("");
  const [flagModal, setFlagModal] = useState<Transaction | null>(null);

  const filtered = filterStatus === "All" ? txns : txns.filter((t) => t.status === filterStatus);

  const pending = txns.filter((t) => t.status === "Pending Verification").length;
  const suspicious = txns.filter((t) => t.status === "Suspicious" || t.status === "Flagged").length;
  const totalPendingAmt = txns.filter((t) => t.status === "Pending Verification").reduce((s, t) => s + t.amount, 0);

  function verifyTxn(id: string) {
    setTxns((prev) => prev.map((t) => t.id === id ? { ...t, status: "Verified", flagNote: undefined } : t));
    if (active?.id === id) setActive((prev) => prev ? { ...prev, status: "Verified" } : null);
  }

  function flagTxn(id: string, note: string) {
    setTxns((prev) => prev.map((t) => t.id === id ? { ...t, status: "Flagged", flagNote: note } : t));
    if (active?.id === id) setActive((prev) => prev ? { ...prev, status: "Flagged", flagNote: note } : null);
    setFlagModal(null);
    setFlagNote("");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">Payment Verification</h1>
        <p className="text-sm text-slate-400 mt-0.5">Review, verify, and flag transactions — final release/hold requires Super Admin</p>
      </div>

      {/* Scope notice */}
      <div className={`flex items-start gap-3 px-4 py-3 rounded-xl ${accentBg[role]} border ${accentBorder[role]}`}>
        <svg className={`w-4 h-4 shrink-0 mt-0.5 ${accentColor[role]}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        <div>
          <p className={`text-xs font-bold ${accentColor[role]} mb-0.5`}>{role} permissions:</p>
          <p className={`text-xs font-medium ${accentColor[role]}`}>
            {canVerify ? "✓ Verify transactions  " : ""}{canFlag ? "✓ Flag suspicious transactions  " : ""}
            <span className="text-slate-400">  ✗ Release or hold escrow (Super Admin only)</span>
          </p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <p className="text-2xl font-extrabold text-amber-600">{pending}</p>
          <p className="text-sm font-semibold text-slate-700 mt-1">Pending Verification</p>
          <p className="text-xs text-slate-400 mt-0.5">₹{totalPendingAmt.toLocaleString("en-IN")} total</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <p className="text-2xl font-extrabold text-red-600">{suspicious}</p>
          <p className="text-sm font-semibold text-slate-700 mt-1">Flagged / Suspicious</p>
          <p className="text-xs text-slate-400 mt-0.5">Needs review or Super Admin action</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <p className="text-2xl font-extrabold text-emerald-600">{txns.filter(t => t.status === "Verified" || t.status === "Completed").length}</p>
          <p className="text-sm font-semibold text-slate-700 mt-1">Verified / Completed</p>
          <p className="text-xs text-slate-400 mt-0.5">Cleared transactions</p>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2">
        {(["All", "Pending Verification", "Suspicious", "Flagged", "Verified", "Completed"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
              filterStatus === s
                ? `${accentBtn[role]} text-white`
                : "bg-white text-slate-500 border border-slate-200 hover:border-slate-300"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Transactions table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <th className="text-left px-5 py-3">TXN ID</th>
                <th className="text-left px-5 py-3">Type</th>
                <th className="text-left px-5 py-3">Contract / Party</th>
                <th className="text-left px-5 py-3">Amount</th>
                <th className="text-left px-5 py-3">Gateway</th>
                <th className="text-left px-5 py-3">Date</th>
                <th className="text-left px-5 py-3">Status</th>
                <th className="text-left px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((txn) => (
                <tr key={txn.id} className={`hover:bg-slate-50/60 transition-colors ${
                  txn.status === "Suspicious" ? "bg-red-50/30" :
                  txn.status === "Pending Verification" ? "bg-amber-50/20" : ""
                }`}>
                  <td className="px-5 py-3 font-mono text-xs text-slate-500">{txn.id}</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${typeColor[txn.type]}`}>{txn.type}</span>
                  </td>
                  <td className="px-5 py-3">
                    <p className="font-medium text-slate-700">{txn.contractId}</p>
                    <p className="text-xs text-slate-400">{txn.employer}</p>
                  </td>
                  <td className="px-5 py-3 font-semibold text-slate-800">₹{txn.amount.toLocaleString("en-IN")}</td>
                  <td className="px-5 py-3 text-slate-500 text-xs">{txn.gateway}</td>
                  <td className="px-5 py-3 text-slate-400 text-xs">{txn.date}</td>
                  <td className="px-5 py-3">
                    <div>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${statusColor[txn.status]}`}>{txn.status}</span>
                      {txn.flagNote && (
                        <p className="text-xs text-red-500 mt-1 max-w-[140px] truncate" title={txn.flagNote}>{txn.flagNote}</p>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setActive(txn)}
                        className="text-xs font-semibold text-slate-500 hover:bg-slate-100 px-2 py-1 rounded-lg transition-colors"
                      >
                        View
                      </button>
                      {canVerify && txn.status === "Pending Verification" && (
                        <button
                          onClick={() => verifyTxn(txn.id)}
                          className="text-xs font-semibold text-emerald-600 hover:bg-emerald-50 px-2 py-1 rounded-lg transition-colors"
                        >
                          Verify
                        </button>
                      )}
                      {canFlag && (txn.status === "Pending Verification" || txn.status === "Verified") && (
                        <button
                          onClick={() => { setFlagModal(txn); setFlagNote(""); }}
                          className="text-xs font-semibold text-red-600 hover:bg-red-50 px-2 py-1 rounded-lg transition-colors"
                        >
                          Flag
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transaction detail modal */}
      {active && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setActive(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <p className="font-mono text-sm text-slate-500 mb-1">{active.id}</p>
                  <h3 className="text-lg font-extrabold text-slate-800">{active.type}</h3>
                </div>
                <button onClick={() => setActive(null)} className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                {[
                  { label: "Contract", val: active.contractId },
                  { label: "Employer", val: active.employer },
                  { label: "Freelancer", val: active.freelancer !== "—" ? active.freelancer : "Not assigned" },
                  { label: "Gateway", val: active.gateway },
                  { label: "Amount", val: `₹${active.amount.toLocaleString("en-IN")}` },
                  { label: "Date", val: active.date },
                ].map(({ label, val }) => (
                  <div key={label} className="bg-slate-50 rounded-xl p-3">
                    <p className="text-xs text-slate-400 mb-0.5">{label}</p>
                    <p className="text-sm font-semibold text-slate-800">{val}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 mb-4">
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusColor[active.status]}`}>{active.status}</span>
              </div>

              {active.flagNote && (
                <div className="p-3 bg-red-50 border border-red-100 rounded-xl mb-4">
                  <p className="text-xs font-bold text-red-700 mb-1">Flag Note</p>
                  <p className="text-xs text-red-600">{active.flagNote}</p>
                </div>
              )}

              <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl mb-5">
                <p className="text-xs font-bold text-amber-700 mb-1">Restricted Actions</p>
                <p className="text-xs text-amber-600">Escrow release, hold, and refund require Super Admin authorisation.</p>
              </div>

              <div className="flex gap-2">
                {canVerify && active.status === "Pending Verification" && (
                  <button onClick={() => verifyTxn(active.id)} className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold transition-colors">Mark Verified</button>
                )}
                {canFlag && (active.status === "Pending Verification" || active.status === "Verified") && (
                  <button onClick={() => { setFlagModal(active); setActive(null); setFlagNote(""); }} className="flex-1 py-2.5 border border-red-200 text-red-600 hover:bg-red-50 rounded-xl text-sm font-semibold transition-colors">Flag Transaction</button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Flag modal */}
      {flagModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setFlagModal(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-extrabold text-slate-800 mb-1">Flag Transaction</h3>
            <p className="text-sm text-slate-400 mb-4">{flagModal.id} — ₹{flagModal.amount.toLocaleString("en-IN")}</p>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Reason for flagging</label>
            <textarea
              rows={3}
              className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-400 resize-none"
              placeholder="Describe the suspicious activity or issue..."
              value={flagNote}
              onChange={(e) => setFlagNote(e.target.value)}
            />
            <p className="text-xs text-slate-400 mt-2">This flag will be escalated to the Super Admin for final action.</p>
            <div className="flex gap-3 mt-4">
              <button onClick={() => setFlagModal(null)} className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
              <button
                disabled={!flagNote.trim()}
                onClick={() => flagTxn(flagModal.id, flagNote)}
                className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white rounded-xl text-sm font-semibold transition-colors"
              >
                Flag
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
