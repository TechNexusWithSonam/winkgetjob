"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Tab = "pending" | "accepted" | "rejected";

interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  postingType?: "job" | "task";
  clientName: string;
  clientInitials: string;
  clientBg: string;
  bidAmount: string;
  budgetType: string;
  jobBudget: string;
  availability: string;
  competingBids: number;
  coverLetterPreview: string;
  submittedOn: string;
  deadline: string;
  status: Tab;
  tagLabel: string;
  tag: string;
}

interface Counts { pending: number; accepted: number; rejected: number; }

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

const TAB_LABELS: Record<Tab, string> = { pending: "Pending", accepted: "Accepted", rejected: "Not Selected" };

export default function ApplicationsPage() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("pending");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [counts, setCounts] = useState<Counts>({ pending: 0, accepted: 0, rejected: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/user/applications?status=${tab}&limit=50`)
      .then((r) => r.json())
      .then((d) => {
        setApplications(d.data ?? []);
        setCounts(d.counts ?? { pending: 0, accepted: 0, rejected: 0 });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [tab]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Applications</h1>
          <p className="text-sm text-gray-500 mt-0.5">Jobs you have applied to on WinkGetJob</p>
        </div>
        <Link href="/jobs" className="inline-flex items-center gap-2 bg-green-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors">
          Browse Jobs
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {(["pending", "accepted", "rejected"] as Tab[]).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`p-4 rounded-2xl border text-left transition-all ${tab === t ? "border-green-300 bg-green-50" : "border-gray-100 bg-white hover:bg-gray-50"}`}>
            <p className={`text-2xl font-extrabold ${tab === t ? "text-green-700" : "text-gray-800"}`}>{loading ? "—" : counts[t]}</p>
            <p className={`text-xs font-medium mt-0.5 ${tab === t ? "text-green-600" : "text-gray-500"}`}>{TAB_LABELS[t]}</p>
          </button>
        ))}
      </div>

      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl overflow-x-auto">
        {(["pending", "accepted", "rejected"] as Tab[]).map((t) => (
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
      ) : applications.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <p className="text-4xl mb-3">📋</p>
          <p className="font-semibold text-gray-700">No {TAB_LABELS[tab].toLowerCase()} applications</p>
          {tab === "pending" && (
            <Link href="/jobs" className="inline-block mt-4 text-sm font-semibold text-green-600 hover:text-green-700">Find jobs to apply →</Link>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((a) => {
            const expanded = expandedId === a.id;
            const jobUrl = a.jobId ? `/jobs/${a.jobId}` : null;
            return (
              <div
                key={a.id}
                role={jobUrl ? "link" : undefined}
                tabIndex={jobUrl ? 0 : undefined}
                onClick={jobUrl ? () => router.push(jobUrl) : undefined}
                onKeyDown={jobUrl ? (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    router.push(jobUrl);
                  }
                } : undefined}
                className={`bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden ${jobUrl ? "cursor-pointer hover:border-green-200 hover:shadow-md transition-all" : ""}`}
              >
                <div className="p-5">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1 min-w-0">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${a.clientBg}`}>{a.clientInitials}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full shadow-sm ${a.postingType === "task" ? "bg-purple-600 text-white" : "bg-blue-600 text-white"}`}>
                            {a.postingType === "task" ? "TASK" : "JOB"}
                          </span>
                          <h3 className="font-bold text-gray-900 text-base leading-snug">{a.jobTitle}</h3>
                          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${a.tag}`}>{a.tagLabel}</span>
                        </div>
                        <p className="text-sm text-gray-500 mb-2">{a.clientName}</p>
                        <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                          <span>Job budget: <span className="text-gray-600 font-medium">{a.jobBudget}</span></span>
                          <span>·</span>
                          <span>Your rate: <span className="text-green-600 font-semibold">{a.bidAmount}</span></span>
                          <span>·</span>
                          <span>Availability: {a.availability}</span>
                          <span>·</span>
                          <span>Submitted {a.submittedOn}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedId(expanded ? null : a.id);
                      }}
                        className="text-xs font-semibold text-gray-500 bg-gray-50 hover:bg-gray-100 px-3 py-1.5 rounded-lg"
                    >
                        {expanded ? "Hide" : "View"} Letter
                      </button>
                      <Link href={`/dashboard/applications/${a.id}`}
                        className="text-xs font-semibold text-green-600 bg-green-50 hover:bg-green-100 px-3 py-1.5 rounded-lg transition-colors">
                        Details →
                      </Link>
                    </div>
                  </div>
                  {expanded && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Cover Letter</p>
                      <p className="text-sm text-gray-600 leading-relaxed">{a.coverLetterPreview}</p>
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
