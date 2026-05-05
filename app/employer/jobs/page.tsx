"use client";

import { useState } from "react";
import Link from "next/link";

type JobStatus = "Active" | "Paused" | "Closed";

interface Job {
  id: number;
  title: string;
  category: string;
  budget: string;
  type: "Hourly" | "Monthly" | "Fixed Price";
  experience: string;
  workMode: string;
  applications: number;
  newApplications: number;
  postedAt: string;
  deadline: string;
  status: JobStatus;
  skills: string[];
  hires: number;
}

const JOBS: Job[] = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    category: "Web Development",
    budget: "₹2,500–₹3,500/hr",
    type: "Hourly",
    experience: "Senior",
    workMode: "Remote",
    applications: 12,
    newApplications: 3,
    postedAt: "2 days ago",
    deadline: "15 May 2026",
    status: "Active",
    skills: ["React", "TypeScript", "Next.js"],
    hires: 0,
  },
  {
    id: 2,
    title: "Product Designer (UI/UX)",
    category: "UI/UX Design",
    budget: "₹80,000/mo",
    type: "Monthly",
    experience: "Mid Level",
    workMode: "Hybrid",
    applications: 8,
    newApplications: 1,
    postedAt: "1 week ago",
    deadline: "20 May 2026",
    status: "Active",
    skills: ["Figma", "Prototyping", "Design Systems"],
    hires: 0,
  },
  {
    id: 3,
    title: "Technical Content Writer",
    category: "Content Writing",
    budget: "₹800/hr",
    type: "Hourly",
    experience: "Entry Level",
    workMode: "Remote",
    applications: 5,
    newApplications: 0,
    postedAt: "3 days ago",
    deadline: "10 May 2026",
    status: "Paused",
    skills: ["Technical Writing", "SEO", "WordPress"],
    hires: 0,
  },
  {
    id: 4,
    title: "DevOps & Cloud Engineer",
    category: "DevOps & Cloud",
    budget: "₹1,20,000/mo",
    type: "Monthly",
    experience: "Expert",
    workMode: "Remote",
    applications: 3,
    newApplications: 2,
    postedAt: "1 day ago",
    deadline: "30 May 2026",
    status: "Active",
    skills: ["AWS", "Kubernetes", "Terraform", "Docker"],
    hires: 0,
  },
  {
    id: 5,
    title: "Backend API Developer (Django)",
    category: "Web Development",
    budget: "₹75,000",
    type: "Fixed Price",
    experience: "Mid Level",
    workMode: "Remote",
    applications: 11,
    newApplications: 0,
    postedAt: "3 weeks ago",
    deadline: "1 Apr 2026",
    status: "Closed",
    skills: ["Python", "Django", "PostgreSQL", "REST API"],
    hires: 1,
  },
];

const STATUS_STYLE: Record<JobStatus, string> = {
  Active: "bg-green-100 text-green-700",
  Paused: "bg-amber-100 text-amber-700",
  Closed: "bg-slate-100 text-slate-500",
};

const TYPE_STYLE: Record<string, string> = {
  Hourly: "bg-blue-100 text-blue-700",
  Monthly: "bg-violet-100 text-violet-700",
  "Fixed Price": "bg-cyan-100 text-cyan-700",
};

export default function MyJobsPage() {
  const [filter, setFilter] = useState<"All" | JobStatus>("All");
  const [jobs, setJobs] = useState<Job[]>(JOBS);
  const [search, setSearch] = useState("");

  function toggleStatus(id: number) {
    setJobs((prev) =>
      prev.map((j) => {
        if (j.id !== id) return j;
        return { ...j, status: j.status === "Active" ? "Paused" : "Active" };
      })
    );
  }

  const filtered = jobs.filter((j) => {
    const matchFilter = filter === "All" || j.status === filter;
    const matchSearch = j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.category.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const counts = {
    All: jobs.length,
    Active: jobs.filter((j) => j.status === "Active").length,
    Paused: jobs.filter((j) => j.status === "Paused").length,
    Closed: jobs.filter((j) => j.status === "Closed").length,
  };

  return (
    <div className="space-y-6 max-w-[1200px]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">My Jobs</h1>
          <p className="text-sm text-slate-400 mt-0.5">{counts.Active} active · {counts.Paused} paused · {counts.Closed} closed</p>
        </div>
        <Link
          href="/employer/post-job"
          className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          Post New Job
        </Link>
      </div>

      {/* Filters + Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-1 shadow-sm">
          {(["All", "Active", "Paused", "Closed"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${
                filter === f
                  ? "bg-slate-900 text-white"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {f} <span className="opacity-60">({counts[f]})</span>
            </button>
          ))}
        </div>
        <div className="flex-1 relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search jobs by title or category..."
            className="w-full text-sm bg-white border border-slate-200 rounded-lg pl-9 pr-4 py-2.5 shadow-sm outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all"
          />
        </div>
      </div>

      {/* Jobs List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 py-16 text-center">
            <p className="text-4xl mb-3">📭</p>
            <p className="text-slate-600 font-semibold">No jobs found</p>
            <p className="text-slate-400 text-sm mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          filtered.map((job) => (
            <div key={job.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden hover:border-slate-300 transition-colors">
              <div className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  {/* Left */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-3 flex-wrap mb-2">
                      <h3 className="font-bold text-slate-900 text-base">{job.title}</h3>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_STYLE[job.status]}`}>
                        {job.status}
                      </span>
                      {job.newApplications > 0 && (
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-red-100 text-red-600">
                          {job.newApplications} new
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 flex-wrap mb-3">
                      <span className="text-xs text-slate-500">{job.category}</span>
                      <span className="text-slate-300 text-xs">·</span>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${TYPE_STYLE[job.type]}`}>{job.type}</span>
                      <span className="text-slate-300 text-xs">·</span>
                      <span className="text-xs font-bold text-green-700">{job.budget}</span>
                      <span className="text-slate-300 text-xs">·</span>
                      <span className="text-xs text-slate-500">{job.experience}</span>
                      <span className="text-slate-300 text-xs">·</span>
                      <span className="text-xs text-slate-500">{job.workMode}</span>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      {job.skills.map((s) => (
                        <span key={s} className="text-xs bg-slate-100 text-slate-600 font-medium px-2.5 py-1 rounded-lg">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex sm:flex-col items-center sm:items-end gap-4 sm:gap-2 shrink-0">
                    <div className="text-center sm:text-right">
                      <p className="text-2xl font-extrabold text-slate-900">{job.applications}</p>
                      <p className="text-xs text-slate-400">Applications</p>
                    </div>
                    {job.hires > 0 && (
                      <div className="text-center sm:text-right">
                        <p className="text-lg font-bold text-green-700">{job.hires}</p>
                        <p className="text-xs text-slate-400">Hired</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="px-5 py-3 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span>Posted {job.postedAt}</span>
                  <span className="text-slate-200">·</span>
                  <span>Deadline: {job.deadline}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href="/employer/applications"
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 border border-blue-200 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    View Applications ({job.applications})
                  </Link>
                  {job.status !== "Closed" && (
                    <button
                      onClick={() => toggleStatus(job.id)}
                      className="text-xs font-semibold text-slate-600 border border-slate-200 hover:bg-slate-100 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      {job.status === "Active" ? "Pause" : "Activate"}
                    </button>
                  )}
                  <button className="text-xs font-semibold text-slate-600 border border-slate-200 hover:bg-slate-100 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                    Edit
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
