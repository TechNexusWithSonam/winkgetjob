"use client";

import { useState, useEffect, useCallback } from "react";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on?: (event: string, cb: (response: { error?: { description?: string } }) => void) => void;
    };
  }
}

interface WalletTransaction {
  id: string;
  type: "recharge" | "debit" | "refund";
  amount: number;
  status: "pending" | "completed" | "failed";
  description: string;
  gateway: string;
  date: string;
}

interface CreateOrderResponse {
  mock?: boolean;
  walletTxnId: string;
  orderId: string;
  amount: number;
  currency: string;
  keyId: string | null;
  prefill?: { name: string; email: string };
  message?: string;
}

const PRESET_AMOUNTS = [500, 1000, 2000, 5000, 10000];

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

function fmtPaise(paise: number) {
  return `₹${(paise / 100).toLocaleString("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}

function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function WalletPage() {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState<WalletTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [showRechargeModal, setShowRechargeModal] = useState(false);
  const [rechargeAmount, setRechargeAmount] = useState("");
  const [rechargeLoading, setRechargeLoading] = useState(false);
  const [rechargeError, setRechargeError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const loadWallet = useCallback(() => {
    setLoading(true);
    fetch("/api/user/wallet")
      .then((r) => r.json())
      .then((data) => {
        if (typeof data.balance === "number") setBalance(data.balance);
        if (Array.isArray(data.transactions)) setTransactions(data.transactions);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadWallet();
    loadRazorpayScript().catch(() => {});
  }, [loadWallet]);

  async function verifyPayment(
    walletTxnId: string,
    payload: Record<string, unknown>,
  ) {
    const res = await fetch("/api/user/wallet/recharge/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ walletTxnId, ...payload }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error?.message || "Payment verification failed.");
    }
    return data;
  }

  function openRazorpayCheckout(order: CreateOrderResponse): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!window.Razorpay || !order.keyId || !order.orderId) {
        reject(new Error("Razorpay checkout is not ready. Please refresh and try again."));
        return;
      }

      const rzp = new window.Razorpay({
        key:         order.keyId,
        amount:      order.amount,
        currency:    order.currency || "INR",
        name:        "WinkGetJob",
        description: "Wallet Recharge",
        order_id:    order.orderId,
        prefill:     order.prefill,
        theme:       { color: "#16a34a" },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const verified = await verifyPayment(order.walletTxnId, {
              razorpay_order_id:   response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature:  response.razorpay_signature,
            });
            setBalance(verified.balance);
            setSuccessMsg(`Wallet recharged with ${fmtPaise(verified.amount)}.`);
            setRechargeAmount("");
            loadWallet();
            resolve();
          } catch (e) {
            reject(e);
          }
        },
        modal: {
          ondismiss: () => reject(new Error("Payment cancelled.")),
        },
      });

      rzp.on?.("payment.failed", (response: { error?: { description?: string } }) => {
        reject(new Error(response.error?.description || "Payment failed."));
      });

      rzp.open();
    });
  }

  async function handleRecharge() {
    const amountInr = Number(rechargeAmount);
    if (!amountInr || amountInr < 100 || amountInr > 50000) {
      setRechargeError("Enter an amount between ₹100 and ₹50,000.");
      return;
    }

    setRechargeLoading(true);
    setRechargeError(null);

    try {
      const orderRes = await fetch("/api/user/wallet/recharge/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: amountInr }),
      });
      const order: CreateOrderResponse = await orderRes.json();
      if (!orderRes.ok) {
        const err = order as { error?: { message?: string }; message?: string };
        throw new Error(err.error?.message || err.message || "Could not create order.");
      }

      if (order.mock) {
        throw new Error("Payment gateway is in demo mode. Restart the backend server after adding Razorpay keys.");
      }

      if (!order.keyId || !order.orderId) {
        throw new Error("Invalid payment order. Please try again.");
      }

      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        throw new Error("Could not load Razorpay checkout. Check your internet connection and try again.");
      }

      // Close our modal so it does not sit above the Razorpay popup
      setShowRechargeModal(false);
      setRechargeLoading(false);

      await openRazorpayCheckout(order);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Recharge failed.";
      setRechargeError(msg);
      setShowRechargeModal(true);
    } finally {
      setRechargeLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Wallet</h1>
          <p className="text-sm text-gray-500 mt-0.5">Recharge your wallet and pay for platform services securely</p>
        </div>
        <button
          type="button"
          onClick={() => { setShowRechargeModal(true); setRechargeError(null); }}
          className="inline-flex items-center gap-2 bg-green-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors"
        >
          + Recharge Wallet
        </button>
      </div>

      {successMsg && (
        <div className="bg-green-50 border border-green-200 text-green-800 text-sm font-medium px-4 py-3 rounded-xl flex items-center justify-between gap-3">
          <span>{successMsg}</span>
          <button type="button" onClick={() => setSuccessMsg(null)} className="text-green-600 hover:text-green-800 shrink-0">✕</button>
        </div>
      )}

      {/* Balance card */}
      <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl p-6 sm:p-8 text-white shadow-lg shadow-green-200">
        {loading ? (
          <Skeleton className="h-24 bg-white/20" />
        ) : (
          <>
            <p className="text-sm font-medium text-green-100">Available Balance</p>
            <p className="text-4xl sm:text-5xl font-extrabold mt-2 tracking-tight">{fmtPaise(balance)}</p>
            <p className="text-xs text-green-100 mt-3">Use wallet balance for subscriptions, boosts, and platform fees</p>
          </>
        )}
      </div>

      {/* Quick recharge */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6">
        <h2 className="font-bold text-gray-900 mb-1">Quick Recharge</h2>
        <p className="text-sm text-gray-400 mb-4">Select a preset amount or enter a custom value</p>
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {PRESET_AMOUNTS.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => { setRechargeAmount(String(amt)); setShowRechargeModal(true); setRechargeError(null); }}
              className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:border-green-300 hover:bg-green-50 hover:text-green-700 transition-colors"
            >
              ₹{amt.toLocaleString("en-IN")}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h2 className="font-bold text-gray-900">Wallet Transactions</h2>
        </div>
        {loading ? (
          <div className="p-5 space-y-3">
            {[1, 2, 3].map((i) => <Skeleton key={i} className="h-14" />)}
          </div>
        ) : transactions.length === 0 ? (
          <div className="p-10 text-center">
            <div className="text-4xl mb-3">👛</div>
            <p className="text-gray-500 text-sm">No wallet transactions yet. Recharge to get started.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {transactions.map((txn) => {
              const isCredit = txn.type === "recharge" || txn.type === "refund";
              const statusColor =
                txn.status === "completed" ? "bg-green-100 text-green-700"
                : txn.status === "pending" ? "bg-amber-100 text-amber-700"
                : "bg-red-100 text-red-700";
              return (
                <div key={txn.id} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50/50 transition-colors">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 ${isCredit ? "bg-green-50" : "bg-red-50"}`}>
                    {isCredit ? "↓" : "↑"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{txn.description}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {new Date(txn.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      {txn.gateway ? ` · ${txn.gateway}` : ""}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className={`text-sm font-bold ${isCredit ? "text-green-600" : "text-red-600"}`}>
                      {isCredit ? "+" : "-"}{fmtPaise(txn.amount)}
                    </p>
                    <span className={`inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${statusColor}`}>
                      {txn.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Recharge modal */}
      {showRechargeModal && (
        <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => !rechargeLoading && setShowRechargeModal(false)} />
          <div className="relative bg-white w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl shadow-xl p-5 sm:p-6 z-10">
            <h3 className="text-lg font-bold text-gray-900">Recharge Wallet</h3>
            <p className="text-sm text-gray-500 mt-1">Pay securely via Razorpay (UPI, cards, netbanking)</p>

            <label className="block mt-5 text-sm font-semibold text-gray-700">Amount (INR)</label>
            <div className="relative mt-2">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-medium">₹</span>
              <input
                type="number"
                min={100}
                max={50000}
                value={rechargeAmount}
                onChange={(e) => setRechargeAmount(e.target.value)}
                placeholder="e.g. 1000"
                className="w-full pl-8 pr-4 py-3 rounded-xl border border-gray-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400"
              />
            </div>
            <p className="text-xs text-gray-400 mt-2">Minimum ₹100 · Maximum ₹50,000</p>

            {rechargeError && (
              <p className="mt-3 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{rechargeError}</p>
            )}

            <div className="flex gap-3 mt-6">
              <button
                type="button"
                disabled={rechargeLoading}
                onClick={() => setShowRechargeModal(false)}
                className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={rechargeLoading}
                onClick={handleRecharge}
                className="flex-1 py-3 rounded-xl bg-green-600 text-white text-sm font-bold hover:bg-green-700 disabled:opacity-60 transition-colors"
              >
                {rechargeLoading ? "Processing…" : "Pay with Razorpay"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
