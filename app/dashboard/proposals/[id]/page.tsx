"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

type ProposalStatus = "pending" | "accepted" | "rejected" | "withdrawn";

interface Proposal {
  id: string;
  jobTitle: string;
  jobId: string;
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
  status: ProposalStatus;
  tagLabel: string;
  tag: string;
}

const STATUS_CONFIG: Record<ProposalStatus, { label: string; bg: string; icon: string }> = {
  pending:   { label: "Under Review",  bg: "bg-amber-100 text-amber-700",  icon: "⏳" },
  accepted:  { label: "Accepted",      bg: "bg-green-100 text-green-700",  icon: "✅" },
  rejected:  { label: "Not Selected",  bg: "bg-red-100 text-red-600",      icon: "❌" },
  withdrawn: { label: "Withdrawn",     bg: "bg-gray-100 text-gray-500",    icon: "↩️" },
};

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between py-3 border-b border-gray-50 last:border-0 gap-4">
      <span className="text-xs font-bold text-gray-400 uppercase tracking-wide shrink-0">{label}</span>
      <span className="text-sm font-semibold text-gray-800 text-right">{value}</span>
    </div>
  );
}

export default function ProposalDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [proposal, setProposal] = useState<Proposal | null>(null);
  const [loading, setLoading] = useState(true);
  const [withdrawing, setWithdrawing] = useState(false);
  const [withdrawn, setWithdrawn] = useState(false);

  useEffect(() => {
    fetch(`/api/user/proposals/${id}`)
      .then((r) => r.ok ? r.json() : null)
      .then((d) => setProposal(d))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  async function handleWithdraw() {
    if (!proposal) return;
    setWithdrawing(true);
    await fetch(`/api/user/proposals/${id}`, { method: "DELETE" }).catch(() => {});
    setWithdrawn(true);
    setWithdrawing(false);
    setProposal((p) => p ? { ...p, status: "withdrawn", tagLabel: "Withdrawn", tag: "bg-gray-100 text-gray-500" } : p);
  }

  if (loading) {
    return (
      <div className="max-w-2xl space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-48" />
        <Skeleton className="h-32" />
        <Skeleton className="h-40" />
      </div>
    );
  }

  if (!proposal) {
    return (
      <div className="max-w-2xl bg-white rounded-2xl border border-gray-100 py-20 text-center">
        <p className="text-4xl mb-3">📭</p>
        <p className="font-semibold text-gray-700">Proposal not found</p>
        <Link href="/dashboard/proposals" className="mt-4 inline-block text-sm font-semibold text-green-600 hover:underline">
          ← Back to Proposals
        </Link>
      </div>
    );
  }

  const status = STATUS_CONFIG[proposal.status];

  return (
    <div className="max-w-2xl space-y-5">
      {/* Back + header */}
      <div className="flex items-center gap-3">
        <button onClick={() => router.back()} className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div>
          <h1 className="text-xl font-extrabold text-gray-900">Proposal Details</h1>
          <p className="text-xs text-gray-400 mt-0.5">Submitted {proposal.submittedOn}</p>
        </div>
      </div>

      {/* Status banner */}
      <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl border ${
        proposal.status === "accepted" ? "bg-green-50 border-green-200" :
        proposal.status === "rejected" ? "bg-red-50 border-red-200" :
        proposal.status === "withdrawn" ? "bg-gray-50 border-gray-200" :
        "bg-amber-50 border-amber-200"
      }`}>
        <span className="text-2xl">{status.icon}</span>
        <div>
          <p className={`text-sm font-bold ${
            proposal.status === "accepted" ? "text-green-700" :
            proposal.status === "rejected" ? "text-red-700" :
            proposal.status === "withdrawn" ? "text-gray-600" :
            "text-amber-700"
          }`}>{status.label}</p>
          <p className="text-xs text-gray-500 mt-0.5">
            {proposal.status === "pending"   && "Your proposal is being reviewed by the employer."}
            {proposal.status === "accepted"  && "Congratulations! Your proposal was accepted."}
            {proposal.status === "rejected"  && "The employer selected a different candidate."}
            {proposal.status === "withdrawn" && "You withdrew this proposal."}
          </p>
        </div>
        {proposal.status === "accepted" && (
          <Link href="/dashboard/jobs" className="ml-auto text-xs font-bold text-green-700 bg-green-100 hover:bg-green-200 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap">
            View Job →
          </Link>
        )}
      </div>

      {/* Job card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 ${proposal.clientBg}`}>
            {proposal.clientInitials}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-bold text-gray-900 text-base leading-snug">{proposal.jobTitle}</h2>
            <p className="text-sm text-gray-500 mt-1">{proposal.clientName}</p>
            <div className="flex flex-wrap gap-3 mt-3 text-xs">
              <span className="bg-gray-100 text-gray-600 font-medium px-2.5 py-1 rounded-lg">Budget: {proposal.jobBudget}</span>
              <span className="bg-gray-100 text-gray-600 font-medium px-2.5 py-1 rounded-lg">{proposal.budgetType}</span>
              <span className="bg-gray-100 text-gray-600 font-medium px-2.5 py-1 rounded-lg">{proposal.competingBids} bids</span>
            </div>
          </div>
        </div>
      </div>

      {/* Proposal info */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-50">
          <h3 className="font-bold text-gray-900">Your Bid</h3>
        </div>
        <div className="px-5 py-2">
          <InfoRow label="Bid Amount"    value={<span className="text-green-700">{proposal.bidAmount}</span>} />
          <InfoRow label="Budget Type"   value={proposal.budgetType} />
          <InfoRow label="Submitted On"  value={proposal.submittedOn} />
          <InfoRow label="Job Deadline"  value={proposal.deadline !== "—" ? proposal.deadline : "Not specified"} />
          <InfoRow label="Competing Bids" value={`${proposal.competingBids} proposals`} />
          <InfoRow label="Status"        value={
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${proposal.tag}`}>{proposal.tagLabel}</span>
          } />
        </div>
      </div>

      {/* Cover letter */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-50">
          <h3 className="font-bold text-gray-900">Cover Letter</h3>
        </div>
        <div className="px-5 py-4">
          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{proposal.coverLetterPreview}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pb-6">
        <Link href="/dashboard/proposals" className="flex-1 text-center text-sm font-semibold text-gray-600 border border-gray-200 py-2.5 rounded-xl hover:bg-gray-50 transition-colors">
          ← All Proposals
        </Link>
        {proposal.status === "accepted" && (
          <Link href="/dashboard/jobs" className="flex-1 text-center text-sm font-bold bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-xl transition-colors">
            Go to Job
          </Link>
        )}
        {proposal.status === "pending" && !withdrawn && (
          <button onClick={handleWithdraw} disabled={withdrawing}
            className="flex-1 text-sm font-semibold text-red-600 border border-red-200 bg-red-50 hover:bg-red-100 py-2.5 rounded-xl transition-colors disabled:opacity-60">
            {withdrawing ? "Withdrawing…" : "Withdraw Proposal"}
          </button>
        )}
        {(proposal.status === "rejected" || proposal.status === "withdrawn") && (
          <Link href="/jobs" className="flex-1 text-center text-sm font-bold bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-xl transition-colors">
            Browse New Jobs
          </Link>
        )}
      </div>
    </div>
  );
}
