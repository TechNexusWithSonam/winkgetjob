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

interface MissingSection { field: string; label: string; href: string; }

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-gray-100 rounded-xl ${className}`} />;
}

export default function ResumePage() {
  const [data, setData] = useState<ResumeData | null>(null);
  const [missing, setMissing] = useState<MissingSection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState("");
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch("/api/user/profile").then((r) => { if (!r.ok) throw new Error("failed"); return r.json(); }),
      fetch("/api/user/resume/status").then((r) => r.ok ? r.json() : { missing: [] }).catch(() => ({ missing: [] })),
    ])
      .then(([p, status]: [ProfileResponse, { missing: MissingSection[] }]) => {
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
        setMissing(status.missing ?? []);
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
          onClick={handleDownload}
          disabled={!data || downloading}
          className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white text-sm font-semibold rounded-xl hover:bg-green-700 transition-colors disabled:opacity-50"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          {downloading ? "Generating…" : "Download PDF"}
        </button>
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
      ) : (
        <>
          {missing.length > 0 && !dismissed && (
            <div className="max-w-4xl mx-auto bg-blue-50 border border-blue-200 rounded-2xl p-5 sm:p-6 print:hidden">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-lg shrink-0">💡</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-blue-900">
                    Your resume has been generated using the information currently available.
                  </p>
                  <p className="text-sm text-blue-800 mt-1">
                    To create a stronger and more complete resume, please add the missing sections below.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {missing.map((m) => (
                      <Link
                        key={m.field}
                        href={m.href}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 bg-white border border-blue-200 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors"
                      >
                        {m.label}
                        <span className="text-blue-400">·</span>
                        Complete Now
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                      </Link>
                    ))}
                  </div>
                </div>
                <button onClick={() => setDismissed(true)} className="text-blue-300 hover:text-blue-600 transition-colors shrink-0" title="Dismiss">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            </div>
          )}

          <ResumeView data={data} />
        </>
      )}
    </div>
  );
}
