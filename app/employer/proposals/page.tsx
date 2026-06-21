"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type MainTab = "received" | "sent";
type ReceivedStatus = "new" | "shortlisted" | "accepted" | "rejected";
type SentStatus = "pending" | "accepted" | "declined";

interface ReceivedProposal { id: string; freelancer: string; freelancerInitials: string; freelancerBg: string; freelancerTitle: string; freelancerRating: number; freelancerReviews: number; freelancerLocation: string; jobTitle: string; bidAmount: string; budgetType: string; jobBudget: string; availability: string; submittedOn: string; coverLetterPreview: string; skills: string[]; status: ReceivedStatus; }
interface SentInvitation { id: string; freelancer: string; freelancerInitials: string; freelancerBg: string; freelancerTitle: string; freelancerRating: number; freelancerReviews: number; jobTitle: string; sentOn: string; offeredBudget: string; message: string; status: SentStatus; }

const RECEIVED_TABS: { key: ReceivedStatus; label: string }[] = [{ key: "new", label: "New" }, { key: "shortlisted", label: "Shortlisted" }, { key: "accepted", label: "Accepted" }, { key: "rejected", label: "Rejected" }];
const SENT_TABS: { key: SentStatus; label: string }[] = [{ key: "pending", label: "Awaiting" }, { key: "accepted", label: "Accepted" }, { key: "declined", label: "Declined" }];

const TAG_STYLE: Record<ReceivedStatus | SentStatus, string> = { new: "bg-blue-100 text-blue-700", shortlisted: "bg-amber-100 text-amber-700", accepted: "bg-green-100 text-green-700", rejected: "bg-red-100 text-red-600", pending: "bg-amber-100 text-amber-700", declined: "bg-red-100 text-red-600" };
const TAG_LABEL: Record<ReceivedStatus | SentStatus, string> = { new: "New", shortlisted: "Shortlisted", accepted: "Accepted", rejected: "Rejected", pending: "Awaiting Response", declined: "Declined" };

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`w-3.5 h-3.5 ${i <= Math.floor(rating) ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

function ReceivedTab() {
  const [proposals, setProposals] = useState<ReceivedProposal[]>([]);
  const [counts, setCounts] = useState<Record<ReceivedStatus, number>>({ new: 0, shortlisted: 0, accepted: 0, rejected: 0 });
  const [statusTab, setStatusTab] = useState<ReceivedStatus>("new");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/employer/proposals/received")
      .then((r) => r.json())
      .then((d) => { setProposals(d.data ?? []); setCounts(d.counts ?? counts); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  async function updateStatus(id: string, status: ReceivedStatus) {
    setProposals((prev) => prev.map((p) => p.id === id ? { ...p, status } : p));
    await fetch(`/api/employer/proposals/received/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    }).catch(() => {});
  }

  const filtered = proposals.filter((p) => p.status === statusTab);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {RECEIVED_TABS.map((t) => (
          <button key={t.key} onClick={() => setStatusTab(t.key)}
            className={`p-4 rounded-2xl border text-left transition-all ${statusTab === t.key ? "border-green-300 bg-green-50" : "border-slate-200 bg-white hover:bg-slate-50"}`}>
            <p className={`text-2xl font-extrabold ${statusTab === t.key ? "text-green-700" : "text-slate-800"}`}>{counts[t.key]}</p>
            <p className={`text-xs font-medium mt-0.5 ${statusTab === t.key ? "text-green-600" : "text-slate-500"}`}>{t.label}</p>
          </button>
        ))}
      </div>

      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl overflow-x-auto">
        {RECEIVED_TABS.map((t) => (
          <button key={t.key} onClick={() => setStatusTab(t.key)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${statusTab === t.key ? "bg-white text-green-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
            {t.label}
            {counts[t.key] > 0 && <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full font-bold ${statusTab === t.key ? "bg-green-100 text-green-700" : "bg-slate-200 text-slate-500"}`}>{counts[t.key]}</span>}
          </button>
        ))}
      </div>

      {loading ? <div className="space-y-4">{[...Array(2)].map((_, i) => <Skeleton key={i} className="h-44" />)}</div> : filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
          <p className="font-semibold text-slate-700">No {statusTab} proposals</p>
          <p className="text-sm text-slate-400 mt-1">Proposals will appear here when freelancers apply.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-bold shrink-0 ${p.freelancerBg}`}>{p.freelancerInitials}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-0.5">
                          <h3 className="font-bold text-slate-900 text-base">{p.freelancer}</h3>
                          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${TAG_STYLE[p.status]}`}>{TAG_LABEL[p.status]}</span>
                        </div>
                        <p className="text-sm text-slate-500">{p.freelancerTitle} · {p.freelancerLocation}</p>
                        <div className="flex items-center gap-1.5 mt-1">
                          <StarRating rating={p.freelancerRating} />
                          <span className="text-xs font-semibold text-slate-600">{p.freelancerRating}</span>
                          <span className="text-xs text-slate-400">({p.freelancerReviews} reviews)</span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-lg font-extrabold text-slate-900">{p.bidAmount}</p>
                        <p className="text-xs text-slate-400">{p.budgetType} · Budget: {p.jobBudget}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
                      <span>Applied to: <span className="text-slate-600 font-medium">{p.jobTitle}</span></span>
                      <span>·</span>
                      <span>Available: <span className="text-slate-600 font-medium">{p.availability}</span></span>
                      <span>·</span>
                      <span>Submitted {p.submittedOn}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {(p.skills ?? []).map((s) => <span key={s} className="bg-slate-50 text-slate-600 border border-slate-200 text-xs font-medium px-2.5 py-1 rounded-lg">{s}</span>)}
                    </div>
                  </div>
                </div>

                {expandedId === p.id && (
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Cover Letter</p>
                    <p className="text-sm text-slate-600 leading-relaxed">{p.coverLetterPreview}</p>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-100">
                  <button onClick={() => setExpandedId(expandedId === p.id ? null : p.id)} className="text-xs font-semibold text-slate-500 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-lg transition-colors">
                    {expandedId === p.id ? "Hide" : "View"} Cover Letter
                  </button>
                  <Link href="/employer/messages" className="text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors">Message</Link>
                  {p.status === "new" && (
                    <>
                      <button onClick={() => updateStatus(p.id, "shortlisted")} className="text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-lg transition-colors">Shortlist</button>
                      <button onClick={() => updateStatus(p.id, "accepted")} className="text-xs font-semibold text-white bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-lg transition-colors">Accept</button>
                      <button onClick={() => updateStatus(p.id, "rejected")} className="text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors">Reject</button>
                    </>
                  )}
                  {p.status === "shortlisted" && (
                    <>
                      <button onClick={() => updateStatus(p.id, "accepted")} className="text-xs font-semibold text-white bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-lg transition-colors">Accept</button>
                      <button onClick={() => updateStatus(p.id, "rejected")} className="text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors">Reject</button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SentTab() {
  const [invitations, setInvitations] = useState<SentInvitation[]>([]);
  const [counts, setCounts] = useState<Record<SentStatus, number>>({ pending: 0, accepted: 0, declined: 0 });
  const [statusTab, setStatusTab] = useState<SentStatus>("pending");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/employer/proposals/sent")
      .then((r) => r.json())
      .then((d) => { setInvitations(d.data ?? []); setCounts(d.counts ?? counts); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = invitations.filter((s) => s.status === statusTab);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {SENT_TABS.map((t) => (
          <button key={t.key} onClick={() => setStatusTab(t.key)}
            className={`p-4 rounded-2xl border text-left transition-all ${statusTab === t.key ? "border-green-300 bg-green-50" : "border-slate-200 bg-white hover:bg-slate-50"}`}>
            <p className={`text-2xl font-extrabold ${statusTab === t.key ? "text-green-700" : "text-slate-800"}`}>{counts[t.key]}</p>
            <p className={`text-xs font-medium mt-0.5 ${statusTab === t.key ? "text-green-600" : "text-slate-500"}`}>{t.label}</p>
          </button>
        ))}
      </div>

      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl overflow-x-auto max-w-full">
        {SENT_TABS.map((t) => (
          <button key={t.key} onClick={() => setStatusTab(t.key)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${statusTab === t.key ? "bg-white text-green-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
            {t.label}
            {counts[t.key] > 0 && <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full font-bold ${statusTab === t.key ? "bg-green-100 text-green-700" : "bg-slate-200 text-slate-500"}`}>{counts[t.key]}</span>}
          </button>
        ))}
      </div>

      {loading ? <div className="space-y-4">{[...Array(2)].map((_, i) => <Skeleton key={i} className="h-36" />)}</div> : filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
          <p className="font-semibold text-slate-700">No {statusTab} invitations</p>
          <p className="text-sm text-slate-400 mt-1">Invite freelancers from the <Link href="/freelancers" className="text-green-600 hover:underline">Find Talent</Link> page.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((s) => (
            <div key={s.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-bold shrink-0 ${s.freelancerBg}`}>{s.freelancerInitials}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-0.5">
                          <h3 className="font-bold text-slate-900 text-base">{s.freelancer}</h3>
                          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${TAG_STYLE[s.status]}`}>{TAG_LABEL[s.status]}</span>
                        </div>
                        <p className="text-sm text-slate-500">{s.freelancerTitle}</p>
                        <div className="flex items-center gap-1.5 mt-1">
                          <StarRating rating={s.freelancerRating} />
                          <span className="text-xs font-semibold text-slate-600">{s.freelancerRating}</span>
                          <span className="text-xs text-slate-400">({s.freelancerReviews} reviews)</span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-lg font-extrabold text-slate-900">{s.offeredBudget}</p>
                        <p className="text-xs text-slate-400">Offered budget</p>
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
                      <span>For job: <span className="text-slate-600 font-medium">{s.jobTitle}</span></span>
                      <span>·</span>
                      <span>Sent {s.sentOn}</span>
                    </div>
                  </div>
                </div>

                {expandedId === s.id && (
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Your Invitation Message</p>
                    <p className="text-sm text-slate-600 leading-relaxed">{s.message}</p>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-100">
                  <button onClick={() => setExpandedId(expandedId === s.id ? null : s.id)} className="text-xs font-semibold text-slate-500 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-lg transition-colors">
                    {expandedId === s.id ? "Hide" : "View"} Message
                  </button>
                  {s.status === "pending" && (
                    <>
                      <Link href="/employer/messages" className="text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors">Follow Up</Link>
                      <button onClick={async () => {
                      await fetch(`/api/employer/proposals/sent/${s.id}`, { method: "DELETE" }).catch(() => {});
                      setInvitations((prev) => prev.filter((x) => x.id !== s.id));
                      setCounts((prev) => ({ ...prev, pending: Math.max(0, prev.pending - 1) }));
                    }} className="text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors">Cancel Invite</button>
                    </>
                  )}
                  {s.status === "accepted" && (
                    <Link href="/employer/jobs" className="text-xs font-semibold text-green-600 bg-green-50 hover:bg-green-100 px-3 py-1.5 rounded-lg transition-colors">View Contract →</Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function EmployerProposalsPage() {
  const [mainTab, setMainTab] = useState<MainTab>("received");
  const [newCount, setNewCount] = useState(0);

  useEffect(() => {
    fetch("/api/employer/proposals/received")
      .then((r) => r.json())
      .then((d) => setNewCount(d.counts?.new ?? 0))
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Proposals</h1>
          <p className="text-sm text-slate-500 mt-0.5">Review applications from freelancers and manage your sent invitations</p>
        </div>
        <Link href="/freelancers" className="inline-flex items-center gap-2 bg-green-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
          Invite Freelancer
        </Link>
      </div>

      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl overflow-x-auto max-w-full">
        <button onClick={() => setMainTab("received")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${mainTab === "received" ? "bg-white text-green-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
          Received
          {newCount > 0 && <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${mainTab === "received" ? "bg-green-100 text-green-700" : "bg-slate-200 text-slate-500"}`}>{newCount} new</span>}
        </button>
        <button onClick={() => setMainTab("sent")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${mainTab === "sent" ? "bg-white text-green-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
          Sent Invitations
        </button>
      </div>

      {mainTab === "received" ? <ReceivedTab /> : <SentTab />}
    </div>
  );
}
