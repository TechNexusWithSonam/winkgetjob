"use client";

import { useEmployerShortlistOptional } from "@/lib/hooks/useEmployerShortlist";

type SaveToShortlistButtonProps = {
  freelancerId: string;
  redirectPath?: string;
  variant?: "full" | "compact" | "icon";
  className?: string;
  savedLabel?: string;
};

export default function SaveToShortlistButton({
  freelancerId,
  redirectPath,
  variant = "compact",
  className = "",
  savedLabel,
}: SaveToShortlistButtonProps) {
  const shortlist = useEmployerShortlistOptional();
  if (!shortlist?.isEmployer) return null;

  const saved = shortlist.isSaved(freelancerId);
  const path = redirectPath ?? (typeof window !== "undefined" ? window.location.pathname + window.location.search : "/freelancers");

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    shortlist.toggleSave(String(freelancerId), path);
  };

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={saved ? "Remove from shortlist" : "Save to shortlist"}
        className={`pointer-events-auto relative z-[2] w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-all ${
          saved ? "border-green-300 bg-green-50 text-green-700" : "border-gray-200 text-gray-500 hover:bg-gray-50"
        } ${className}`}
      >
        <svg className="w-4 h-4" fill={saved ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
        </svg>
      </button>
    );
  }

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={`pointer-events-auto relative z-[2] w-full py-2.5 rounded-xl border text-sm font-medium transition-all flex items-center justify-center gap-2 ${
          saved ? "border-green-300 bg-green-50 text-green-700" : "border-gray-100 text-gray-500 hover:bg-gray-50"
        } ${className}`}
      >
        <svg className="w-4 h-4" fill={saved ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
        </svg>
        {saved ? (savedLabel ?? "Saved to Shortlist") : "Save to Shortlist"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`pointer-events-auto relative z-[2] shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors ${
        saved
          ? "border-green-300 bg-green-50 text-green-700"
          : "border-gray-200 text-gray-600 hover:bg-gray-50"
      } ${className}`}
    >
      {saved ? (savedLabel ?? "Saved") : "Save to Shortlist"}
    </button>
  );
}
