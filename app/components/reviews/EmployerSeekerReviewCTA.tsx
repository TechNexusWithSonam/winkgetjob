"use client";

import { useEffect, useState } from "react";
import ReviewFormSeeker, { type SeekerReviewTarget } from "./ReviewFormSeeker";

interface EligibleJob {
  jobId: string;
  jobTitle: string;
  canReview: boolean;
  alreadyReviewed: boolean;
}

interface EmployerSeekerReviewCTAProps {
  freelancerId: string;
  freelancerName: string;
  onReviewSubmitted?: () => void;
}

export default function EmployerSeekerReviewCTA({
  freelancerId,
  freelancerName,
  onReviewSubmitted,
}: EmployerSeekerReviewCTAProps) {
  const [jobs, setJobs] = useState<EligibleJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedJobId, setSelectedJobId] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formTarget, setFormTarget] = useState<SeekerReviewTarget | null>(null);

  useEffect(() => {
    fetch(`/api/employer/reviews/eligibility/freelancer/${freelancerId}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res?.success && Array.isArray(res.data?.jobs)) {
          setJobs(res.data.jobs);
          const first = res.data.jobs.find((j: EligibleJob) => j.canReview);
          if (first) setSelectedJobId(first.jobId);
        }
      })
      .finally(() => setLoading(false));
  }, [freelancerId]);

  if (loading || jobs.length === 0) return null;

  const reviewable = jobs.filter((j) => j.canReview);
  const allReviewed = jobs.every((j) => j.alreadyReviewed);

  if (reviewable.length === 0) {
    if (allReviewed) {
      return (
        <p className="text-sm text-gray-500 italic">You have already reviewed this freelancer.</p>
      );
    }
    return null;
  }

  function openForm() {
    const job = reviewable.find((j) => j.jobId === selectedJobId) || reviewable[0];
    if (!job) return;
    setFormTarget({
      jobId: job.jobId,
      freelancerId,
      freelancerName,
      jobTitle: job.jobTitle,
    });
    setShowForm(true);
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        {reviewable.length > 1 && (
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
          Review this Freelancer
        </button>
      </div>
      {showForm && formTarget && (
        <ReviewFormSeeker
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
