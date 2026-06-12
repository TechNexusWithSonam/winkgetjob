"use client";

import { useState, useEffect } from "react";

type Period = "week" | "month" | "year";

interface Summary { totalEarned: number; thisMonth: number; availableBalance: number; inEscrow: number; }
interface ChartPoint { period: string; amount: number; }
interface Transaction { id: string; ref: string; type: "credit" | "withdrawal" | "fee"; label: string; client: string; amount: string; amountRaw: number; date: string; status: string; statusColor: string; }

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

function fmt(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}

export default function EarningsPage() {
  const [period, setPeriod] = useState<Period>("month");
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [withdrawLoading, setWithdrawLoading] = useState(false);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [chart, setChart] = useState<ChartPoint[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/user/earnings").then((r) => r.json()),
      fetch("/api/user/earnings/transactions").then((r) => r.json()),
    ])
      .then(([earn, txns]) => {
        setSummary(earn.summary ?? null);
        setChart(earn.chart ?? []);
        setTransactions(txns.data ?? []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const maxAmount = chart.length ? Math.max(...chart.map((d) => d.amount)) : 1;

  const SUMMARY_CARDS = summary ? [
    { label: "Total Earned", value: fmt(summary.totalEarned), sub: "All time", icon: "💰", bg: "bg-green-50", iconBg: "bg-green-100", text: "text-green-700" },
    { label: "This Month", value: fmt(summary.thisMonth), sub: "Current month", icon: "📅", bg: "bg-blue-50", iconBg: "bg-blue-100", text: "text-blue-700" },
    { label: "Available Balance", value: fmt(summary.availableBalance), sub: "Ready to withdraw", icon: "🏦", bg: "bg-emerald-50", iconBg: "bg-emerald-100", text: "text-emerald-700" },
    { label: "In Escrow", value: fmt(summary.inEscrow), sub: "From active jobs", icon: "🔒", bg: "bg-amber-50", iconBg: "bg-amber-100", text: "text-amber-700" },
  ] : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Earnings</h1>
          <p className="text-sm text-gray-500 mt-0.5">Track your income, withdrawals, and payment history</p>
        </div>
        <button onClick={() => setShowWithdrawModal(true)}
          className="inline-flex items-center gap-2 bg-green-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors">
          💸 Withdraw Funds
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {loading ? [...Array(4)].map((_, i) => <Skeleton key={i} className="h-28" />) :
          SUMMARY_CARDS.map(({ label, value, sub, icon, bg, iconBg, text }) => (
            <div key={label} className={`${bg} rounded-2xl p-5 border border-transparent`}>
              <div className={`w-10 h-10 ${iconBg} rounded-xl flex items-center justify-center text-xl mb-3`}>{icon}</div>
              <p className={`text-2xl font-extrabold ${text}`}>{value}</p>
              <p className="text-sm font-semibold text-gray-700 mt-1">{label}</p>
              <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
            </div>
          ))
        }
      </div>

      {/* Chart */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div>
            <h2 className="font-bold text-gray-900">Earnings Overview</h2>
            <p className="text-sm text-gray-400 mt-0.5">Monthly earnings for the last {chart.length} months</p>
          </div>
          <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
            {(["week", "month", "year"] as Period[]).map((p) => (
              <button key={p} onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${period === p ? "bg-white text-green-600 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
                {p}
              </button>
            ))}
          </div>
        </div>
        {loading ? <Skeleton className="h-40" /> : (
          <div className="flex items-end gap-3 h-40">
            {chart.map(({ period: p, amount }) => (
              <div key={p} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-xs text-gray-500 font-medium">₹{(amount / 1000).toFixed(0)}K</span>
                <div className="w-full relative group">
                  <div className="w-full bg-green-500 rounded-t-lg hover:bg-green-600 transition-colors cursor-default"
                    style={{ height: `${(amount / maxAmount) * 100}px` }} />
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-gray-900 text-white text-xs px-2 py-1 rounded-lg whitespace-nowrap">
                    ₹{amount.toLocaleString("en-IN")}
                  </div>
                </div>
                <span className="text-xs text-gray-400">{p}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Transactions */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-bold text-gray-900">Transaction History</h2>
          <button className="text-xs font-semibold text-green-600 hover:underline">Download CSV</button>
        </div>
        {loading ? (
          <div className="p-4 space-y-3">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-14" />)}</div>
        ) : (
          <div className="divide-y divide-gray-50">
            {transactions.map((txn) => (
              <div key={txn.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 px-4 sm:px-5 py-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm shrink-0 ${txn.type === "credit" ? "bg-green-50 text-green-600" : txn.type === "withdrawal" ? "bg-blue-50 text-blue-600" : "bg-gray-50 text-gray-500"}`}>
                    {txn.type === "credit" ? "↓" : txn.type === "withdrawal" ? "↑" : "%"}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">{txn.label}</p>
                    <p className="text-xs text-gray-400 truncate">{txn.client} · {txn.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${txn.statusColor}`}>{txn.status}</span>
                  <span className={`text-sm font-extrabold ${txn.type === "credit" ? "text-green-600" : "text-gray-700"}`}>{txn.amount}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showWithdrawModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-1">Withdraw Funds</h3>
            <p className="text-sm text-gray-500 mb-6">Available balance: <span className="font-semibold text-green-600">{summary ? fmt(summary.availableBalance) : "—"}</span></p>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Amount (₹)</label>
                <input type="number" value={withdrawAmount} onChange={(e) => setWithdrawAmount(e.target.value)} placeholder="Enter amount"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Bank Account</label>
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 bg-gray-50">
                  <span className="text-gray-400">🏦</span>
                  <div>
                    <p className="text-sm font-medium text-gray-800">ICICI Bank ****4321</p>
                    <p className="text-xs text-gray-400">Primary account</p>
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-400">Withdrawals are processed within 1–2 business days.</p>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowWithdrawModal(false)} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">Cancel</button>
              <button onClick={async () => {
                if (!withdrawAmount || Number(withdrawAmount) <= 0) return;
                setWithdrawLoading(true);
                const res = await fetch("/api/user/earnings/withdraw", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ amount: Number(withdrawAmount) }),
                }).then((r) => r.json()).catch(() => ({ success: false }));
                setWithdrawLoading(false);
                if (res.success) {
                  setSummary((prev) => prev ? { ...prev, availableBalance: res.availableBalance } : prev);
                  setTransactions((prev) => [res.transaction, ...prev]);
                  setShowWithdrawModal(false);
                  setWithdrawAmount("");
                }
              }} disabled={withdrawLoading || !withdrawAmount} className="flex-1 py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 disabled:opacity-50 transition">{withdrawLoading ? "Processing…" : "Confirm Withdrawal"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
