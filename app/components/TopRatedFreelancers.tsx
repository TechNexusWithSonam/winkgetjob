"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import FreelancerCarousel, { type Freelancer } from "./FreelancerCarousel";

export function TopRatedFreelancersSkeleton() {
  return (
    <section className="py-12 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <div className="h-6 bg-gray-200 rounded-full w-32 mb-3 animate-pulse" />
            <div className="h-8 bg-gray-200 rounded w-64 mb-2 animate-pulse" />
            <div className="h-5 bg-gray-200 rounded w-80 animate-pulse" />
          </div>
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 bg-gray-200 rounded-full animate-pulse" />
            <div className="h-9 w-9 bg-gray-200 rounded-full animate-pulse" />
            <div className="h-11 bg-gray-200 rounded-xl w-28 animate-pulse" />
          </div>
        </div>
        <div className="flex gap-6 overflow-hidden">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="shrink-0 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-white rounded-2xl border border-gray-100 p-5 sm:p-6 animate-pulse"
            >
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
  const [freelancers, setFreelancers] = useState<Freelancer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/v1/freelancers?sortBy=rating&limit=8")
      .then((r) => r.json())
      .then((res) => { if (res.success && res.data) setFreelancers(res.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <TopRatedFreelancersSkeleton />;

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
        <FreelancerCarousel freelancers={freelancers} />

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
