"use client";

import { useState } from "react";
import ReviewStars from "./ReviewStars";

const RATING_CATEGORIES = [
  "Quality of Work",
  "Communication",
  "Met Deadlines",
  "Technical Skills",
] as const;

export interface SeekerReviewTarget {
  jobId: string;
  freelancerId: string;
  freelancerName: string;
  jobTitle: string;
}

interface ReviewFormSeekerProps {
  target: SeekerReviewTarget;
  onClose: () => void;
  onSuccess: () => void;
}

export default function ReviewFormSeeker({ target, onClose, onSuccess }: ReviewFormSeekerProps) {
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [feedback, setFeedback] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const allRated = RATING_CATEGORIES.every((c) => ratings[c]);
  const overall =
    Object.values(ratings).length > 0
      ? Math.round(Object.values(ratings).reduce((a, b) => a + b, 0) / Object.values(ratings).length)
      : 0;

  async function handleSubmit() {
    if (!allRated || feedback.trim().length < 20 || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/employer/reviews/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId: target.jobId,
          freelancerId: target.freelancerId,
          freelancerName: target.freelancerName,
          ratings: {
            quality: ratings["Quality of Work"],
            communication: ratings["Communication"],
            deadlines: ratings["Met Deadlines"],
            skills: ratings["Technical Skills"],
          },
          feedback: feedback.trim(),
          overallRating: overall,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.message || (res.status === 409 ? "You have already reviewed this freelancer." : "Could not submit review."));
        return;
      }
      setSubmitted(true);
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 1200);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {submitted ? (
          <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Review Submitted!</h3>
            <p className="text-sm text-gray-500">Your review is now visible on their profile.</p>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between p-5 border-b border-gray-100">
              <div>
                <h2 className="font-bold text-gray-900">Review Freelancer</h2>
                <p className="text-xs text-gray-400 mt-0.5">{target.freelancerName} · {target.jobTitle}</p>
              </div>
              <button type="button" onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg">
                <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-5 space-y-5">
              {overall > 0 && (
                <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-xl border border-yellow-100">
                  <ReviewStars rating={overall} size="md" />
                  <span className="text-sm font-bold text-gray-800">{overall}.0 overall</span>
                </div>
              )}
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-3">Rate by Category</p>
                <div className="space-y-3">
                  {RATING_CATEGORIES.map((cat) => (
                    <div key={cat} className="flex items-center justify-between gap-2">
                      <span className="text-sm text-gray-600 flex-1">{cat}</span>
                      <ReviewStars
                        rating={ratings[cat] || 0}
                        value={ratings[cat] || 0}
                        size="md"
                        interactive
                        onChange={(v) => setRatings((prev) => ({ ...prev, [cat]: v }))}
                      />
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-900 block mb-2">
                  Written Feedback <span className="text-gray-400 font-normal">(min. 20 characters)</span>
                </label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Describe your experience — quality of work, communication, deadlines..."
                  rows={4}
                  className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <p className={`text-xs mt-1 text-right ${feedback.length < 20 ? "text-gray-300" : "text-green-600"}`}>
                  {feedback.length} / 20 min
                </p>
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button
                type="button"
                onClick={() => void handleSubmit()}
                disabled={!allRated || feedback.trim().length < 20 || submitting}
                className="w-full py-3 rounded-xl text-sm font-semibold bg-green-600 text-white hover:bg-green-700 disabled:opacity-40"
              >
                {submitting ? "Submitting…" : "Submit Review"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
