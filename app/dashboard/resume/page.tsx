"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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
  education?: ResumeData["education"];
  workExperience?: ResumeData["workExperience"];
  certifications?: ResumeData["certifications"];
  achievements?: string[];
  stats?: { jobsDone?: number };
}

interface MissingField { field: string; label: string; }

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-gray-100 rounded-xl ${className}`} />;
}

export default function ResumePage() {
  const [data, setData] = useState<ResumeData | null>(null);
  const [missing, setMissing] = useState<MissingField[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState("");

  useEffect(() => {
    Promise.all([
      fetch("/api/user/profile").then((r) => { if (!r.ok) throw new Error("failed"); return r.json(); }),
      fetch("/api/user/resume/status").then((r) => r.ok ? r.json() : { ready: true, missing: [] }).catch(() => ({ ready: true, missing: [] })),
    ])
      .then(([p, status]: [ProfileResponse, { ready: boolean; missing: MissingField[] }]) => {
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
          education: p.education ?? [],
          workExperience: p.workExperience ?? [],
          certifications: p.certifications ?? [],
          achievements: p.achievements ?? [],
          rating: p.rating,
          totalReviews: p.totalReviews,
          jobsDone: p.stats?.jobsDone,
          memberSince: p.memberSince,
        });
        setMissing(status.ready ? [] : status.missing);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  async function handleDownload() {
    setDownloading(true);
    setDownloadError("");
    try {
      const res = await fetch("/api/user/resume/pdf?download=1");
      if (!res.ok) {
        setDownloadError("Couldn't generate your resume PDF. Please try again.");
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${(data?.name || "resume").replace(/[^a-z0-9]+/gi, "_")}-resume.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      setDownloadError("Couldn't generate your resume PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  }

  const isReady = missing !== null && missing.length === 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Your Resume</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            Automatically generated from your profile — keep your profile up to date to keep this current.
          </p>
        </div>
        {isReady && (
          <button
            onClick={handleDownload}
            disabled={!data || downloading}
            className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white text-sm font-semibold rounded-xl hover:bg-green-700 transition-colors disabled:opacity-50"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {downloading ? "Generating…" : "Download PDF"}
          </button>
        )}
      </div>

      {downloadError && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3 print:hidden">{downloadError}</p>
      )}

      {loading ? (
        <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-gray-100 shadow-sm p-8 sm:p-10 space-y-4">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-24" />
          <Skeleton className="h-24" />
        </div>
      ) : error || !data ? (
        <div className="max-w-4xl mx-auto text-center py-16 text-gray-400 text-sm">
          Couldn&apos;t load your resume right now. Please try again later.
        </div>
      ) : !isReady ? (
        <div className="max-w-4xl mx-auto bg-amber-50 border border-amber-200 rounded-2xl p-8 sm:p-10 text-center">
          <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">📝</div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Complete your profile to generate a resume</h3>
          <p className="text-sm text-gray-600 mb-5 max-w-md mx-auto">
            We build your resume straight from your profile data. A few required sections are still missing:
          </p>
          <ul className="inline-flex flex-col gap-1.5 text-sm text-amber-800 font-medium mb-6 text-left">
            {(missing ?? []).map((m) => (
              <li key={m.field} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                {m.label}
              </li>
            ))}
          </ul>
          <div>
            <Link href="/dashboard/profile" className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white text-sm font-semibold rounded-xl hover:bg-green-700 transition-colors">
              Complete Your Profile
            </Link>
          </div>
        </div>
      ) : (
        <ResumeView data={data} />
      )}
    </div>
  );
}
