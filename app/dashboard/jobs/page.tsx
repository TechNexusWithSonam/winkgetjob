"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Tab = "active" | "completed" | "cancelled";

const JOBS = [
  {
    id: 1,
    title: "Build a React E-Commerce Dashboard",
    client: "TechVentures Pvt. Ltd.",
    clientInitials: "TV",
    clientBg: "bg-blue-100 text-blue-700",
    budget: "₹45,000",
    budgetType: "Fixed",
    deadline: "May 18, 2026",
    daysLeft: 16,
    progress: 65,
    status: "active",
    category: "Web Development",
    milestones: { done: 2, total: 4 },
    tag: "bg-green-100 text-green-700",
    tagLabel: "In Progress",
  },
  {
    id: 2,
    title: "Node.js REST API for Mobile App",
    client: "StartupLab India",
    clientInitials: "SL",
    clientBg: "bg-purple-100 text-purple-700",
    budget: "₹28,000",
    budgetType: "Fixed",
    deadline: "May 25, 2026",
    daysLeft: 23,
    progress: 30,
    status: "active",
    category: "Backend Development",
    milestones: { done: 1, total: 3 },
    tag: "bg-amber-100 text-amber-700",
    tagLabel: "In Review",
  },
  {
    id: 3,
    title: "UI/UX Redesign for SaaS Platform",
    client: "CloudSoft Solutions",
    clientInitials: "CS",
    clientBg: "bg-cyan-100 text-cyan-700",
    budget: "₹1,200/hr",
    budgetType: "Hourly",
    deadline: "Jun 5, 2026",
    daysLeft: 34,
    progress: 10,
    status: "active",
    category: "UI/UX Design",
    milestones: { done: 0, total: 5 },
    tag: "bg-blue-100 text-blue-700",
    tagLabel: "Just Started",
  },
  {
    id: 4,
    title: "Next.js Portfolio Website",
    client: "Arun Mehta",
    clientInitials: "AM",
    clientBg: "bg-green-100 text-green-700",
    budget: "₹12,000",
    budgetType: "Fixed",
    deadline: "Mar 10, 2026",
    daysLeft: 0,
    progress: 100,
    status: "completed",
    category: "Web Development",
    milestones: { done: 3, total: 3 },
    tag: "bg-green-100 text-green-700",
    tagLabel: "Completed",
  },
  {
    id: 5,
    title: "Python Data Analytics Dashboard",
    client: "FinAnalytics Co.",
    clientInitials: "FA",
    clientBg: "bg-orange-100 text-orange-700",
    budget: "₹55,000",
    budgetType: "Fixed",
    deadline: "Feb 28, 2026",
    daysLeft: 0,
    progress: 100,
    status: "completed",
    category: "Data Science",
    milestones: { done: 4, total: 4 },
    tag: "bg-green-100 text-green-700",
    tagLabel: "Completed",
  },
  {
    id: 6,
    title: "Mobile App UI in Flutter",
    client: "AppWorks Studio",
    clientInitials: "AW",
    clientBg: "bg-rose-100 text-rose-700",
    budget: "₹35,000",
    budgetType: "Fixed",
    deadline: "Apr 5, 2026",
    daysLeft: 0,
    progress: 40,
    status: "cancelled",
    category: "Mobile Development",
    milestones: { done: 1, total: 3 },
    tag: "bg-red-100 text-red-600",
    tagLabel: "Cancelled",
  },
];

const TAB_LABELS: Record<Tab, string> = { active: "Active", completed: "Completed", cancelled: "Cancelled" };

export default function MyJobsPage() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("active");
  const [search, setSearch] = useState("");

  const filtered = JOBS.filter(
    (j) =>
      j.status === tab &&
      (search === "" || j.title.toLowerCase().includes(search.toLowerCase()) || j.client.toLowerCase().includes(search.toLowerCase()))
  );

  const counts = { active: JOBS.filter((j) => j.status === "active").length, completed: JOBS.filter((j) => j.status === "completed").length, cancelled: JOBS.filter((j) => j.status === "cancelled").length };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">My Jobs</h1>
          <p className="text-sm text-gray-500 mt-0.5">Track and manage all your ongoing and past projects</p>
        </div>
        <Link href="/jobs" className="inline-flex items-center gap-2 bg-green-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors">
          + Find New Jobs
        </Link>
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
          {(["active", "completed", "cancelled"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${tab === t ? "bg-white text-green-600 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
            >
              {TAB_LABELS[t]}
              <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${tab === t ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-500"}`}>
                {counts[t]}
              </span>
            </button>
          ))}
        </div>
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
          <input
            type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search jobs or clients…"
            className="pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent w-64 transition"
          />
        </div>
      </div>

      {/* Job cards */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <p className="text-4xl mb-3">📭</p>
          <p className="font-semibold text-gray-700">No {TAB_LABELS[tab].toLowerCase()} jobs found</p>
          <p className="text-sm text-gray-400 mt-1">
            {tab === "active" ? "Browse new opportunities and submit proposals." : "Your completed/cancelled jobs will appear here."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((job) => (
            <div
              key={job.id}
              onClick={() => router.push(`/dashboard/jobs/${job.id}`)}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md hover:border-green-200 transition-all cursor-pointer"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${job.clientBg}`}>
                    {job.clientInitials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-bold text-gray-900 text-base">{job.title}</h3>
                      <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${job.tag}`}>{job.tagLabel}</span>
                    </div>
                    <p className="text-sm text-gray-500 mb-3">{job.client} · {job.category}</p>

                    {/* Progress */}
                    {job.status !== "cancelled" && (
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-500">Progress — {job.milestones.done}/{job.milestones.total} milestones</span>
                          <span className="text-xs font-semibold text-gray-700">{job.progress}%</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${job.progress === 100 ? "bg-green-500" : "bg-green-400"}`}
                            style={{ width: `${job.progress}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-2 shrink-0">
                  <div className="text-right">
                    <p className="font-extrabold text-gray-900 text-base">{job.budget}</p>
                    <p className="text-xs text-gray-400">{job.budgetType}</p>
                  </div>
                  {job.status === "active" && (
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-lg ${job.daysLeft <= 7 ? "bg-red-50 text-red-600" : "bg-gray-50 text-gray-600"}`}>
                      {job.daysLeft}d left
                    </span>
                  )}
                </div>
              </div>

              {job.status === "active" && (
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="text-xs font-semibold text-green-600 bg-green-50 hover:bg-green-100 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    View Details
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); router.push("/dashboard/messages"); }}
                    className="text-xs font-semibold text-gray-600 bg-gray-50 hover:bg-gray-100 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Message Client
                  </button>
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Submit Work
                  </button>
                </div>
              )}
              {job.status === "completed" && (
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="text-xs font-semibold text-gray-600 bg-gray-50 hover:bg-gray-100 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    View Project
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); router.push("/dashboard/reviews"); }}
                    className="text-xs font-semibold text-amber-600 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Leave Review
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
