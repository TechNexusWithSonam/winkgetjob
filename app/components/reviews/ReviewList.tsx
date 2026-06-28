"use client";

import ReviewStars from "./ReviewStars";

export interface ReviewListItem {
  id?: string;
  reviewerName: string;
  rating: number;
  feedback: string;
  jobTitle?: string;
  date?: string;
  initials?: string;
}

interface ReviewListProps {
  title?: string;
  reviews: ReviewListItem[];
  emptyMessage?: string;
}

export default function ReviewList({
  title = "Reviews",
  reviews,
  emptyMessage = "No reviews yet.",
}: ReviewListProps) {
  if (!reviews.length) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
        <h2 className="font-bold text-gray-900 text-base mb-2">{title}</h2>
        <p className="text-sm text-gray-500">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
      <h2 className="font-bold text-gray-900 text-base mb-4">{title}</h2>
      <div className="space-y-4">
        {reviews.map((review, idx) => {
          const initials =
            review.initials ||
            review.reviewerName
              .split(/\s+/)
              .map((p) => p[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();
          return (
            <div key={review.id ?? idx} className="border-b border-gray-50 last:border-0 pb-4 last:pb-0">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{review.reviewerName}</p>
                    {review.jobTitle && <p className="text-xs text-gray-400 truncate">{review.jobTitle}</p>}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <ReviewStars rating={review.rating} />
                  {review.date && <p className="text-xs text-gray-400 mt-0.5">{review.date}</p>}
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">{review.feedback}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
