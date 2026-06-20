"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type Tab = "pending" | "accepted" | "rejected" | "withdrawn";

interface Proposal {
  id: string;
  jobTitle: string;
  clientName: string;
  clientInitials: string;
  clientBg: string;
  bidAmount: string;
  budgetType: string;
  jobBudget: string;
  competingBids: number;
  coverLetterPreview: string;
  submittedOn: string;
  deadline: string;
  status: Tab;
  tagLabel: string;
  tag: string;
}

interface Counts { pending: number; accepted: number; rejected: number; withdrawn: number; }

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

const TAB_LABELS: Record<Tab, string> = { pending: "Pending", accepted: "Accepted", rejected: "Not Selected", withdrawn: "Withdrawn" };

export default function ProposalsPage() {
  const [tab, setTab] = useState<Tab>("pending");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [counts, setCounts] = useState<Counts>({ pending: 0, accepted: 0, rejected: 0, withdrawn: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/user/proposals")
      .then((r) => r.json())
      .then((d) => {
        setProposals(d.data ?? []);
        setCounts(d.counts ?? { pending: 0, accepted: 0, rejected: 0, withdrawn: 0 });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = proposals.filter((p) => p.status === tab);

  function handleWithdraw(id: string) {
    fetch(`/api/user/proposals/${id}`, { method: "DELETE" })
      .then((r) => r.json())
      .then(() => {
        setProposals((prev) => prev.map((p) => p.id === id ? { ...p, status: "withdrawn" as Tab, tagLabel: "Withdrawn", tag: "bg-gray-100 text-gray-500" } : p));
        setCounts((prev) => ({ ...prev, pending: Math.max(0, prev.pending - 1), withdrawn: prev.withdrawn + 1 }));
      })
      .catch(() => {});
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Proposals</h1>
          <p className="text-sm text-gray-500 mt-0.5">Hire requests from employers and direct invitations</p>
        </div>
        <Link href="/freelancers" className="inline-flex items-center gap-2 border border-gray-200 text-gray-700 text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-gray-50 transition-colors">Browse Employers</Link>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {(["pending", "accepted", "rejected", "withdrawn"] as Tab[]).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`p-4 rounded-2xl border text-left transition-all ${tab === t ? "border-green-300 bg-green-50" : "border-gray-100 bg-white hover:bg-gray-50"}`}>
            <p className={`text-2xl font-extrabold ${tab === t ? "text-green-700" : "text-gray-800"}`}>{loading ? "—" : counts[t]}</p>
            <p className={`text-xs font-medium mt-0.5 ${tab === t ? "text-green-600" : "text-gray-500"}`}>{TAB_LABELS[t]}</p>
          </button>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl overflow-x-auto">
        {(["pending", "accepted", "rejected", "withdrawn"] as Tab[]).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${tab === t ? "bg-white text-green-600 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
            {TAB_LABELS[t]}
            {counts[t] > 0 && (
              <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full font-bold ${tab === t ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-500"}`}>{counts[t]}</span>
            )}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-4">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-28" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <p className="text-4xl mb-3">📄</p>
          <p className="font-semibold text-gray-700">No {TAB_LABELS[tab].toLowerCase()} proposals</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((p) => {
            const expanded = expandedId === p.id;
            return (
              <div key={p.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-5">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1 min-w-0">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${p.clientBg}`}>{p.clientInitials}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="font-bold text-gray-900 text-base leading-snug">{p.jobTitle}</h3>
                          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${p.tag}`}>{p.tagLabel}</span>
                        </div>
                        <p className="text-sm text-gray-500 mb-2">{p.clientName}</p>
                        <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                          <span>Job budget: <span className="text-gray-600 font-medium">{p.jobBudget}</span></span>
                          <span>·</span>
                          <span>Your bid: <span className="text-green-600 font-semibold">{p.bidAmount}</span></span>
                          <span>·</span>
                          <span>{p.competingBids} competing bids</span>
                          <span>·</span>
                          <span>Submitted {p.submittedOn}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Link href={`/dashboard/proposals/${p.id}`}
                        className="text-xs font-semibold text-violet-600 bg-violet-50 hover:bg-violet-100 px-3 py-1.5 rounded-lg transition-colors">
                        View Details
                      </Link>
                      <button onClick={() => setExpandedId(expanded ? null : p.id)}
                        className="text-xs font-semibold text-gray-500 bg-gray-50 hover:bg-gray-100 px-3 py-1.5 rounded-lg transition-colors">
                        {expanded ? "Hide" : "View"} Letter
                      </button>
                      {p.status === "pending" && (
                        <button onClick={() => handleWithdraw(p.id)}
                          className="text-xs font-semibold text-red-500 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors">
                          {p.tagLabel === "Hire Request" ? "Decline" : "Withdraw"}
                        </button>
                      )}
                      {p.status === "accepted" && (
                        <Link href="/dashboard/jobs" className="text-xs font-semibold text-green-600 bg-green-50 hover:bg-green-100 px-3 py-1.5 rounded-lg transition-colors">Go to Job →</Link>
                      )}
                    </div>
                  </div>
                  {expanded && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Cover Letter</p>
                      <p className="text-sm text-gray-600 leading-relaxed">{p.coverLetterPreview}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
