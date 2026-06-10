import Link from "next/link";
import { getTopRatedFreelancers } from "../lib/data";
import type { Freelancer } from "../lib/data";

function getBadges(f: Freelancer) {
  const badges: Array<{ label: string; cls: string }> = [];
  if (f.rating >= 4.9) {
    badges.push({ label: "Top Rated", cls: "bg-amber-50 text-amber-700 border border-amber-200" });
  }
  if (f.experience === "Expert") {
    badges.push({ label: "Expert", cls: "bg-purple-50 text-purple-700 border border-purple-200" });
  }
  if (f.successRate >= 97) {
    badges.push({ label: "Verified", cls: "bg-emerald-50 text-emerald-700 border border-emerald-200" });
  }
  return badges.slice(0, 2);
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`w-3.5 h-3.5 ${i <= Math.floor(rating) ? "text-yellow-400" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function FreelancerCard({ freelancer }: { freelancer: Freelancer }) {
  const badges = getBadges(freelancer);
  return (
    <div className="bg-white rounded-2xl border border-gray-100 hover:shadow-xl hover:border-green-200 hover:-translate-y-1.5 transition-all duration-300 group flex flex-col p-5 sm:p-6">
      {/* Badges */}
      {badges.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {badges.map((badge) => (
            <span
              key={badge.label}
              className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${badge.cls}`}
            >
              {badge.label === "Top Rated" && (
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              )}
              {badge.label === "Verified" && (
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              )}
              {badge.label === "Expert" && (
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              )}
              {badge.label}
            </span>
          ))}
        </div>
      )}

      {/* Avatar + Name + Status */}
      <div className="flex items-start gap-3 mb-4">
        <div
          className={`w-14 h-14 rounded-2xl ${freelancer.avatarColor} flex items-center justify-center text-white font-bold text-base shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-300`}
        >
          {freelancer.initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-bold text-gray-900 text-base leading-tight group-hover:text-green-700 transition-colors truncate">
                {freelancer.name}
              </h3>
              <p className="text-sm text-gray-500 mt-0.5 truncate">{freelancer.role}</p>
            </div>
            <span
              className={`text-xs font-semibold px-2 py-1 rounded-full shrink-0 ${
                freelancer.available ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
              }`}
            >
              {freelancer.available ? "Available" : "Busy"}
            </span>
          </div>
        </div>
      </div>

      {/* Rating + Location */}
      <div className="flex flex-wrap items-center gap-3 mb-3">
        <div className="flex items-center gap-1.5">
          <StarRating rating={freelancer.rating} />
          <span className="text-sm font-bold text-gray-900">{freelancer.rating.toFixed(1)}</span>
          <span className="text-xs text-gray-400">({freelancer.reviews} reviews)</span>
        </div>
        <span className="text-xs text-gray-400 flex items-center gap-1">
          <svg className="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {freelancer.location}
        </span>
      </div>

      {/* Bio */}
      <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed mb-4 flex-1">
        {freelancer.bio}
      </p>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {freelancer.skills.slice(0, 3).map((skill) => (
          <span key={skill} className="text-xs bg-gray-50 text-gray-600 border border-gray-100 px-2.5 py-1 rounded-lg">
            {skill}
          </span>
        ))}
        {freelancer.skills.length > 3 && (
          <span className="text-xs text-gray-400 px-2 py-1">+{freelancer.skills.length - 3}</span>
        )}
      </div>

      {/* Stats row */}
      <div className="flex items-center justify-between py-3 border-t border-gray-100 mb-4">
        <div>
          <span className="text-lg font-extrabold text-gray-900">₹{freelancer.rate.toLocaleString()}</span>
          <span className="text-sm text-gray-400">/hr</span>
        </div>
        <div className="text-right text-xs text-gray-400">
          <span className="font-semibold text-gray-700">{freelancer.completedJobs}</span> jobs ·{" "}
          <span className="font-semibold text-gray-700">{freelancer.successRate}%</span> success
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2">
        <Link
          href={`/freelancers/${freelancer.id}`}
          className="flex-1 text-center text-sm font-semibold text-green-600 border border-green-200 px-4 py-2.5 rounded-xl hover:bg-green-50 transition-colors"
        >
          View Profile
        </Link>
        <Link
          href={`/freelancers/${freelancer.id}`}
          className="flex-1 text-center text-sm font-semibold bg-green-600 text-white px-4 py-2.5 rounded-xl hover:bg-green-700 transition-colors"
        >
          Hire Now
        </Link>
      </div>
    </div>
  );
}

export function TopRatedFreelancersSkeleton() {
  return (
    <section className="py-12 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <div className="h-6 bg-gray-200 rounded-full w-32 mb-3 animate-pulse" />
            <div className="h-8 bg-gray-200 rounded w-64 mb-2 animate-pulse" />
            <div className="h-5 bg-gray-200 rounded w-80 animate-pulse" />
          </div>
          <div className="h-11 bg-gray-200 rounded-xl w-48 animate-pulse" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-6 animate-pulse">
              <div className="flex gap-2 mb-4">
                <div className="h-6 bg-gray-200 rounded-full w-24" />
                <div className="h-6 bg-gray-200 rounded-full w-20" />
              </div>
              <div className="flex items-start gap-3 mb-4">
                <div className="w-14 h-14 bg-gray-200 rounded-2xl shrink-0" />
                <div className="flex-1 space-y-2 pt-1">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                </div>
              </div>
              <div className="flex gap-3 mb-3">
                <div className="h-4 bg-gray-200 rounded w-28" />
                <div className="h-4 bg-gray-200 rounded w-20" />
              </div>
              <div className="h-3 bg-gray-200 rounded w-full mb-2" />
              <div className="h-3 bg-gray-200 rounded w-5/6 mb-4" />
              <div className="flex gap-1.5 mb-4">
                <div className="h-6 bg-gray-200 rounded-lg w-16" />
                <div className="h-6 bg-gray-200 rounded-lg w-16" />
                <div className="h-6 bg-gray-200 rounded-lg w-16" />
              </div>
              <div className="h-px bg-gray-100 mb-4" />
              <div className="flex gap-2">
                <div className="flex-1 h-10 bg-gray-200 rounded-xl" />
                <div className="flex-1 h-10 bg-gray-200 rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function TopRatedFreelancers() {
  const freelancers = getTopRatedFreelancers(6);

  if (freelancers.length === 0) {
    return (
      <section className="py-12 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 text-sm">No freelancers to display at this time.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-3 border border-amber-200">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Top Rated Talent
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2">
              Hire the Best Freelancers
            </h2>
            <p className="text-gray-400 text-base max-w-xl">
              Hand-picked professionals with 4.8+ ratings, verified reviews, and proven track records across every skill.
            </p>
          </div>
          <Link
            href="/freelancers"
            className="shrink-0 text-green-600 font-semibold text-sm border border-green-200 px-6 py-3 rounded-xl hover:bg-green-50 transition-colors inline-block self-start sm:self-auto"
          >
            View All Freelancers →
          </Link>
        </div>

        {/* Freelancer cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {freelancers.map((freelancer) => (
            <FreelancerCard key={freelancer.id} freelancer={freelancer} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-10 sm:mt-14">
          <p className="text-gray-400 text-sm mb-4">
            Explore thousands of verified professionals across 200+ skills
          </p>
          <Link
            href="/freelancers"
            className="inline-flex items-center gap-2 bg-green-600 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-green-700 transition-colors text-sm shadow-sm hover:shadow-md"
          >
            Browse All Freelancers
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
