"use client";

import { useState, useEffect } from "react";
import ProfileAvatar from "@/app/components/ProfileAvatar";

interface ReceivedReview {
  id: string;
  projectTitle: string;
  reviewer: string;
  reviewerRole: string;
  reviewerInitials: string;
  reviewerColor: string;
  reviewerAvatarUrl?: string | null;
  rating: number;
  feedback: string;
  date: string;
  tags: string[];
}

interface ReviewSummary { averageRating: number; totalReviews: number; distribution: Record<string, number>; }

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

const EMPLOYER_GRADIENTS = [
  "from-indigo-500 to-blue-600",
  "from-purple-500 to-violet-600",
  "from-teal-500 to-cyan-600",
  "from-rose-500 to-pink-600",
];

function reviewerInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase() || "?";
}

function reviewerColor(name: string) {
  const code = name.split("").reduce((s, c) => s + c.charCodeAt(0), 0);
  return `bg-gradient-to-br ${EMPLOYER_GRADIENTS[code % EMPLOYER_GRADIENTS.length]}`;
}

function formatReviewDate(value: unknown) {
  if (!value) return "";
  const d = new Date(String(value));
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function mapReceivedReview(row: Record<string, unknown>, index: number): ReceivedReview {
  const reviewer = String(row.reviewer ?? row.reviewerName ?? "Employer");
  return {
    id: String(row.id ?? row.reviewId ?? `review-${index}`),
    projectTitle: String(row.projectTitle ?? row.jobTitle ?? "Project"),
    reviewer,
    reviewerRole: String(row.reviewerRole ?? "Employer"),
    reviewerInitials: reviewerInitials(reviewer),
    reviewerColor: reviewerColor(reviewer),
    reviewerAvatarUrl: (row.reviewerAvatarUrl as string | null) ?? null,
    rating: Number(row.rating ?? row.overallRating) || 0,
    feedback: String(row.feedback ?? ""),
    date: formatReviewDate(row.date ?? row.submittedAt),
    tags: Array.isArray(row.tags) ? (row.tags as string[]) : [],
  };
}

function Stars({ value, size = "sm" }: { value: number; size?: "sm" | "md" | "lg" }) {
  const cls = size === "lg" ? "w-8 h-8" : size === "md" ? "w-5 h-5" : "w-4 h-4";
  const rounded = Math.round(value);
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`${cls} transition-colors ${i <= rounded ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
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

export default function FreelancerReviewsPage() {
  const [received, setReceived] = useState<ReceivedReview[]>([]);
  const [summary, setSummary] = useState<ReviewSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/user/reviews/received")
      .then((r) => r.json())
      .then((res) => {
        const raw = Array.isArray(res.data) ? res.data : [];
        setReceived(raw.map((row: Record<string, unknown>, index: number) => mapReceivedReview(row, index)));
        setSummary(res.summary ?? null);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const avgRating = summary?.averageRating ?? 0;
  const totalReviews = summary?.totalReviews ?? received.length;
  const dist = summary?.distribution ?? {};
  const ratingDist = [5, 4, 3, 2, 1].map((star) => ({
    star,
    pct: totalReviews > 0 ? Math.round(((dist[String(star)] ?? 0) / totalReviews) * 100) : 0,
  }));

  return (
    <div className="space-y-6 max-w-[860px]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-gray-900">Reviews & Ratings</h1>
          <p className="text-sm text-gray-400 mt-0.5">Reviews from employers you have worked with</p>
        </div>
        <div className="flex items-center gap-2 bg-green-50 border border-green-100 px-3.5 py-2 rounded-xl self-start sm:self-auto">
          <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-sm font-bold text-green-700">{avgRating.toFixed(1)}</span>
          <span className="text-xs text-green-600">avg · {totalReviews} reviews</span>
        </div>
      </div>

      {loading ? <Skeleton className="h-32" /> : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center gap-8 flex-wrap">
            <div className="text-center shrink-0">
              <p className="text-5xl font-extrabold text-gray-900">{avgRating.toFixed(1)}</p>
              <Stars value={avgRating} size="md" />
              <p className="text-xs text-gray-400 mt-1">{totalReviews} total reviews</p>
            </div>
            <div className="flex-1 min-w-[180px] space-y-1.5">
              {ratingDist.map(({ star, pct }) => <RatingBar key={star} star={star} pct={pct} />)}
            </div>
            <div className="grid grid-cols-2 gap-3 shrink-0">
              {[
                { label: "5-star reviews", value: `${ratingDist[0].pct}%`, color: "text-green-600" },
                { label: "4-star reviews", value: `${ratingDist[1].pct}%`, color: "text-blue-600" },
                { label: "3-star reviews", value: `${ratingDist[2].pct}%`, color: "text-purple-600" },
                { label: "Total received", value: `${totalReviews}`, color: "text-orange-500" },
              ].map((s) => (
                <div key={s.label} className="bg-gray-50 rounded-xl px-4 py-3 text-center">
                  <p className={`text-lg font-extrabold ${s.color}`}>{s.value}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="text-sm font-bold text-gray-900">Received Reviews ({received.length})</h2>
        </div>
        <div className="divide-y divide-gray-50">
          {loading ? (
            <div className="p-4 space-y-3">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-24" />)}</div>
          ) : received.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center px-6">
              <p className="text-sm font-semibold text-gray-700">No reviews yet</p>
              <p className="text-xs text-gray-400 mt-1">Reviews from employers will appear here.</p>
            </div>
          ) : (
            received.map((review) => (
              <div key={review.id} className="px-5 py-5 hover:bg-gray-50/50 transition-colors">
                <div className="flex items-start gap-3">
                  <ProfileAvatar
                    avatarUrl={review.reviewerAvatarUrl}
                    initials={review.reviewerInitials}
                    avatarColor={review.reviewerColor}
                    className="w-10 h-10 rounded-full shrink-0"
                    textClassName="text-sm font-bold"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{review.reviewer}</p>
                        <p className="text-xs text-gray-400">{review.reviewerRole}</p>
                      </div>
                      <span className="text-xs text-gray-400 shrink-0">{review.date}</span>
                    </div>
                    <p className="text-xs text-gray-500 mb-2">{review.projectTitle}</p>
                    <Stars value={review.rating} />
                    <p className="text-sm text-gray-600 leading-relaxed mt-2">{review.feedback}</p>
                    {review.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {review.tags.map((tag, tagIdx) => (
                          <span key={`${review.id}-tag-${tagIdx}`} className="text-xs font-medium bg-green-50 text-green-700 border border-green-100 px-2.5 py-0.5 rounded-full">{tag}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
