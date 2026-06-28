"use client";

import { useEffect, useState } from "react";
import ReviewFormEmployer, { type EmployerReviewTarget } from "./ReviewFormEmployer";

export interface EligibleJob {
  jobId: string;
  jobTitle: string;
  revieweeId: string;
  canReview: boolean;
  alreadyReviewed: boolean;
}

interface SeekerEmployerReviewCTAProps {
  employerId: string;
  employerName: string;
  /** When set, only show eligibility for this job (job detail page). */
  jobId?: string;
  onReviewSubmitted?: () => void;
}

export default function SeekerEmployerReviewCTA({
  employerId,
  employerName,
  jobId,
  onReviewSubmitted,
}: SeekerEmployerReviewCTAProps) {
  const [jobs, setJobs] = useState<EligibleJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedJobId, setSelectedJobId] = useState(jobId || "");
  const [showForm, setShowForm] = useState(false);
  const [formTarget, setFormTarget] = useState<EmployerReviewTarget | null>(null);

  useEffect(() => {
    if (jobId) {
      fetch(`/api/user/reviews/eligibility/job/${jobId}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((res) => {
          if (res?.success && res.data) {
            const d = res.data;
            if (d.revieweeId) {
              setJobs([
                {
                  jobId: d.jobId || jobId,
                  jobTitle: d.jobTitle || "Project",
                  revieweeId: d.revieweeId,
                  canReview: Boolean(d.canReview),
                  alreadyReviewed: Boolean(d.alreadyReviewed),
                },
              ]);
              setSelectedJobId(d.jobId || jobId);
            }
          }
        })
        .finally(() => setLoading(false));
      return;
    }

    fetch(`/api/user/reviews/eligibility/employer/${employerId}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res?.success && Array.isArray(res.data?.jobs)) {
          setJobs(res.data.jobs);
          const first = res.data.jobs.find((j: EligibleJob) => j.canReview);
          if (first) setSelectedJobId(first.jobId);
        }
      })
      .finally(() => setLoading(false));
  }, [employerId, jobId]);

  if (loading || jobs.length === 0) return null;

  const reviewable = jobs.filter((j) => j.canReview);
  const allReviewed = jobs.every((j) => j.alreadyReviewed);

  if (reviewable.length === 0) {
    if (allReviewed) {
      return (
        <p className="text-sm text-gray-500 italic">You have already reviewed this employer for your completed work.</p>
      );
    }
    return null;
  }

  function openForm() {
    const job = reviewable.find((j) => j.jobId === selectedJobId) || reviewable[0];
    if (!job) return;
    setFormTarget({
      jobId: job.jobId,
      revieweeId: job.revieweeId || employerId,
      jobTitle: job.jobTitle,
      employerName,
    });
    setShowForm(true);
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        {reviewable.length > 1 && !jobId && (
          <select
            value={selectedJobId}
            onChange={(e) => setSelectedJobId(e.target.value)}
            className="text-sm border border-gray-200 rounded-xl px-3 py-2 bg-white"
          >
            {reviewable.map((j) => (
              <option key={j.jobId} value={j.jobId}>
                {j.jobTitle}
              </option>
            ))}
          </select>
        )}
        <button
          type="button"
          onClick={openForm}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
          Leave a Review
        </button>
      </div>
      {showForm && formTarget && (
        <ReviewFormEmployer
          target={formTarget}
          onClose={() => setShowForm(false)}
          onSuccess={() => {
            setJobs((prev) =>
              prev.map((j) => (j.jobId === formTarget.jobId ? { ...j, canReview: false, alreadyReviewed: true } : j)),
            );
            onReviewSubmitted?.();
          }}
        />
      )}
    </>
  );
}
