"use client";

import { useState, useEffect } from "react";

type PendingReview = {
  id: string;
  projectTitle: string;
  freelancer: string;
  freelancerRole: string;
  freelancerInitials: string;
  freelancerColor: string;
  completedAt: string;
  budget: string;
  deadline: string;
};

type ReceivedReview = {
  id: string;
  projectTitle: string;
  reviewer: string;
  reviewerRole: string;
  reviewerInitials: string;
  reviewerColor: string;
  rating: number;
  feedback: string;
  date: string;
  tags: string[];
};

type RatingBreakdown = { label: string; value: number };

const RATING_CATEGORIES = ["Quality of Work", "Communication", "Met Deadlines", "Technical Skills"];

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

function Stars({
  value, size = "sm", interactive = false, onChange,
}: {
  value: number; size?: "sm" | "md" | "lg"; interactive?: boolean; onChange?: (v: number) => void;
}) {
  const [hovered, setHovered] = useState(0);
  const cls = size === "lg" ? "w-8 h-8" : size === "md" ? "w-5 h-5" : "w-4 h-4";
  const active = interactive ? hovered || value : value;
  return (
    <div className={`flex items-center gap-0.5 ${interactive ? "cursor-pointer" : ""}`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`${cls} transition-colors ${i <= active ? "text-yellow-400" : "text-slate-200"}`}
          fill="currentColor" viewBox="0 0 20 20"
          onMouseEnter={() => interactive && setHovered(i)}
          onMouseLeave={() => interactive && setHovered(0)}
          onClick={() => interactive && onChange?.(i)}>
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function RatingBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-4">
      <span className="text-xs text-slate-500 w-44 shrink-0">{label}</span>
      <div className="flex items-center gap-2 flex-1">
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((i) => (
            <svg key={i} className={`w-3.5 h-3.5 ${i <= Math.round(value) ? "text-yellow-400" : "text-slate-200"}`} fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${(value / 5) * 100}%` }} />
        </div>
        <span className="text-xs font-bold text-slate-700 w-6 text-right">{value}</span>
      </div>
    </div>
  );
}

function ReviewModal({ project, onClose, onSubmit }: { project: PendingReview; onClose: () => void; onSubmit: (id: string) => void; }) {
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const overallRating = Object.values(ratings).length > 0
    ? Math.round(Object.values(ratings).reduce((a, b) => a + b, 0) / Object.values(ratings).length)
    : 0;
  const allRated = RATING_CATEGORIES.every((c) => ratings[c]);

  async function handleSubmit() {
    if (!allRated || feedback.trim().length < 20) return;
    setSubmitted(true);
    await fetch("/api/employer/reviews/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectId: project.id, ratings, feedback }),
    }).catch(() => {});
    setTimeout(() => { onSubmit(project.id); onClose(); }, 1500);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {submitted ? (
          <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">Review Submitted!</h3>
            <p className="text-sm text-slate-500">Your review has been posted successfully.</p>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between p-5 border-b border-slate-100">
              <div>
                <h2 className="font-bold text-slate-900">Review Freelancer</h2>
                <p className="text-xs text-slate-400 mt-0.5">Share your experience working with this freelancer</p>
              </div>
              <button onClick={onClose} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
                <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            <div className="p-5 space-y-5">
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${project.freelancerColor} flex items-center justify-center text-white font-bold text-sm shrink-0`}>{project.freelancerInitials}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">{project.freelancer}</p>
                  <p className="text-xs text-slate-400">{project.freelancerRole} · {project.projectTitle}</p>
                </div>
                <span className="text-xs bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded-full shrink-0">Verified Project</span>
              </div>

              {overallRating > 0 && (
                <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-xl border border-yellow-100">
                  <Stars value={overallRating} size="md" />
                  <span className="text-sm font-bold text-slate-800">{overallRating}.0 overall</span>
                </div>
              )}

              <div>
                <p className="text-sm font-semibold text-slate-900 mb-3">Rate by Category</p>
                <div className="space-y-3">
                  {RATING_CATEGORIES.map((cat) => (
                    <div key={cat} className="flex items-center justify-between">
                      <span className="text-sm text-slate-600 w-36">{cat}</span>
                      <Stars value={ratings[cat] || 0} size="md" interactive onChange={(v) => setRatings((p) => ({ ...p, [cat]: v }))} />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-900 block mb-2">
                  Written Feedback <span className="text-slate-400 font-normal ml-1">(min. 20 characters)</span>
                </label>
                <textarea value={feedback} onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Describe your experience — quality of work, communication, adherence to deadlines, technical skills..."
                  rows={4} className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent placeholder:text-slate-300" />
                <p className={`text-xs mt-1 text-right ${feedback.length < 20 ? "text-slate-300" : "text-green-600"}`}>{feedback.length} / 20 min</p>
              </div>

              <button onClick={handleSubmit} disabled={!allRated || feedback.trim().length < 20}
                className="w-full py-3 rounded-xl text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed bg-green-600 text-white hover:bg-green-700 active:scale-[0.98]">
                Submit Review
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function EmployerReviewsPage() {
  const [tab, setTab] = useState<"pending" | "received">("pending");
  const [pending, setPending] = useState<PendingReview[]>([]);
  const [received, setReceived] = useState<ReceivedReview[]>([]);
  const [summary, setSummary] = useState({ avgRating: 0, totalReviews: 0, breakdown: [] as RatingBreakdown[] });
  const [activeModal, setActiveModal] = useState<PendingReview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/employer/reviews/pending").then((r) => r.json()),
      fetch("/api/employer/reviews/received").then((r) => r.json()),
      fetch("/api/employer/reviews/summary").then((r) => r.json()),
    ]).then(([p, r, s]) => {
      setPending(p.data ?? []);
      setReceived(r.data ?? []);
      setSummary(s ?? summary);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  function handleReviewSubmit(id: string) {
    setPending((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="space-y-6 max-w-[860px]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Reviews & Ratings</h1>
          <p className="text-sm text-slate-400 mt-0.5">Only verified project participants can submit reviews</p>
        </div>
        {!loading && summary.totalReviews > 0 && (
          <div className="flex items-center gap-2 bg-green-50 border border-green-100 px-3.5 py-2 rounded-xl">
            <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-sm font-bold text-green-700">{summary.avgRating.toFixed(1)}</span>
            <span className="text-xs text-green-600">avg · {summary.totalReviews} reviews</span>
          </div>
        )}
      </div>

      {loading ? (
        <Skeleton className="h-32" />
      ) : summary.totalReviews > 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <h2 className="text-sm font-bold text-slate-900 mb-4">How Freelancers Rate You</h2>
          <div className="flex items-center gap-8 flex-wrap">
            <div className="text-center shrink-0">
              <p className="text-5xl font-extrabold text-slate-900">{summary.avgRating.toFixed(1)}</p>
              <Stars value={Math.round(summary.avgRating)} size="md" />
              <p className="text-xs text-slate-400 mt-1">{summary.totalReviews} freelancer reviews</p>
            </div>
            <div className="flex-1 min-w-[220px] space-y-2.5">
              {summary.breakdown.map((r) => <RatingBar key={r.label} label={r.label} value={r.value} />)}
            </div>
          </div>
        </div>
      ) : null}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex border-b border-slate-100">
          {(["pending", "received"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 sm:flex-none sm:px-8 py-4 text-sm font-semibold relative transition-colors ${tab === t ? "text-slate-900" : "text-slate-400 hover:text-slate-600"}`}>
              {t === "pending" ? `Pending Reviews${pending.length > 0 ? ` (${pending.length})` : ""}` : `Received Reviews (${received.length})`}
              {tab === t && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-600 rounded-full" />}
              {t === "pending" && pending.length > 0 && (
                <span className="ml-2 inline-flex items-center justify-center w-5 h-5 text-[10px] font-bold bg-orange-500 text-white rounded-full">{pending.length}</span>
              )}
            </button>
          ))}
        </div>

        {tab === "pending" && (
          <div>
            {loading ? (
              <div className="p-4 space-y-2">{[...Array(2)].map((_, i) => <Skeleton key={i} className="h-16" />)}</div>
            ) : pending.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center px-6">
                <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mb-3">
                  <svg className="w-7 h-7 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" /></svg>
                </div>
                <p className="text-sm font-semibold text-slate-700">All caught up!</p>
                <p className="text-xs text-slate-400 mt-1">No pending reviews at the moment.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-50">
                {pending.map((project) => (
                  <div key={project.id} className="flex flex-col sm:flex-row sm:items-center gap-3 px-5 py-4 hover:bg-slate-50/60 transition-colors">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${project.freelancerColor} flex items-center justify-center text-white font-bold text-sm shrink-0`}>{project.freelancerInitials}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">{project.projectTitle}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{project.freelancer} · {project.freelancerRole} · Completed {project.completedAt}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 sm:shrink-0">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${project.deadline.includes("today") ? "bg-red-100 text-red-600" : project.deadline.includes("3 days") ? "bg-orange-100 text-orange-600" : "bg-blue-50 text-blue-600"}`}>{project.deadline}</span>
                      <button onClick={() => setActiveModal(project)} className="text-sm font-semibold bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition-colors">Write Review</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="mx-5 mb-5 mt-2 flex items-start gap-2.5 p-3.5 bg-blue-50 rounded-xl border border-blue-100">
              <svg className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <p className="text-xs text-blue-700 leading-relaxed"><span className="font-semibold">Verified reviews only.</span> You can only review freelancers from projects completed on WinkGetJob. Reviews expire 14 days after project completion.</p>
            </div>
          </div>
        )}

        {tab === "received" && (
          <div className="divide-y divide-slate-50">
            {loading ? (
              <div className="p-4 space-y-2">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-28" />)}</div>
            ) : received.map((review) => (
              <div key={review.id} className="px-5 py-5 hover:bg-slate-50/50 transition-colors">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-full ${review.reviewerColor} flex items-center justify-center text-white font-bold text-sm shrink-0`}>{review.reviewerInitials}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{review.reviewer}</p>
                        <p className="text-xs text-slate-400">{review.reviewerRole}</p>
                      </div>
                      <span className="text-xs text-slate-400 shrink-0">{review.date}</span>
                    </div>
                    <p className="text-xs text-slate-400 mb-2">{review.projectTitle}</p>
                    <Stars value={review.rating} />
                    <p className="text-sm text-slate-600 leading-relaxed mt-2">{review.feedback}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {review.tags.map((tag) => (
                        <span key={tag} className="text-xs font-medium bg-green-50 text-green-700 border border-green-100 px-2.5 py-0.5 rounded-full">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {activeModal && (
        <ReviewModal project={activeModal} onClose={() => setActiveModal(null)} onSubmit={handleReviewSubmit} />
      )}
    </div>
  );
}
