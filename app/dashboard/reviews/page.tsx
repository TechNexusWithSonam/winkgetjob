"use client";

import { useState } from "react";

// ── Types ──────────────────────────────────────────────────────────────────────

type PendingReview = {
  id: number;
  projectTitle: string;
  employer: string;
  employerInitials: string;
  employerColor: string;
  completedAt: string;
  budget: string;
  deadline: string; // days left to review
};

type ReceivedReview = {
  id: number;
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

// ── Static Data ────────────────────────────────────────────────────────────────

const PENDING_REVIEWS: PendingReview[] = [
  {
    id: 1,
    projectTitle: "E-commerce React Application",
    employer: "TechVision Pvt Ltd",
    employerInitials: "TV",
    employerColor: "from-blue-500 to-indigo-600",
    completedAt: "April 28, 2026",
    budget: "₹45,000",
    deadline: "7 days left",
  },
  {
    id: 2,
    projectTitle: "Admin Dashboard UI",
    employer: "FinEdge Solutions",
    employerInitials: "FE",
    employerColor: "from-emerald-500 to-teal-600",
    completedAt: "April 22, 2026",
    budget: "₹28,000",
    deadline: "2 days left",
  },
  {
    id: 3,
    projectTitle: "REST API Integration",
    employer: "CloudNest Technologies",
    employerInitials: "CN",
    employerColor: "from-purple-500 to-violet-600",
    completedAt: "April 18, 2026",
    budget: "₹18,500",
    deadline: "Expires today",
  },
];

const RECEIVED_REVIEWS: ReceivedReview[] = [
  {
    id: 1,
    projectTitle: "Mobile App — React Native",
    reviewer: "Sanjay Joshi",
    reviewerRole: "CTO, DataStream Labs",
    reviewerInitials: "SJ",
    reviewerColor: "bg-orange-500",
    rating: 5,
    feedback:
      "Rahul delivered outstanding work on our React Native app. Code quality was exceptional, communication was proactive, and he handled edge cases we hadn't even thought of. Will definitely hire again.",
    date: "April 10, 2026",
    tags: ["On-time", "Great Communication", "Clean Code"],
  },
  {
    id: 2,
    projectTitle: "Brand Identity & Logo Design",
    reviewer: "Priya Mehta",
    reviewerRole: "Founder, TechNova Solutions",
    reviewerInitials: "PM",
    reviewerColor: "bg-pink-500",
    rating: 5,
    feedback:
      "Exceptional attention to detail. Delivered exactly what we envisioned and was very receptive to feedback. The final deliverables were polished and professional.",
    date: "March 30, 2026",
    tags: ["Creative", "Professional", "Responsive"],
  },
  {
    id: 3,
    projectTitle: "SEO & Content Strategy",
    reviewer: "Arjun Kapoor",
    reviewerRole: "Marketing Head, EduTech Pvt Ltd",
    reviewerInitials: "AK",
    reviewerColor: "bg-blue-500",
    rating: 4,
    feedback:
      "Good work overall. The SEO strategy was well-researched and the content was high quality. Minor delays in delivery but communicated well throughout.",
    date: "March 12, 2026",
    tags: ["Well-researched", "Quality Content"],
  },
  {
    id: 4,
    projectTitle: "CRM Integration (Salesforce)",
    reviewer: "Vikram Nair",
    reviewerRole: "VP Engineering, CloudNest",
    reviewerInitials: "VN",
    reviewerColor: "bg-teal-500",
    rating: 5,
    feedback:
      "Technically brilliant. The Salesforce integration was complex but Rahul handled it with ease. Documentation was thorough and handover was smooth.",
    date: "February 28, 2026",
    tags: ["Technical Expert", "Great Documentation"],
  },
];

const RATING_CATEGORIES = [
  "Quality of Work",
  "Communication",
  "Deadlines",
  "Professionalism",
];

// ── Sub-components ─────────────────────────────────────────────────────────────

function Stars({
  value,
  size = "sm",
  interactive = false,
  onChange,
}: {
  value: number;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  onChange?: (v: number) => void;
}) {
  const [hovered, setHovered] = useState(0);
  const cls =
    size === "lg" ? "w-8 h-8" : size === "md" ? "w-5 h-5" : "w-4 h-4";
  const active = interactive ? hovered || value : value;

  return (
    <div className={`flex items-center gap-0.5 ${interactive ? "cursor-pointer" : ""}`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`${cls} transition-colors ${
            i <= active ? "text-yellow-400" : "text-gray-200"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
          onMouseEnter={() => interactive && setHovered(i)}
          onMouseLeave={() => interactive && setHovered(0)}
          onClick={() => interactive && onChange?.(i)}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function RatingBar({ pct, star }: { pct: number; star: number }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-gray-400 w-3">{star}</span>
      <svg className="w-3 h-3 text-yellow-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full bg-yellow-400 rounded-full transition-all" style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs text-gray-400 w-6 text-right">{pct}%</span>
    </div>
  );
}

// ── Review Modal ───────────────────────────────────────────────────────────────

function ReviewModal({
  project,
  onClose,
  onSubmit,
}: {
  project: PendingReview;
  onClose: () => void;
  onSubmit: (id: number) => void;
}) {
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const overallRating =
    Object.values(ratings).length > 0
      ? Math.round(
          Object.values(ratings).reduce((a, b) => a + b, 0) /
            Object.values(ratings).length
        )
      : 0;

  const allRated = RATING_CATEGORIES.every((c) => ratings[c]);

  function handleSubmit() {
    if (!allRated || feedback.trim().length < 20) return;
    setSubmitted(true);
    setTimeout(() => {
      onSubmit(project.id);
      onClose();
    }, 1500);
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
            <p className="text-sm text-gray-500">Your review has been posted successfully.</p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-start justify-between p-5 border-b border-gray-100">
              <div>
                <h2 className="font-bold text-gray-900">Write a Review</h2>
                <p className="text-xs text-gray-400 mt-0.5">Share your experience working with this employer</p>
              </div>
              <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-5 space-y-5">
              {/* Project info */}
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${project.employerColor} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                  {project.employerInitials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">{project.projectTitle}</p>
                  <p className="text-xs text-gray-400">{project.employer} · {project.budget}</p>
                </div>
                <span className="text-xs bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded-full shrink-0">
                  Verified Project
                </span>
              </div>

              {/* Overall star preview */}
              {overallRating > 0 && (
                <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-xl border border-yellow-100">
                  <Stars value={overallRating} size="md" />
                  <span className="text-sm font-bold text-gray-800">{overallRating}.0 overall</span>
                </div>
              )}

              {/* Category ratings */}
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-3">Rate by Category</p>
                <div className="space-y-3">
                  {RATING_CATEGORIES.map((cat) => (
                    <div key={cat} className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 w-36">{cat}</span>
                      <Stars
                        value={ratings[cat] || 0}
                        size="md"
                        interactive
                        onChange={(v) => setRatings((prev) => ({ ...prev, [cat]: v }))}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Written feedback */}
              <div>
                <label className="text-sm font-semibold text-gray-900 block mb-2">
                  Written Feedback
                  <span className="text-gray-400 font-normal ml-1">(min. 20 characters)</span>
                </label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Describe your experience working with this employer — communication, clarity of requirements, payment timeliness, professionalism..."
                  rows={4}
                  className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent placeholder:text-gray-300"
                />
                <p className={`text-xs mt-1 text-right ${feedback.length < 20 ? "text-gray-300" : "text-green-600"}`}>
                  {feedback.length} / 20 min
                </p>
              </div>

              {/* Submit */}
              <button
                onClick={handleSubmit}
                disabled={!allRated || feedback.trim().length < 20}
                className="w-full py-3 rounded-xl text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed bg-green-600 text-white hover:bg-green-700 active:scale-[0.98]"
              >
                Submit Review
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────

export default function FreelancerReviewsPage() {
  const [tab, setTab] = useState<"pending" | "received">("pending");
  const [pending, setPending] = useState(PENDING_REVIEWS);
  const [activeModal, setActiveModal] = useState<PendingReview | null>(null);

  const avgRating =
    RECEIVED_REVIEWS.reduce((s, r) => s + r.rating, 0) / RECEIVED_REVIEWS.length;

  const ratingDist = [5, 4, 3, 2, 1].map((star) => ({
    star,
    pct: Math.round(
      (RECEIVED_REVIEWS.filter((r) => r.rating === star).length /
        RECEIVED_REVIEWS.length) *
        100
    ),
  }));

  function handleReviewSubmit(id: number) {
    setPending((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="space-y-6 max-w-[860px]">
      {/* ── Page Header ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-gray-900">Reviews & Ratings</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            Only verified project participants can submit reviews
          </p>
        </div>
        <div className="flex items-center gap-2 bg-green-50 border border-green-100 px-3.5 py-2 rounded-xl">
          <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-sm font-bold text-green-700">{avgRating.toFixed(1)}</span>
          <span className="text-xs text-green-600">avg · {RECEIVED_REVIEWS.length} reviews</span>
        </div>
      </div>

      {/* ── Rating Summary Card ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex items-center gap-8 flex-wrap">
          <div className="text-center shrink-0">
            <p className="text-5xl font-extrabold text-gray-900">{avgRating.toFixed(1)}</p>
            <Stars value={Math.round(avgRating)} size="md" />
            <p className="text-xs text-gray-400 mt-1">{RECEIVED_REVIEWS.length} total reviews</p>
          </div>
          <div className="flex-1 min-w-[180px] space-y-1.5">
            {ratingDist.map(({ star, pct }) => (
              <RatingBar key={star} star={star} pct={pct} />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 shrink-0">
            {[
              { label: "5-star reviews", value: `${ratingDist[0].pct}%`, color: "text-green-600" },
              { label: "Repeat employers", value: "68%", color: "text-blue-600" },
              { label: "Avg response", value: "~2 hrs", color: "text-purple-600" },
              { label: "Pending reviews", value: `${pending.length}`, color: "text-orange-500" },
            ].map((s) => (
              <div key={s.label} className="bg-gray-50 rounded-xl px-4 py-3 text-center">
                <p className={`text-lg font-extrabold ${s.color}`}>{s.value}</p>
                <p className="text-[11px] text-gray-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex border-b border-gray-100">
          {(["pending", "received"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 sm:flex-none sm:px-8 py-4 text-sm font-semibold relative transition-colors capitalize ${
                tab === t ? "text-green-700" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {t === "pending"
                ? `Pending Reviews${pending.length > 0 ? ` (${pending.length})` : ""}`
                : `Received Reviews (${RECEIVED_REVIEWS.length})`}
              {tab === t && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-600 rounded-full" />
              )}
              {t === "pending" && pending.length > 0 && (
                <span className="ml-2 inline-flex items-center justify-center w-5 h-5 text-[10px] font-bold bg-orange-500 text-white rounded-full">
                  {pending.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ── Pending Tab ── */}
        {tab === "pending" && (
          <div>
            {pending.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center px-6">
                <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mb-3">
                  <svg className="w-7 h-7 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-gray-700">All caught up!</p>
                <p className="text-xs text-gray-400 mt-1">No pending reviews at the moment.</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {pending.map((project) => (
                  <div key={project.id} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50/60 transition-colors">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${project.employerColor} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                      {project.employerInitials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">{project.projectTitle}</p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {project.employer} · Completed {project.completedAt} · {project.budget}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        project.deadline.includes("today")
                          ? "bg-red-100 text-red-600"
                          : project.deadline.includes("2 days")
                          ? "bg-orange-100 text-orange-600"
                          : "bg-blue-50 text-blue-600"
                      }`}>
                        {project.deadline}
                      </span>
                      <button
                        onClick={() => setActiveModal(project)}
                        className="text-sm font-semibold bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition-colors"
                      >
                        Write Review
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Verification notice */}
            <div className="mx-5 mb-5 mt-2 flex items-start gap-2.5 p-3.5 bg-blue-50 rounded-xl border border-blue-100">
              <svg className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-xs text-blue-700 leading-relaxed">
                <span className="font-semibold">Verified reviews only.</span> You can only review employers from projects you have completed on WinkGetJob. Reviews expire 14 days after project completion.
              </p>
            </div>
          </div>
        )}

        {/* ── Received Tab ── */}
        {tab === "received" && (
          <div className="divide-y divide-gray-50">
            {RECEIVED_REVIEWS.map((review) => (
              <div key={review.id} className="px-5 py-5 hover:bg-gray-50/50 transition-colors">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-full ${review.reviewerColor} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                    {review.reviewerInitials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{review.reviewer}</p>
                        <p className="text-xs text-gray-400">{review.reviewerRole}</p>
                      </div>
                      <span className="text-xs text-gray-400 shrink-0">{review.date}</span>
                    </div>
                    <p className="text-xs text-gray-400 mb-2">{review.projectTitle}</p>
                    <Stars value={review.rating} />
                    <p className="text-sm text-gray-600 leading-relaxed mt-2">{review.feedback}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {review.tags.map((tag) => (
                        <span key={tag} className="text-xs font-medium bg-green-50 text-green-700 border border-green-100 px-2.5 py-0.5 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Modal ── */}
      {activeModal && (
        <ReviewModal
          project={activeModal}
          onClose={() => setActiveModal(null)}
          onSubmit={handleReviewSubmit}
        />
      )}
    </div>
  );
}
