"use client";

import { useEffect, useState } from "react";
import ResumeView, { ResumeData } from "@/app/components/ResumeView";

interface ProfileResponse {
  name: string;
  title?: string;
  email?: string;
  phone?: string;
  location?: string;
  bio?: string;
  skills?: string[];
  languages?: string[];
  experience?: string;
  hourlyRate?: number;
  availability?: string;
  website?: string;
  linkedin?: string;
  github?: string;
  rating?: number;
  totalReviews?: number;
  memberSince?: string | null;
  portfolio?: { title: string; description: string }[];
  stats?: { jobsDone?: number };
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-gray-100 rounded-xl ${className}`} />;
}

export default function ResumePage() {
  const [data, setData] = useState<ResumeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/user/profile")
      .then((r) => {
        if (!r.ok) throw new Error("failed");
        return r.json();
      })
      .then((p: ProfileResponse) => {
        setData({
          name: p.name,
          title: p.title,
          email: p.email,
          phone: p.phone,
          location: p.location,
          bio: p.bio,
          skills: p.skills ?? [],
          languages: p.languages ?? [],
          experience: p.experience,
          hourlyRate: p.hourlyRate,
          availability: p.availability,
          website: p.website,
          linkedin: p.linkedin,
          github: p.github,
          portfolio: p.portfolio ?? [],
          rating: p.rating,
          totalReviews: p.totalReviews,
          jobsDone: p.stats?.jobsDone,
          memberSince: p.memberSince,
        });
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Your Resume</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            Automatically generated from your profile — keep your profile up to date to keep this current.
          </p>
        </div>
        <button
          onClick={() => window.print()}
          disabled={!data}
          className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white text-sm font-semibold rounded-xl hover:bg-green-700 transition-colors disabled:opacity-50"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a1 1 0 001-1v-4a1 1 0 00-1-1H9a1 1 0 00-1 1v4a1 1 0 001 1zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          Print / Save as PDF
        </button>
      </div>

      {loading ? (
        <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-gray-100 shadow-sm p-8 sm:p-10 space-y-4">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-24" />
          <Skeleton className="h-24" />
        </div>
      ) : error || !data ? (
        <div className="max-w-3xl mx-auto text-center py-16 text-gray-400 text-sm">
          Couldn&apos;t load your resume right now. Please try again later.
        </div>
      ) : (
        <ResumeView data={data} />
      )}
    </div>
  );
}
