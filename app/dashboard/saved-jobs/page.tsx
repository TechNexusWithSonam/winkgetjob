"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProfileAvatar from "@/app/components/ProfileAvatar";
import { formatSalaryRange } from "@/lib/formatBudget";
import { resolveMediaUrl } from "@/lib/mediaUrl";
import { useSeekerSavedJobs } from "@/lib/hooks/useSeekerSavedJobs";

interface SavedJob {
  id: string;
  title: string;
  postingType?: "job" | "task";
  company: string;
  location: string;
  budget: number;
  budgetMax?: number | null;
  budgetType: string;
  salaryType?: string;
  workMode: string;
  experience: string;
  postedAt: string;
  initials: string;
  avatarColor: string;
  companyLogoUrl?: string | null;
  isVerified?: boolean;
  status?: string;
}

const AVATAR_BG: Record<string, string> = {
  blue: "bg-blue-500", green: "bg-green-500", purple: "bg-purple-500", orange: "bg-orange-500",
  pink: "bg-pink-500", teal: "bg-teal-500", red: "bg-red-500", indigo: "bg-indigo-500",
};

function resolveAvatarClass(color: string) {
  if (!color) return "bg-gray-500";
  if (color.startsWith("bg-")) return color;
  return AVATAR_BG[color] || "bg-gray-500";
}

function formatPostedAt(value: string) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  const diff = Date.now() - d.getTime();
  const days = Math.floor(diff / 86_400_000);
  if (days < 1) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 30) return `${days} days ago`;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function SavedJobsPage() {
  const { isSaved, toggleSave } = useSeekerSavedJobs(true);
  const [jobs, setJobs] = useState<SavedJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setLoading(true);
    fetch("/api/user/jobs/saved?limit=50", { credentials: "include", cache: "no-store" })
      .then((r) => r.json())
      .then((res) => {
        if (res.success && Array.isArray(res.data)) {
          setJobs(
            res.data.map((j: SavedJob & { avatarColor?: string; companyLogoUrl?: string | null }) => ({
              ...j,
              id: String(j.id),
              avatarColor: resolveAvatarClass(j.avatarColor || ""),
              companyLogoUrl: j.companyLogoUrl ? resolveMediaUrl(j.companyLogoUrl) : null,
            })),
          );
          setTotal(res.pagination?.total ?? res.data.length);
        } else {
          setJobs([]);
          setTotal(0);
        }
      })
      .catch(() => {
        setJobs([]);
        setTotal(0);
      })
      .finally(() => setLoading(false));
  }, []);

  async function handleUnsave(jobId: string) {
    const ok = await toggleSave(jobId);
    if (ok) {
      setJobs((prev) => prev.filter((j) => j.id !== jobId));
      setTotal((t) => Math.max(0, t - 1));
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Saved Jobs</h1>
          <p className="text-sm text-gray-500 mt-0.5">Jobs you bookmarked to review later</p>
        </div>
        <Link
          href="/jobs"
          className="inline-flex items-center gap-2 bg-green-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors"
        >
          Browse Jobs
        </Link>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-4">
        <p className="text-2xl font-extrabold text-green-700">{loading ? "—" : total}</p>
        <p className="text-xs font-medium text-gray-500 mt-0.5">Saved job{total === 1 ? "" : "s"}</p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-28 rounded-2xl bg-gray-100 animate-pulse" />
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
          <p className="text-4xl mb-3">🔖</p>
          <h2 className="text-lg font-bold text-gray-900 mb-2">No saved jobs yet</h2>
          <p className="text-sm text-gray-500 mb-6">Save jobs while browsing to find them here later.</p>
          <Link href="/jobs" className="inline-flex bg-green-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors">
            Find Work
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl border border-gray-100 p-5 hover:border-green-200 hover:shadow-sm transition-all"
            >
              <div className="flex gap-4">
                <ProfileAvatar
                  avatarUrl={job.companyLogoUrl}
                  initials={job.initials}
                  avatarColor={job.avatarColor}
                  className="w-12 h-12 rounded-xl shrink-0"
                  textClassName="text-sm font-bold"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full shadow-sm ${job.postingType === "task" ? "bg-purple-600 text-white" : "bg-blue-600 text-white"}`}>
                          {job.postingType === "task" ? "TASK" : "JOB"}
                        </span>
                        <Link href={`/jobs/${job.id}`} className="text-base font-semibold text-gray-900 hover:text-green-700 transition-colors line-clamp-2">
                          {job.title}
                        </Link>
                      </div>
                      <p className="text-sm text-gray-500 mt-0.5">{job.company} · {job.location}</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{job.workMode}</span>
                        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{job.experience}</span>
                        {job.status && job.status !== "Active" && (
                          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-100">{job.status}</span>
                        )}
                      </div>
                    </div>
                    <div className="text-left sm:text-right shrink-0">
                      <p className="text-lg font-extrabold text-gray-900">
                        {formatSalaryRange(job.budget, job.budgetMax, job.salaryType, job.budgetType)}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">{formatPostedAt(job.postedAt)}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-4">
                    <Link
                      href={`/jobs/${job.id}`}
                      className="text-sm font-semibold text-white bg-green-600 hover:bg-green-700 px-4 py-2 rounded-xl transition-colors"
                    >
                      View Job
                    </Link>
                    <button
                      type="button"
                      onClick={() => void handleUnsave(job.id)}
                      className={`text-sm font-semibold px-4 py-2 rounded-xl border transition-colors ${
                        isSaved(job.id)
                          ? "border-green-300 bg-green-50 text-green-700"
                          : "border-gray-200 text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {isSaved(job.id) ? "Saved" : "Save"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
