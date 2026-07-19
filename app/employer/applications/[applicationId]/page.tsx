"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import ResumeView, { ResumeData } from "@/app/components/ResumeView";

type AppStatus = "Pending" | "Shortlisted" | "Accepted" | "Rejected";

interface ApplicationDetail {
  id: string;
  status: AppStatus;
  name: string;
  initials: string;
  avatarColor: string;
  role: string;
  rating: number;
  reviews: number;
  completionRate: number;
  experience: string;
  location: string;
  memberSince: string;
  completedJobs: number;
  skills: string[];
  proposed: string;
  availability: string;
  submittedAt: string;
  coverLetter: string;
  jobTitle: string;
  jobId: string;
  jobBudget: string;
  budgetType: string;
  jobDescription: string;
  jobSkills: string[];
  jobPostedOn: string;
  deadline: string;
  jobLocation: string;
  competingBids: number;
  timeline: { label: string; date: string; done: boolean }[];
  acceptedMessage?: string;
  rejectionNote?: string;
  resumeAttached?: boolean;
  resumeSnapshot?: ResumeData | null;
  resumePdfUrl?: string | null;
}

const STATUS_STYLE: Record<AppStatus, string> = {
  Pending: "bg-amber-100 text-amber-700",
  Shortlisted: "bg-blue-100 text-blue-700",
  Accepted: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-600",
};

const STATUS_ICON: Record<AppStatus, string> = {
  Pending: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  Shortlisted: "M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z",
  Accepted: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  Rejected: "M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z",
};

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`w-3.5 h-3.5 ${i <= Math.floor(rating) ? "text-yellow-400" : "text-slate-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

export default function EmployerApplicationDetailPage() {
  const params = useParams();
  const router = useRouter();
  const applicationId = params.applicationId as string;

  const [detail, setDetail] = useState<ApplicationDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<AppStatus | null>(null);
  const [showResume, setShowResume] = useState(false);

  useEffect(() => {
    fetch(`/api/employer/applications/${applicationId}`)
      .then((r) => r.json())
      .then((d) => setDetail(d.data ?? d))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [applicationId]);

  async function updateStatus(status: AppStatus) {
    if (!detail) return;
    setActionLoading(status);
    await fetch(`/api/employer/applications/${applicationId}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    }).catch(() => {});
    setDetail((prev) => prev ? { ...prev, status } : prev);
    setActionLoading(null);
  }

  if (loading) {
    return (
      <div className="space-y-5 max-w-4xl">
        <Skeleton className="h-7 w-40" />
        <Skeleton className="h-24" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-5">
            <Skeleton className="h-52" />
            <Skeleton className="h-40" />
            <Skeleton className="h-44" />
          </div>
          <div className="space-y-5">
            <Skeleton className="h-48" />
            <Skeleton className="h-36" />
          </div>
        </div>
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="text-center py-24">
        <p className="text-5xl mb-4">😕</p>
        <p className="font-semibold text-slate-700 text-lg">Application not found</p>
        <Link href="/employer/applications" className="inline-block mt-4 text-sm font-semibold text-green-600 hover:underline">
          ← Back to Applications
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">

      {/* Back */}
      <div>
        <Link href="/employer/applications" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 mb-4 transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Applications
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-extrabold text-slate-900">Application Detail</h1>
          <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${STATUS_STYLE[detail.status] ?? STATUS_STYLE.Pending}`}>
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={STATUS_ICON[detail.status] ?? STATUS_ICON.Pending} />
            </svg>
            {detail.status}
          </span>
        </div>
      </div>

      {/* Status banner */}
      {detail.status === "Accepted" && detail.acceptedMessage && (
        <div className="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-2xl">
          <svg className="w-5 h-5 text-green-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-green-800 font-medium">{detail.acceptedMessage}</p>
        </div>
      )}
      {detail.status === "Rejected" && detail.rejectionNote && (
        <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-2xl">
          <svg className="w-5 h-5 text-red-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-red-700 font-medium">{detail.rejectionNote}</p>
        </div>
      )}

      {/* Applicant header card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-lg font-bold shrink-0 text-white ${detail.avatarColor}`}>
            {detail.initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">{detail.name}</h2>
                <p className="text-sm text-slate-500 mt-0.5">{detail.role} · {detail.experience} · {detail.location}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <Stars rating={detail.rating} />
                  <span className="text-sm font-semibold text-slate-700">{detail.rating}</span>
                  <span className="text-xs text-slate-400">({detail.reviews} reviews)</span>
                  <span className="text-xs text-slate-400">· {detail.completionRate}% completion</span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-2xl font-extrabold text-green-600">{detail.proposed}</p>
                <p className="text-xs text-slate-400 mt-0.5">Proposed bid</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {(detail.skills ?? []).map((s) => (
                <span key={s} className="bg-slate-100 text-slate-600 border border-slate-200 text-xs font-medium px-2.5 py-1 rounded-lg">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left — main content */}
        <div className="lg:col-span-2 space-y-5">

          {/* Cover letter */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Cover Letter
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{detail.coverLetter}</p>
          </div>

          {/* Resume */}
          {detail.resumeAttached && detail.resumeSnapshot && (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <div className="w-full flex items-center justify-between gap-2">
                <button
                  onClick={() => setShowResume((v) => !v)}
                  className="flex-1 flex items-center justify-between gap-2 font-bold text-slate-900"
                >
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Attached Resume
                  </span>
                  <svg className={`w-4 h-4 text-slate-400 transition-transform ${showResume ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {detail.resumePdfUrl && (
                  <a
                    href={detail.resumePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="shrink-0 text-xs font-semibold text-green-600 hover:text-green-800 hover:underline px-2 py-1"
                  >
                    Download PDF
                  </a>
                )}
              </div>
              {showResume && (
                <div className="mt-4 -mx-6 -mb-6 bg-slate-50 border-t border-slate-100 p-6">
                  <ResumeView data={detail.resumeSnapshot} />
                </div>
              )}
            </div>
          )}

          {/* Job details */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h2 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
              <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Job: {detail.jobTitle}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">{detail.jobDescription}</p>
            <div className="flex flex-wrap gap-2">
              {(detail.jobSkills ?? []).map((s) => (
                <span key={s} className="text-xs font-semibold bg-green-50 text-green-700 border border-green-100 px-2.5 py-1 rounded-lg">{s}</span>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h2 className="font-bold text-slate-900 mb-5 flex items-center gap-2">
              <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Application Timeline
            </h2>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-slate-100" />
              <div className="space-y-5">
                {(detail.timeline ?? []).map((event, i) => (
                  <div key={i} className="flex items-start gap-4 relative">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 ${event.done ? "bg-green-600" : "bg-slate-100"}`}>
                      {event.done
                        ? <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                        : <div className="w-2 h-2 rounded-full bg-slate-300" />
                      }
                    </div>
                    <div className="pt-1">
                      <p className={`text-sm font-semibold ${event.done ? "text-slate-900" : "text-slate-400"}`}>{event.label}</p>
                      {event.date && <p className="text-xs text-slate-400 mt-0.5">{event.date}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-5">

          {/* Bid summary */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-bold text-slate-900 mb-4">Bid Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Proposed</span>
                <span className="font-bold text-green-600">{detail.proposed}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Job budget</span>
                <span className="font-semibold text-slate-700">{detail.jobBudget}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Budget type</span>
                <span className="font-semibold text-slate-700">{detail.budgetType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Availability</span>
                <span className="font-semibold text-slate-700">{detail.availability}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Competing bids</span>
                <span className="font-semibold text-slate-700">{detail.competingBids}</span>
              </div>
              <hr className="border-slate-100" />
              <div className="flex justify-between">
                <span className="text-slate-500">Submitted</span>
                <span className="font-semibold text-slate-700">{detail.submittedAt}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Job deadline</span>
                <span className="font-semibold text-slate-700">{detail.deadline}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Location</span>
                <span className="font-semibold text-slate-700">{detail.jobLocation}</span>
              </div>
            </div>
          </div>

          {/* Freelancer stats */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-bold text-slate-900 mb-4">Freelancer Stats</h3>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Jobs completed</span>
                <span className="font-semibold text-slate-700">{detail.completedJobs}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Completion rate</span>
                <span className="font-semibold text-slate-700">{detail.completionRate}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Member since</span>
                <span className="font-semibold text-slate-700">{detail.memberSince}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Rating</span>
                <span className="font-semibold text-amber-500 flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  {detail.rating} ({detail.reviews})
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 space-y-2.5">
            <h3 className="font-bold text-slate-900 mb-3">Actions</h3>

            {(detail.status === "Pending" || detail.status === "Shortlisted") && (
              <button
                onClick={() => updateStatus("Accepted")}
                disabled={!!actionLoading}
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-xl transition-colors disabled:opacity-60"
              >
                {actionLoading === "Accepted" ? "Accepting…" : "Accept Application"}
              </button>
            )}

            {detail.status === "Pending" && (
              <button
                onClick={() => updateStatus("Shortlisted")}
                disabled={!!actionLoading}
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-semibold rounded-xl transition-colors disabled:opacity-60"
              >
                {actionLoading === "Shortlisted" ? "Shortlisting…" : "Shortlist"}
              </button>
            )}

            {(detail.status === "Pending" || detail.status === "Shortlisted") && (
              <button
                onClick={() => updateStatus("Rejected")}
                disabled={!!actionLoading}
                className="flex items-center justify-center gap-2 w-full py-2.5 border border-red-200 hover:bg-red-50 text-red-600 text-sm font-semibold rounded-xl transition-colors disabled:opacity-60"
              >
                {actionLoading === "Rejected" ? "Rejecting…" : "Reject"}
              </button>
            )}

            {detail.status === "Accepted" && (
              <Link
                href="/employer/messages"
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-xl transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Message Freelancer
              </Link>
            )}

            <Link
              href={`/employer/jobs/${detail.jobId}`}
              className="flex items-center justify-center gap-2 w-full py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-xl transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              View Job Posting
            </Link>

            {detail.status === "Rejected" && (
              <Link
                href="/employer/applications"
                className="flex items-center justify-center gap-2 w-full py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-xl transition-colors"
              >
                View All Applications
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
