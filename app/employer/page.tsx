"use client";

import { useState } from "react";
import Link from "next/link";

// ── Data ──────────────────────────────────────────────────────────────────────

const STATS = [
  {
    label: "Active Jobs",
    value: "5",
    change: "+2 this week",
    up: true,
    accentColor: "#22c55e",
    iconD: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
    iconColor: "text-green-600",
    iconBg: "bg-green-100",
  },
  {
    label: "Total Hires",
    value: "18",
    change: "All time",
    up: null,
    accentColor: "#3b82f6",
    iconD: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
    iconColor: "text-blue-600",
    iconBg: "bg-blue-100",
  },
  {
    label: "Pending Applications",
    value: "23",
    change: "8 new today",
    up: true,
    accentColor: "#f59e0b",
    iconD: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
    iconColor: "text-amber-600",
    iconBg: "bg-amber-100",
  },
  {
    label: "Escrow Balance",
    value: "₹2,45,000",
    change: "3 active holds",
    up: null,
    accentColor: "#8b5cf6",
    iconD: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
    iconColor: "text-violet-600",
    iconBg: "bg-violet-100",
  },
];

type AppStatus = "Pending" | "Accepted" | "Rejected";

interface Application {
  id: number;
  name: string;
  role: string;
  initials: string;
  avatarColor: string;
  rating: number;
  proposed: string;
  jobTitle: string;
  experience: string;
  excerpt: string;
  submittedAt: string;
  status: AppStatus;
}

const INITIAL_APPLICATIONS: Application[] = [
  {
    id: 1,
    name: "Ayesha Siddiqui",
    role: "React Developer",
    initials: "AS",
    avatarColor: "bg-purple-500",
    rating: 4.8,
    proposed: "₹3,000/hr",
    jobTitle: "Senior Frontend Developer",
    experience: "Senior",
    excerpt: "I have 6 years of experience building production React apps. I've delivered 30+ projects on similar platforms and specialize in performance optimization.",
    submittedAt: "2 hours ago",
    status: "Pending",
  },
  {
    id: 2,
    name: "Vikram Nair",
    role: "Full Stack Engineer",
    initials: "VN",
    avatarColor: "bg-blue-500",
    rating: 4.6,
    proposed: "₹2,200/hr",
    jobTitle: "Full Stack Developer",
    experience: "Mid",
    excerpt: "MERN stack developer with 4 years experience. I've built 3 SaaS products from scratch and am comfortable with both frontend and backend architecture.",
    submittedAt: "5 hours ago",
    status: "Pending",
  },
  {
    id: 3,
    name: "Pooja Desai",
    role: "UI/UX Designer",
    initials: "PD",
    avatarColor: "bg-pink-500",
    rating: 4.9,
    proposed: "₹2,800/hr",
    jobTitle: "Product Designer",
    experience: "Senior",
    excerpt: "Top-rated designer with expertise in Figma, design systems, and user research. Previously worked with 2 funded startups improving conversion by 40%.",
    submittedAt: "1 day ago",
    status: "Pending",
  },
  {
    id: 4,
    name: "Arjun Kapoor",
    role: "DevOps Engineer",
    initials: "AK",
    avatarColor: "bg-cyan-600",
    rating: 4.7,
    proposed: "₹4,500/mo",
    jobTitle: "DevOps & Cloud Engineer",
    experience: "Expert",
    excerpt: "AWS certified engineer with deep Kubernetes and Terraform expertise. Managed infra for 2 startups scaling to 1M+ users. Available from next week.",
    submittedAt: "3 hours ago",
    status: "Pending",
  },
];

const RECENT_JOBS = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    postedAt: "2 days ago",
    applications: 12,
    status: "Active",
    budget: "₹2,500–₹3,500/hr",
    type: "Hourly",
  },
  {
    id: 2,
    title: "Product Designer (UI/UX)",
    postedAt: "1 week ago",
    applications: 8,
    status: "Active",
    budget: "₹80,000/mo",
    type: "Monthly",
  },
  {
    id: 3,
    title: "Technical Content Writer",
    postedAt: "3 days ago",
    applications: 5,
    status: "Paused",
    budget: "₹800/hr",
    type: "Hourly",
  },
  {
    id: 4,
    title: "DevOps & Cloud Engineer",
    postedAt: "1 day ago",
    applications: 3,
    status: "Active",
    budget: "₹1,20,000/mo",
    type: "Monthly",
  },
];

const ONGOING_JOBS = [
  {
    id: 1,
    title: "E-commerce React App",
    freelancer: { name: "Rahul Sharma", role: "React Dev", initials: "RS", color: "bg-green-600" },
    progress: 65,
    daysLeft: 5,
    escrow: "₹45,000",
    paymentStatus: "Held",
  },
  {
    id: 2,
    title: "Backend API (Django)",
    freelancer: { name: "Priya Mehta", role: "Python Dev", initials: "PM", color: "bg-indigo-500" },
    progress: 30,
    daysLeft: 14,
    escrow: "₹60,000",
    paymentStatus: "Held",
  },
  {
    id: 3,
    title: "Mobile App (React Native)",
    freelancer: { name: "Sanjay Joshi", role: "Mobile Dev", initials: "SJ", color: "bg-orange-500" },
    progress: 88,
    daysLeft: 2,
    escrow: "₹85,000",
    paymentStatus: "Pending Release",
  },
];

// ── Sub-components ─────────────────────────────────────────────────────────────

const JOB_STATUS_STYLE: Record<string, string> = {
  Active: "bg-green-100 text-green-700",
  Paused: "bg-amber-100 text-amber-700",
  Closed: "bg-slate-100 text-slate-500",
};

const PAY_STATUS_STYLE: Record<string, string> = {
  Held: "bg-violet-100 text-violet-700",
  "Pending Release": "bg-amber-100 text-amber-700",
  Released: "bg-green-100 text-green-700",
};

function MiniStars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`w-3 h-3 ${i <= Math.round(rating) ? "text-yellow-400" : "text-slate-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function ProgressStrip({ pct }: { pct: number }) {
  const color = pct >= 80 ? "bg-green-500" : pct >= 50 ? "bg-blue-500" : "bg-amber-400";
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs font-semibold text-slate-500 w-8 text-right">{pct}%</span>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function EmployerDashboard() {
  const [applications, setApplications] = useState<Application[]>(INITIAL_APPLICATIONS);
  const [appFilter, setAppFilter] = useState<"All" | AppStatus>("All");

  function handleDecision(id: number, decision: "Accepted" | "Rejected") {
    setApplications((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: decision } : a))
    );
  }

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const visibleApps =
    appFilter === "All" ? applications : applications.filter((a) => a.status === appFilter);

  const appCounts = {
    All: applications.length,
    Pending: applications.filter((a) => a.status === "Pending").length,
    Accepted: applications.filter((a) => a.status === "Accepted").length,
    Rejected: applications.filter((a) => a.status === "Rejected").length,
  };

  return (
    <div className="space-y-6 max-w-[1200px]">
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Employer Dashboard</h1>
          <p className="text-sm text-slate-400 mt-0.5">{today}</p>
        </div>
        <Link
          href="/employer/post-job"
          className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          Post a New Job
        </Link>
      </div>

      {/* ── Stats Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {STATS.map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            {/* Accent top bar */}
            <div className="h-1 w-full" style={{ backgroundColor: s.accentColor }} />
            <div className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl ${s.iconBg} flex items-center justify-center`}>
                  <svg className={`w-5 h-5 ${s.iconColor}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={s.iconD} />
                  </svg>
                </div>
                {s.up !== null && (
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.up ? "bg-green-50 text-green-700" : "bg-slate-100 text-slate-500"}`}>
                    {s.up ? "↑" : "→"} {s.change}
                  </span>
                )}
              </div>
              <p className="text-3xl font-extrabold text-slate-900 mb-1">{s.value}</p>
              <p className="text-sm text-slate-500">{s.label}</p>
              {s.up === null && <p className="text-xs text-slate-400 mt-0.5">{s.change}</p>}
            </div>
          </div>
        ))}
      </div>

      {/* ── Recent Jobs + Applications ── */}
      <div className="grid lg:grid-cols-[1fr_420px] gap-6">
        {/* Recent Job Posts */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <div>
              <h2 className="font-bold text-slate-900">Recent Job Posts</h2>
              <p className="text-xs text-slate-400 mt-0.5">{RECENT_JOBS.length} active listings</p>
            </div>
            <Link href="/employer/jobs" className="text-xs font-semibold text-green-600 hover:text-green-700 transition-colors">
              View All →
            </Link>
          </div>

          <div className="divide-y divide-slate-50">
            {RECENT_JOBS.map((job) => (
              <div key={job.id} className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50/60 transition-colors">
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-800 text-sm truncate">{job.title}</p>
                  <div className="flex items-center gap-3 mt-1 flex-wrap">
                    <span className="text-xs text-slate-400">{job.postedAt}</span>
                    <span className="text-xs text-slate-300">·</span>
                    <span className="text-xs font-medium text-slate-500">
                      {job.applications} application{job.applications !== 1 ? "s" : ""}
                    </span>
                    <span className="text-xs text-slate-300">·</span>
                    <span className="text-xs font-semibold text-green-700">{job.budget}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${JOB_STATUS_STYLE[job.status]}`}>
                    {job.status}
                  </span>
                  <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </button>
                  <button className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="px-5 py-3 border-t border-slate-50 bg-slate-50/50">
            <Link
              href="/employer/post-job"
              className="flex items-center justify-center gap-2 w-full text-sm font-semibold text-green-600 hover:text-green-700 transition-colors py-1"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Post a New Job
            </Link>
          </div>
        </div>

        {/* Quick Stats sidebar */}
        <div className="space-y-4">
          {/* Escrow summary */}
          <div className="bg-gradient-to-br from-violet-600 to-indigo-700 rounded-xl p-5 text-white">
            <div className="flex items-center gap-2 mb-3">
              <svg className="w-5 h-5 text-violet-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              <span className="text-sm font-semibold text-violet-200">Escrow Summary</span>
            </div>
            <p className="text-3xl font-extrabold mb-1">₹2,45,000</p>
            <p className="text-xs text-violet-300 mb-4">Held across 3 active contracts</p>
            <div className="grid grid-cols-3 gap-2">
              {[{ label: "Held", val: "₹1,90,000" }, { label: "Released", val: "₹45,000" }, { label: "Pending", val: "₹10,000" }].map((item) => (
                <div key={item.label} className="bg-white/10 rounded-lg px-2 py-2 text-center">
                  <p className="text-xs font-bold text-white">{item.val}</p>
                  <p className="text-[10px] text-violet-300 mt-0.5">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Activity log */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100">
              <h2 className="font-bold text-slate-900 text-sm">Recent Activity</h2>
            </div>
            <div className="divide-y divide-slate-50">
              {[
                { icon: "👤", text: "Ayesha applied to Frontend Dev", time: "2h ago", color: "bg-purple-100" },
                { icon: "💰", text: "Escrow released to Rahul Sharma", time: "5h ago", color: "bg-green-100" },
                { icon: "✅", text: "Mobile App milestone approved", time: "1d ago", color: "bg-blue-100" },
                { icon: "📋", text: "New job posted: DevOps Engineer", time: "1d ago", color: "bg-amber-100" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 px-5 py-3 hover:bg-slate-50/60 transition-colors">
                  <div className={`w-8 h-8 rounded-full ${item.color} flex items-center justify-center text-sm shrink-0`}>
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-700 leading-snug">{item.text}</p>
                  </div>
                  <span className="text-xs text-slate-400 shrink-0">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Applications List ── */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-slate-100">
          <div>
            <h2 className="font-bold text-slate-900">Applications</h2>
            <p className="text-xs text-slate-400 mt-0.5">{appCounts.Pending} pending review</p>
          </div>
          {/* Filter tabs */}
          <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
            {(["All", "Pending", "Accepted", "Rejected"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setAppFilter(f)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${
                  appFilter === f
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {f} {appCounts[f] > 0 && <span className="ml-0.5 opacity-60">({appCounts[f]})</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-50">
          {visibleApps.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              <p className="text-3xl mb-2">📭</p>
              <p className="text-sm">No {appFilter.toLowerCase()} applications</p>
            </div>
          ) : (
            visibleApps.map((app) => (
              <div key={app.id} className="px-5 py-4 hover:bg-slate-50/50 transition-colors">
                <div className="flex gap-4 items-start">
                  {/* Avatar */}
                  <div className={`w-10 h-10 rounded-xl ${app.avatarColor} flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm`}>
                    {app.initials}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start gap-2 justify-between mb-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-semibold text-slate-900 text-sm">{app.name}</p>
                          <span className="text-xs text-slate-400">{app.role}</span>
                          <div className="flex items-center gap-1">
                            <MiniStars rating={app.rating} />
                            <span className="text-xs font-medium text-slate-600">{app.rating}</span>
                          </div>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Applied for: <span className="font-medium text-slate-700">{app.jobTitle}</span>
                          <span className="mx-1.5 text-slate-300">·</span>
                          Proposed: <span className="font-semibold text-green-700">{app.proposed}</span>
                          <span className="mx-1.5 text-slate-300">·</span>
                          {app.experience} Level
                          <span className="mx-1.5 text-slate-300">·</span>
                          {app.submittedAt}
                        </p>
                      </div>

                      {/* Status or Action buttons */}
                      <div className="flex items-center gap-2 shrink-0">
                        {app.status === "Pending" ? (
                          <>
                            <button
                              onClick={() => handleDecision(app.id, "Rejected")}
                              className="text-xs font-semibold text-red-600 border border-red-200 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors"
                            >
                              Reject
                            </button>
                            <button
                              onClick={() => handleDecision(app.id, "Accepted")}
                              className="text-xs font-semibold text-white bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-lg transition-colors"
                            >
                              Accept
                            </button>
                            <button className="text-xs font-semibold text-slate-600 border border-slate-200 hover:bg-slate-100 px-3 py-1.5 rounded-lg transition-colors">
                              Profile
                            </button>
                          </>
                        ) : (
                          <span
                            className={`text-xs font-bold px-3 py-1.5 rounded-lg ${
                              app.status === "Accepted"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-600"
                            }`}
                          >
                            {app.status === "Accepted" ? "✓ Accepted" : "✕ Rejected"}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Proposal excerpt */}
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100 italic">
                      &ldquo;{app.excerpt}&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* ── Ongoing Jobs ── */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div>
            <h2 className="font-bold text-slate-900">Ongoing Jobs</h2>
            <p className="text-xs text-slate-400 mt-0.5">{ONGOING_JOBS.length} jobs in progress</p>
          </div>
          <Link href="/employer/jobs" className="text-xs font-semibold text-green-600 hover:text-green-700 transition-colors">
            View All →
          </Link>
        </div>

        <div className="divide-y divide-slate-50">
          {ONGOING_JOBS.map((job) => (
            <div key={job.id} className="px-5 py-4 hover:bg-slate-50/50 transition-colors">
              <div className="flex items-center gap-4">
                {/* Freelancer avatar */}
                <div className={`w-10 h-10 rounded-xl ${job.freelancer.color} flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm`}>
                  {job.freelancer.initials}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-800 text-sm">{job.title}</p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {job.freelancer.name} · {job.freelancer.role}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 flex-wrap justify-end">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${PAY_STATUS_STYLE[job.paymentStatus]}`}>
                        {job.paymentStatus}: {job.escrow}
                      </span>
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          job.daysLeft <= 3 ? "bg-red-100 text-red-600" : job.daysLeft <= 7 ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {job.daysLeft}d left
                      </span>
                    </div>
                  </div>
                  <ProgressStrip pct={job.progress} />
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0 ml-2">
                  <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors" title="Message">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </button>
                  <button className="text-xs font-semibold text-green-700 border border-green-200 bg-green-50 hover:bg-green-100 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap">
                    {job.progress >= 80 ? "Release Payment" : "View Details"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
