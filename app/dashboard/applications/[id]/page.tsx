"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

type Status = "pending" | "accepted" | "rejected";

interface TimelineEvent { label: string; date: string; done: boolean; }
interface Client { name: string; initials: string; color: string; rating: number; totalHires: number; memberSince: string; location: string; }

interface ApplicationDetail {
  id: string;
  status: Status;
  jobTitle: string;
  jobId: string;
  jobDescription: string;
  jobBudget: string;
  budgetType: string;
  jobSkills: string[];
  jobLocation: string;
  jobPostedOn: string;
  deadline: string;
  client: Client;
  bidAmount: string;
  availability: string;
  coverLetter: string;
  submittedOn: string;
  competingBids: number;
  timeline: TimelineEvent[];
  acceptedMessage?: string;
  rejectionReason?: string;
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

const STATUS_CONFIG: Record<Status, { label: string; badge: string; icon: string }> = {
  pending:  { label: "Under Review",  badge: "bg-amber-100 text-amber-700",  icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
  accepted: { label: "Accepted",      badge: "bg-green-100 text-green-700",  icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
  rejected: { label: "Not Selected",  badge: "bg-red-100 text-red-600",      icon: "M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" },
};

export default function ApplicationDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [detail, setDetail] = useState<ApplicationDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [withdrawing, setWithdrawing] = useState(false);

  useEffect(() => {
    fetch(`/api/user/applications/${id}`)
      .then((r) => r.json())
      .then((d) => setDetail(d.data ?? d))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  async function handleWithdraw() {
    if (!confirm("Withdraw this application? This cannot be undone.")) return;
    setWithdrawing(true);
    await fetch(`/api/user/applications/${id}`, { method: "DELETE" }).catch(() => {});
    setWithdrawing(false);
    router.push("/dashboard/applications");
  }

  if (loading) {
    return (
      <div className="space-y-5 max-w-4xl">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-40" />
        <Skeleton className="h-64" />
        <Skeleton className="h-48" />
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="text-center py-20">
        <p className="text-4xl mb-3">😕</p>
        <p className="font-semibold text-gray-700">Application not found</p>
        <Link href="/dashboard/applications" className="inline-block mt-4 text-sm font-semibold text-green-600 hover:underline">← Back to Applications</Link>
      </div>
    );
  }

  const statusCfg = STATUS_CONFIG[detail.status];

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Back + title */}
      <div>
        <Link href="/dashboard/applications" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-3 transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          Back to Applications
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-extrabold text-gray-900">{detail.jobTitle}</h1>
          <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${statusCfg.badge}`}>
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={statusCfg.icon} /></svg>
            {statusCfg.label}
          </span>
        </div>
      </div>

      {/* Status banner */}
      {detail.status === "accepted" && detail.acceptedMessage && (
        <div className="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-2xl">
          <svg className="w-5 h-5 text-green-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <p className="text-sm text-green-800 font-medium">{detail.acceptedMessage}</p>
        </div>
      )}
      {detail.status === "rejected" && detail.rejectionReason && (
        <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-2xl">
          <svg className="w-5 h-5 text-red-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <p className="text-sm text-red-700 font-medium">{detail.rejectionReason}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left — main content */}
        <div className="lg:col-span-2 space-y-5">

          {/* Cover Letter */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              Your Cover Letter
            </h2>
            <div className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{detail.coverLetter}</div>
          </div>

          {/* Job Description */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              Job Description
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">{detail.jobDescription}</p>
            <div className="flex flex-wrap gap-2">
              {detail.jobSkills.map((s) => (
                <span key={s} className="text-xs font-semibold bg-green-50 text-green-700 border border-green-100 px-2.5 py-1 rounded-lg">{s}</span>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-5 flex items-center gap-2">
              <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Application Timeline
            </h2>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-100" />
              <div className="space-y-5">
                {detail.timeline.map((event, i) => (
                  <div key={i} className="flex items-start gap-4 relative">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 ${event.done ? "bg-green-600" : "bg-gray-100"}`}>
                      {event.done
                        ? <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                        : <div className="w-2 h-2 rounded-full bg-gray-300" />
                      }
                    </div>
                    <div className="pt-1">
                      <p className={`text-sm font-semibold ${event.done ? "text-gray-900" : "text-gray-400"}`}>{event.label}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{event.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right — sidebar */}
        <div className="space-y-5">

          {/* Bid summary */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-bold text-gray-900 mb-4">Your Bid</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Bid amount</span><span className="font-bold text-green-600">{detail.bidAmount}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Job budget</span><span className="font-semibold text-gray-700">{detail.jobBudget}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Budget type</span><span className="font-semibold text-gray-700">{detail.budgetType}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Availability</span><span className="font-semibold text-gray-700">{detail.availability}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Competing bids</span><span className="font-semibold text-gray-700">{detail.competingBids}</span></div>
              <hr className="border-gray-100" />
              <div className="flex justify-between"><span className="text-gray-500">Submitted</span><span className="font-semibold text-gray-700">{detail.submittedOn}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Deadline</span><span className="font-semibold text-gray-700">{detail.deadline}</span></div>
            </div>
          </div>

          {/* Client info */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-bold text-gray-900 mb-4">About the Client</h3>
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-11 h-11 rounded-xl ${detail.client.color} flex items-center justify-center text-white font-bold text-sm shrink-0`}>{detail.client.initials}</div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">{detail.client.name}</p>
                <p className="text-xs text-gray-400">{detail.client.location}</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Rating</span>
                <span className="font-semibold text-amber-500 flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  {detail.client.rating}
                </span>
              </div>
              <div className="flex justify-between"><span className="text-gray-500">Total hires</span><span className="font-semibold text-gray-700">{detail.client.totalHires}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Member since</span><span className="font-semibold text-gray-700">{detail.client.memberSince}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Job posted</span><span className="font-semibold text-gray-700">{detail.jobPostedOn}</span></div>
              <div className="flex justify-between items-center"><span className="text-gray-500">Location</span><span className="font-semibold text-gray-700 text-xs">{detail.jobLocation}</span></div>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-3">
            <h3 className="font-bold text-gray-900 mb-1">Actions</h3>
            {detail.status === "accepted" && (
              <Link href="/dashboard/messages" className="flex items-center justify-center gap-2 w-full py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-xl transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                Message Client
              </Link>
            )}
            <Link href={`/jobs/${detail.jobId}`} className="flex items-center justify-center gap-2 w-full py-2.5 border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-semibold rounded-xl transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
              View Job Posting
            </Link>
            {detail.status === "pending" && (
              <button onClick={handleWithdraw} disabled={withdrawing} className="flex items-center justify-center gap-2 w-full py-2.5 border border-red-200 hover:bg-red-50 text-red-600 text-sm font-semibold rounded-xl transition-colors disabled:opacity-60">
                {withdrawing ? "Withdrawing…" : "Withdraw Application"}
              </button>
            )}
            {detail.status === "rejected" && (
              <Link href="/jobs" className="flex items-center justify-center gap-2 w-full py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-xl transition-colors">
                Browse Similar Jobs
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
