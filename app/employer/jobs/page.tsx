"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type JobStatus = "Active" | "Paused" | "Closed";

interface Job {
  id: string;
  title: string;
  postingType?: "job" | "task";
  category: string;
  budget: string;
  type: string;
  experience: string;
  workMode: string;
  applications: number;
  newApplications: number;
  postedAt: string;
  deadline: string;
  status: JobStatus;
  skills: string[];
  hires: number;
  jobVacancy?: number;
  vacanciesFilled?: number;
}

const STATUS_STYLE: Record<JobStatus, string> = { Active: "bg-green-100 text-green-700", Paused: "bg-amber-100 text-amber-700", Closed: "bg-slate-100 text-slate-500" };
const TYPE_STYLE: Record<string, string> = { Hourly: "bg-blue-100 text-blue-700", Monthly: "bg-violet-100 text-violet-700", "Fixed Price": "bg-cyan-100 text-cyan-700" };

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

export default function MyJobsPage() {
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filter, setFilter] = useState<"All" | JobStatus>("All");
  const [typeFilter, setTypeFilter] = useState<"All" | "job" | "task">("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/employer/jobs")
      .then((r) => r.json())
      .then((d) => setJobs(d.data ?? []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  async function setOpeningStatus(id: string, current: JobStatus, next: "Active" | "Closed") {
    setJobs((prev) => prev.map((j) => j.id === id ? { ...j, status: next } : j));
    const res = await fetch(`/api/employer/jobs/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    }).catch(() => null);
    if (!res?.ok) {
      setJobs((prev) => prev.map((j) => j.id === id ? { ...j, status: current } : j));
    }
  }

  const filtered = jobs.filter((j) => {
    const matchFilter = filter === "All" || j.status === filter;
    const matchType = typeFilter === "All" || (j.postingType ?? "job") === typeFilter;
    const matchSearch = j.title.toLowerCase().includes(search.toLowerCase()) || j.category.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchType && matchSearch;
  });

  const counts = { All: jobs.length, Active: jobs.filter((j) => j.status === "Active").length, Paused: jobs.filter((j) => j.status === "Paused").length, Closed: jobs.filter((j) => j.status === "Closed").length };
  const typeCounts = {
    All: jobs.length,
    job: jobs.filter((j) => (j.postingType ?? "job") === "job").length,
    task: jobs.filter((j) => (j.postingType ?? "job") === "task").length,
  };

  return (
    <div className="space-y-6 max-w-[1200px]">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">My Jobs</h1>
        <p className="text-sm text-slate-400 mt-0.5">{counts.Active} active · {counts.Paused} paused · {counts.Closed} closed</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-1 shadow-sm overflow-x-auto max-w-full">
          {(["All", "Active", "Paused", "Closed"] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${filter === f ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-800"}`}>
              {f} <span className="opacity-60">({counts[f]})</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-1 shadow-sm overflow-x-auto max-w-full">
          {([
            { key: "All", label: "All" },
            { key: "job", label: "Jobs" },
            { key: "task", label: "Tasks" },
          ] as const).map(({ key, label }) => (
            <button key={key} onClick={() => setTypeFilter(key)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${typeFilter === key ? "bg-green-600 text-white" : "text-slate-500 hover:text-slate-800"}`}>
              {label} <span className="opacity-60">({typeCounts[key]})</span>
            </button>
          ))}
        </div>
        <div className="flex-1 relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search jobs by title or category..."
            className="w-full text-sm bg-white border border-slate-200 rounded-lg pl-9 pr-4 py-2.5 shadow-sm outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all" />
        </div>
      </div>

      <div className="space-y-3">
        {loading ? [...Array(3)].map((_, i) => <Skeleton key={i} className="h-36" />) : filtered.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 py-16 text-center">
            <p className="text-4xl mb-3">📭</p>
            <p className="text-slate-600 font-semibold">No jobs found</p>
            <p className="text-slate-400 text-sm mt-1">Try adjusting your filters</p>
          </div>
        ) : filtered.map((job) => {
          const vacancy = job.jobVacancy ?? 1;
          const filled = job.vacanciesFilled ?? job.hires ?? 0;
          const openingStatus: "Active" | "Closed" = job.status === "Closed" ? "Closed" : "Active";
          return (
          <div key={job.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden hover:border-slate-300 transition-colors">
            <button
              type="button"
              onClick={() => router.push(`/employer/jobs/${job.id}`)}
              className="w-full text-left p-5 hover:bg-slate-50/50 transition-colors cursor-pointer"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-3 flex-wrap mb-2">
                    <span className={`text-xs font-extrabold px-2.5 py-1 rounded-full shadow-sm ${job.postingType === "task" ? "bg-purple-600 text-white" : "bg-blue-600 text-white"}`}>
                      {job.postingType === "task" ? "TASK" : "JOB"}
                    </span>
                    <h3 className="font-bold text-slate-900 text-base">{job.title}</h3>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_STYLE[job.status]}`}>{job.status}</span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700">
                      Vacancy {filled}/{vacancy}
                    </span>
                    {job.newApplications > 0 && <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-red-100 text-red-600">{job.newApplications} new</span>}
                  </div>
                  <div className="flex items-center gap-2 flex-wrap mb-3">
                    <span className="text-xs text-slate-500">{job.category || "General"}</span>
                    <span className="text-slate-300 text-xs">·</span>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${TYPE_STYLE[job.type] ?? "bg-slate-100 text-slate-600"}`}>{job.type}</span>
                    <span className="text-slate-300 text-xs">·</span>
                    <span className="text-xs font-bold text-green-700">{job.budget}</span>
                    <span className="text-slate-300 text-xs">·</span>
                    <span className="text-xs text-slate-500">{job.experience}</span>
                    <span className="text-slate-300 text-xs">·</span>
                    <span className="text-xs text-slate-500">{job.workMode}</span>
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {(job.skills ?? []).map((s) => <span key={s} className="text-xs bg-slate-100 text-slate-600 font-medium px-2.5 py-1 rounded-lg">{s}</span>)}
                  </div>
                </div>
                <div className="flex sm:flex-col items-center sm:items-end gap-4 sm:gap-2 shrink-0">
                  <div className="text-center sm:text-right">
                    <p className="text-2xl font-extrabold text-slate-900">{job.applications ?? 0}</p>
                    <p className="text-xs text-slate-400">Applications</p>
                  </div>
                  {filled > 0 && <div className="text-center sm:text-right"><p className="text-lg font-bold text-green-700">{filled}</p><p className="text-xs text-slate-400">Hired</p></div>}
                </div>
              </div>
            </button>
            <div className="px-5 py-3 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span>Posted {job.postedAt}</span>
                <span className="text-slate-200">·</span>
                <span>Deadline: {job.deadline}</span>
              </div>
              <div className="flex items-center gap-2 flex-wrap" onClick={(e) => e.stopPropagation()}>
                <Link href={`/employer/applications?jobId=${job.id}`} className="text-xs font-semibold text-blue-600 hover:text-blue-700 border border-blue-200 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors">
                  View Applications ({job.applications ?? 0})
                </Link>
                {openingStatus === "Active" ? (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); void setOpeningStatus(job.id, job.status, "Closed"); }}
                    className="text-xs font-semibold text-slate-600 border border-slate-200 hover:bg-slate-100 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Close Opening
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); void setOpeningStatus(job.id, job.status, "Active"); }}
                    className="text-xs font-semibold text-green-700 border border-green-200 bg-green-50 hover:bg-green-100 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Reopen
                  </button>
                )}
                <Link
                  href={`/employer/jobs/${job.id}/edit`}
                  onClick={(e) => e.stopPropagation()}
                  className="text-xs font-semibold text-slate-600 border border-slate-200 hover:bg-slate-100 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                  Edit
                </Link>
              </div>
            </div>
          </div>
          );
        })}
      </div>
    </div>
  );
}
