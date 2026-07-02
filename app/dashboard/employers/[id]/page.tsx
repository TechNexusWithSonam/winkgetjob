"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { resolveMediaUrl } from "@/lib/mediaUrl";

interface EmployerReview {
  freelancer: string;
  initials: string;
  rating: number;
  comment: string;
  project: string;
  date: string;
}

interface EmployerProfile {
  id: string;
  name: string;
  initials: string;
  avatarBg: string;
  avatarUrl?: string | null;
  tagline: string;
  location: string;
  memberSince: string;
  website?: string;
  industry: string;
  companySize: string;
  totalJobs: number;
  activeJobs: number;
  avgRating: number;
  totalReviews: number;
  hireRate: number;
  about: string;
  skills: string[];
  reviews: EmployerReview[];
}

const AVATAR_BG: Record<string, string> = {
  blue: "bg-blue-100 text-blue-700", green: "bg-green-100 text-green-700", purple: "bg-purple-100 text-purple-700",
  orange: "bg-orange-100 text-orange-700", pink: "bg-pink-100 text-pink-700", teal: "bg-teal-100 text-teal-700",
  red: "bg-red-100 text-red-700", indigo: "bg-indigo-100 text-indigo-700",
};

function resolveAvatarBg(color: string) {
  if (!color) return "bg-gray-100 text-gray-700";
  if (color.startsWith("bg-")) return color;
  return AVATAR_BG[color] || "bg-gray-100 text-gray-700";
}

function formatMemberSince(value: string) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
}

function mapEmployerFromApi(d: Record<string, unknown>): EmployerProfile {
  return {
    id: String(d.id),
    name: String(d.name || ""),
    initials: String(d.initials || "??"),
    avatarBg: resolveAvatarBg(String(d.avatarColor || "blue")),
    avatarUrl: d.avatarUrl ? resolveMediaUrl(String(d.avatarUrl)) : null,
    tagline: String(d.tagline || (d.about ? String(d.about).slice(0, 120) : "")),
    location: String(d.location || ""),
    memberSince: formatMemberSince(String(d.memberSince || "")),
    website: d.website ? String(d.website) : undefined,
    industry: String(d.industry || d.category || ""),
    companySize: String(d.companySize || ""),
    totalJobs: Number(d.totalJobs) || 0,
    activeJobs: Number(d.activeJobs) || 0,
    avgRating: Number(d.avgRating) || 0,
    totalReviews: Number(d.reviewCount) || 0,
    hireRate: Number(d.hireRate) || 0,
    about: String(d.about || d.description || ""),
    skills: Array.isArray(d.skills) ? (d.skills as string[]) : Array.isArray(d.services) ? (d.services as string[]) : [],
    reviews: Array.isArray(d.reviews) ? (d.reviews as EmployerReview[]) : [],
  };
}

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  const cls = size === "md" ? "w-4 h-4" : "w-3.5 h-3.5";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`${cls} ${i <= Math.floor(rating) ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-gray-100 rounded-2xl ${className}`} />;
}

export default function EmployerProfilePage() {
  const { id } = useParams<{ id: string }>();
  const [employer, setEmployer] = useState<EmployerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetch(`/api/v1/employers/${id}`)
      .then((r) => r.json())
      .then((res) => {
        if (res.success && res.data) {
          setEmployer(mapEmployerFromApi(res.data as Record<string, unknown>));
        } else {
          setEmployer(null);
          setError(res.error?.message || "This employer profile may not exist.");
        }
      })
      .catch(() => {
        setEmployer(null);
        setError("Could not load employer profile.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-32" />
        <Skeleton className="h-48" />
      </div>
    );
  }

  if (!employer) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="text-5xl mb-4">🔍</p>
        <h1 className="text-xl font-bold text-gray-900 mb-2">Employer Not Found</h1>
        <p className="text-gray-500 text-sm mb-6">{error}</p>
        <Link href="/dashboard/jobs" className="bg-green-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors text-sm">
          Back to My Jobs
        </Link>
      </div>
    );
  }

  const ratingColor = employer.totalReviews === 0 ? "text-gray-400" : employer.avgRating >= 4.5 ? "text-green-600" : employer.avgRating >= 3.5 ? "text-amber-600" : "text-red-500";

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-gray-400">
        <Link href="/dashboard/jobs" className="hover:text-green-600 transition-colors flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          My Jobs
        </Link>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-gray-700 font-medium truncate max-w-xs">{employer.name}</span>
      </nav>

      {/* Hero card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="h-20 bg-gradient-to-r from-green-500 to-emerald-600" />
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-8 mb-5">
            {employer.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={employer.avatarUrl} alt={employer.name} className="w-16 h-16 rounded-2xl border-4 border-white shadow-md object-cover shrink-0" />
            ) : (
              <div className={`w-16 h-16 rounded-2xl border-4 border-white shadow-md flex items-center justify-center text-lg font-bold shrink-0 ${employer.avatarBg}`}>
                {employer.initials}
              </div>
            )}
            <Link
              href="/dashboard/messages"
              className="text-sm font-semibold text-white bg-green-600 hover:bg-green-700 px-4 py-2 rounded-xl transition-colors shadow-sm shrink-0"
            >
              Message Employer
            </Link>
          </div>
          <h1 className="text-xl font-extrabold text-gray-900">{employer.name}</h1>
          {employer.tagline && <p className="text-sm text-gray-500 mt-0.5">{employer.tagline}</p>}
          <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-gray-500">
            {employer.location && (
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {employer.location}
              </span>
            )}
            {employer.memberSince && (
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Member since {employer.memberSince}
              </span>
            )}
            {employer.website && (
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" />
                </svg>
                {employer.website}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left */}
        <div className="lg:col-span-2 space-y-6">
          {/* About */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-3">About</h2>
            <p className="text-sm text-gray-600 leading-relaxed">{employer.about || "No description added yet."}</p>
            {employer.skills.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
                {employer.skills.map((skill) => (
                  <span key={skill} className="bg-green-50 text-green-700 border border-green-200 text-xs font-medium px-2.5 py-1 rounded-lg">
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-gray-900">Freelancer Reviews</h2>
              <div className="flex items-center gap-1.5">
                <StarRating rating={employer.avgRating} size="md" />
                <span className={`text-sm font-bold ${ratingColor}`}>{employer.totalReviews > 0 ? employer.avgRating : "—"}</span>
                <span className="text-xs text-gray-400">({employer.totalReviews})</span>
              </div>
            </div>
            {employer.reviews.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-6">No reviews yet.</p>
            ) : (
              <div className="space-y-4">
                {employer.reviews.map((review, idx) => (
                  <div key={idx} className="border border-gray-100 rounded-xl p-4">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-xs font-bold shrink-0">
                          {review.initials}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{review.freelancer}</p>
                          <p className="text-xs text-gray-400">{review.project}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <StarRating rating={review.rating} />
                        <span className="text-xs text-gray-400">{review.date}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-5">
          {/* Stats */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-bold text-gray-900 text-sm mb-4">Employer Stats</h3>
            <div className="space-y-3">
              {[
                { label: "Total Jobs Posted", value: employer.totalJobs, icon: "📋" },
                { label: "Active Jobs", value: employer.activeJobs, icon: "🟢" },
                { label: "Hire Rate", value: employer.hireRate ? `${employer.hireRate}%` : "—", icon: "📊" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 flex items-center gap-1.5">
                    <span>{stat.icon}</span>
                    {stat.label}
                  </span>
                  <span className="text-sm font-bold text-gray-900">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Company Info */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-bold text-gray-900 text-sm mb-4">Company Info</h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-500">Industry</span>
                <span className="font-medium text-gray-700 text-right max-w-[55%]">{employer.industry || "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Company Size</span>
                <span className="font-medium text-gray-700">{employer.companySize || "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Location</span>
                <span className="font-medium text-gray-700">{employer.location || "—"}</span>
              </div>
            </div>
          </div>

          {/* Rating breakdown */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-bold text-gray-900 text-sm mb-3">Overall Rating</h3>
            <div className="flex items-center gap-3">
              <span className={`text-3xl font-extrabold ${ratingColor}`}>{employer.totalReviews > 0 ? employer.avgRating : "—"}</span>
              <div>
                <StarRating rating={employer.avgRating} size="md" />
                <p className="text-xs text-gray-400 mt-1">{employer.totalReviews} reviews</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
