"use client";

import { useState } from "react";

type Period = "week" | "month" | "year";

const SUMMARY = [
  { label: "Total Earned", value: "₹1,24,500", sub: "All time", icon: "💰", bg: "bg-green-50", iconBg: "bg-green-100", text: "text-green-700" },
  { label: "This Month", value: "₹18,000", sub: "+₹6,000 vs last month", icon: "📅", bg: "bg-blue-50", iconBg: "bg-blue-100", text: "text-blue-700" },
  { label: "Available Balance", value: "₹12,400", sub: "Ready to withdraw", icon: "🏦", bg: "bg-emerald-50", iconBg: "bg-emerald-100", text: "text-emerald-700" },
  { label: "In Escrow", value: "₹45,000", sub: "From 2 active jobs", icon: "🔒", bg: "bg-amber-50", iconBg: "bg-amber-100", text: "text-amber-700" },
];

const MONTHLY_DATA = [
  { month: "Nov", amount: 8500, height: 34 },
  { month: "Dec", amount: 14000, height: 56 },
  { month: "Jan", amount: 11000, height: 44 },
  { month: "Feb", amount: 22000, height: 88 },
  { month: "Mar", amount: 19500, height: 78 },
  { month: "Apr", amount: 18000, height: 72 },
];

const TRANSACTIONS = [
  { id: "TXN-001", type: "credit", label: "Payment released — React Dashboard", client: "TechVentures Pvt. Ltd.", amount: "+₹22,500", date: "Apr 28, 2026", status: "Completed", statusColor: "bg-green-100 text-green-700" },
  { id: "TXN-002", type: "withdrawal", label: "Bank withdrawal", client: "ICICI Bank ****4321", amount: "−₹20,000", date: "Apr 25, 2026", status: "Processed", statusColor: "bg-blue-100 text-blue-700" },
  { id: "TXN-003", type: "credit", label: "Milestone payment — API Project", client: "StartupLab India", amount: "+₹9,500", date: "Apr 20, 2026", status: "Completed", statusColor: "bg-green-100 text-green-700" },
  { id: "TXN-004", type: "fee", label: "Platform service fee", client: "WinkGetJob", amount: "−₹950", date: "Apr 20, 2026", status: "Deducted", statusColor: "bg-gray-100 text-gray-500" },
  { id: "TXN-005", type: "credit", label: "Payment released — Portfolio Site", client: "Arun Mehta", amount: "+₹12,000", date: "Apr 12, 2026", status: "Completed", statusColor: "bg-green-100 text-green-700" },
  { id: "TXN-006", type: "credit", label: "Hourly payment — SaaS UI Design", client: "CloudSoft Solutions", amount: "+₹8,400", date: "Apr 7, 2026", status: "Completed", statusColor: "bg-green-100 text-green-700" },
  { id: "TXN-007", type: "withdrawal", label: "Bank withdrawal", client: "ICICI Bank ****4321", amount: "−₹15,000", date: "Mar 30, 2026", status: "Processed", statusColor: "bg-blue-100 text-blue-700" },
  { id: "TXN-008", type: "credit", label: "Milestone 2 — Data Dashboard", client: "FinAnalytics Co.", amount: "+₹27,500", date: "Mar 22, 2026", status: "Completed", statusColor: "bg-green-100 text-green-700" },
];

export default function EarningsPage() {
  const [period, setPeriod] = useState<Period>("month");
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState("");

  const maxAmount = Math.max(...MONTHLY_DATA.map((d) => d.amount));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Earnings</h1>
          <p className="text-sm text-gray-500 mt-0.5">Track your income, withdrawals, and payment history</p>
        </div>
        <button
          onClick={() => setShowWithdrawModal(true)}
          className="inline-flex items-center gap-2 bg-green-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors"
        >
          💸 Withdraw Funds
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {SUMMARY.map(({ label, value, sub, icon, bg, iconBg, text }) => (
          <div key={label} className={`${bg} rounded-2xl p-5 border border-transparent`}>
            <div className={`w-10 h-10 ${iconBg} rounded-xl flex items-center justify-center text-xl mb-3`}>
              {icon}
            </div>
            <p className={`text-2xl font-extrabold ${text}`}>{value}</p>
            <p className="text-sm font-semibold text-gray-700 mt-1">{label}</p>
            <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-bold text-gray-900">Earnings Overview</h2>
            <p className="text-sm text-gray-400 mt-0.5">Monthly earnings for the last 6 months</p>
          </div>
          <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
            {(["week", "month", "year"] as Period[]).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${period === p ? "bg-white text-green-600 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Bar chart */}
        <div className="flex items-end gap-3 h-40">
          {MONTHLY_DATA.map(({ month, amount, height }) => (
            <div key={month} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-xs text-gray-500 font-medium">₹{(amount / 1000).toFixed(0)}K</span>
              <div className="w-full relative group">
                <div
                  className="w-full bg-green-500 rounded-t-lg hover:bg-green-600 transition-colors cursor-default"
                  style={{ height: `${(amount / maxAmount) * 100}px` }}
                />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-gray-900 text-white text-xs px-2 py-1 rounded-lg whitespace-nowrap">
                  ₹{amount.toLocaleString("en-IN")}
                </div>
              </div>
              <span className="text-xs text-gray-400">{month}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Transaction history */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-bold text-gray-900">Transaction History</h2>
          <button className="text-xs font-semibold text-green-600 hover:underline">Download CSV</button>
        </div>
        <div className="divide-y divide-gray-50">
          {TRANSACTIONS.map((txn) => (
            <div key={txn.id} className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm shrink-0 ${
                  txn.type === "credit" ? "bg-green-50 text-green-600" :
                  txn.type === "withdrawal" ? "bg-blue-50 text-blue-600" :
                  "bg-gray-50 text-gray-500"
                }`}>
                  {txn.type === "credit" ? "↓" : txn.type === "withdrawal" ? "↑" : "%"}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{txn.label}</p>
                  <p className="text-xs text-gray-400 truncate">{txn.client} · {txn.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${txn.statusColor}`}>{txn.status}</span>
                <span className={`text-sm font-extrabold ${txn.type === "credit" ? "text-green-600" : "text-gray-700"}`}>
                  {txn.amount}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Withdraw modal */}
      {showWithdrawModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-1">Withdraw Funds</h3>
            <p className="text-sm text-gray-500 mb-6">Available balance: <span className="font-semibold text-green-600">₹12,400</span></p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Amount (₹)</label>
                <input
                  type="number" value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Bank Account</label>
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 bg-gray-50">
                  <span className="text-gray-400">🏦</span>
                  <div>
                    <p className="text-sm font-medium text-gray-800">ICICI Bank ****4321</p>
                    <p className="text-xs text-gray-400">Rahul Sharma</p>
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-400">Withdrawals are processed within 1–2 business days.</p>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowWithdrawModal(false)}
                className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowWithdrawModal(false)}
                className="flex-1 py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition"
              >
                Confirm Withdrawal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
