"use client";

import { useState } from "react";

type AppStatus = "Pending" | "Shortlisted" | "Accepted" | "Rejected";

interface Applicant {
  id: number;
  name: string;
  initials: string;
  avatarColor: string;
  role: string;
  rating: number;
  reviews: number;
  proposed: string;
  experience: string;
  jobTitle: string;
  jobId: number;
  excerpt: string;
  submittedAt: string;
  status: AppStatus;
  skills: string[];
  completionRate: number;
}

const APPLICATIONS: Applicant[] = [
  {
    id: 1,
    name: "Ayesha Siddiqui",
    initials: "AS",
    avatarColor: "bg-purple-500",
    role: "React Developer",
    rating: 4.8,
    reviews: 42,
    proposed: "₹3,000/hr",
    experience: "Senior",
    jobTitle: "Senior Frontend Developer",
    jobId: 1,
    excerpt: "I have 6 years of experience building production React apps. I've delivered 30+ projects on similar platforms and specialize in performance optimization and scalable architecture.",
    submittedAt: "2 hours ago",
    status: "Pending",
    skills: ["React", "TypeScript", "Next.js", "GraphQL"],
    completionRate: 98,
  },
  {
    id: 2,
    name: "Vikram Nair",
    initials: "VN",
    avatarColor: "bg-blue-500",
    role: "Full Stack Engineer",
    rating: 4.6,
    reviews: 28,
    proposed: "₹2,200/hr",
    experience: "Mid Level",
    jobTitle: "Senior Frontend Developer",
    jobId: 1,
    excerpt: "MERN stack developer with 4 years experience. I've built 3 SaaS products from scratch and am comfortable with both frontend and backend architecture.",
    submittedAt: "5 hours ago",
    status: "Pending",
    skills: ["React", "Node.js", "MongoDB"],
    completionRate: 95,
  },
  {
    id: 3,
    name: "Pooja Desai",
    initials: "PD",
    avatarColor: "bg-pink-500",
    role: "UI/UX Designer",
    rating: 4.9,
    reviews: 67,
    proposed: "₹80,000/mo",
    experience: "Senior",
    jobTitle: "Product Designer (UI/UX)",
    jobId: 2,
    excerpt: "Top-rated designer with expertise in Figma, design systems, and user research. Previously worked with 2 funded startups improving conversion by 40%.",
    submittedAt: "1 day ago",
    status: "Shortlisted",
    skills: ["Figma", "Prototyping", "Design Systems", "User Research"],
    completionRate: 100,
  },
  {
    id: 4,
    name: "Arjun Kapoor",
    initials: "AK",
    avatarColor: "bg-cyan-600",
    role: "DevOps Engineer",
    rating: 4.7,
    reviews: 33,
    proposed: "₹1,10,000/mo",
    experience: "Expert",
    jobTitle: "DevOps & Cloud Engineer",
    jobId: 4,
    excerpt: "AWS certified engineer with deep Kubernetes and Terraform expertise. Managed infra for 2 startups scaling to 1M+ users. Available from next week.",
    submittedAt: "3 hours ago",
    status: "Pending",
    skills: ["AWS", "Kubernetes", "Terraform", "Docker", "CI/CD"],
    completionRate: 97,
  },
  {
    id: 5,
    name: "Meera Rao",
    initials: "MR",
    avatarColor: "bg-rose-500",
    role: "Content Strategist",
    rating: 4.5,
    reviews: 19,
    proposed: "₹700/hr",
    experience: "Mid Level",
    jobTitle: "Technical Content Writer",
    jobId: 3,
    excerpt: "SEO-focused writer with 5 years in tech blogging and documentation. Fluent in turning complex technical concepts into clear, readable content.",
    submittedAt: "2 days ago",
    status: "Rejected",
    skills: ["Technical Writing", "SEO", "WordPress"],
    completionRate: 90,
  },
  {
    id: 6,
    name: "Rohan Menon",
    initials: "RM",
    avatarColor: "bg-green-600",
    role: "React Developer",
    rating: 4.4,
    reviews: 11,
    proposed: "₹2,800/hr",
    experience: "Mid Level",
    jobTitle: "Senior Frontend Developer",
    jobId: 1,
    excerpt: "3 years working with React and Redux. Built dashboards and admin panels for fintech clients. Open to long-term engagement.",
    submittedAt: "1 day ago",
    status: "Accepted",
    skills: ["React", "Redux", "CSS", "Webpack"],
    completionRate: 93,
  },
];

const JOB_FILTERS = ["All Jobs", "Senior Frontend Developer", "Product Designer (UI/UX)", "Technical Content Writer", "DevOps & Cloud Engineer"];

const STATUS_STYLE: Record<AppStatus, string> = {
  Pending: "bg-amber-100 text-amber-700",
  Shortlisted: "bg-blue-100 text-blue-700",
  Accepted: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-600",
};

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`w-3 h-3 ${i <= Math.round(rating) ? "text-yellow-400" : "text-slate-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function ApplicationsPage() {
  const [apps, setApps] = useState<Applicant[]>(APPLICATIONS);
  const [statusFilter, setStatusFilter] = useState<"All" | AppStatus>("All");
  const [jobFilter, setJobFilter] = useState("All Jobs");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<number | null>(null);

  function setStatus(id: number, status: AppStatus) {
    setApps((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
  }

  const filtered = apps.filter((a) => {
    const matchStatus = statusFilter === "All" || a.status === statusFilter;
    const matchJob = jobFilter === "All Jobs" || a.jobTitle === jobFilter;
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.role.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchJob && matchSearch;
  });

  const counts: Record<string, number> = {
    All: apps.length,
    Pending: apps.filter((a) => a.status === "Pending").length,
    Shortlisted: apps.filter((a) => a.status === "Shortlisted").length,
    Accepted: apps.filter((a) => a.status === "Accepted").length,
    Rejected: apps.filter((a) => a.status === "Rejected").length,
  };

  return (
    <div className="space-y-6 max-w-[1200px]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Applications</h1>
          <p className="text-sm text-slate-400 mt-0.5">{counts.Pending} pending review · {counts.Shortlisted} shortlisted</p>
        </div>
        {/* Summary pills */}
        <div className="flex items-center gap-2 flex-wrap">
          {(["Pending", "Shortlisted", "Accepted", "Rejected"] as AppStatus[]).map((s) => (
            <span key={s} className={`text-xs font-bold px-3 py-1.5 rounded-full ${STATUS_STYLE[s]}`}>
              {counts[s]} {s}
            </span>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3">
        {/* Status tabs */}
        <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1 w-fit flex-wrap">
          {(["All", "Pending", "Shortlisted", "Accepted", "Rejected"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${
                statusFilter === f ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {f} <span className="opacity-60">({counts[f]})</span>
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          {/* Job filter */}
          <select
            value={jobFilter}
            onChange={(e) => setJobFilter(e.target.value)}
            className="text-sm text-slate-700 bg-white border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition-all cursor-pointer"
          >
            {JOB_FILTERS.map((j) => <option key={j}>{j}</option>)}
          </select>

          {/* Search */}
          <div className="flex-1 relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or role..."
              className="w-full text-sm bg-white border border-slate-200 rounded-lg pl-9 pr-4 py-2 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Applications */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 py-16 text-center">
            <p className="text-4xl mb-3">📭</p>
            <p className="text-slate-600 font-semibold">No applications found</p>
            <p className="text-slate-400 text-sm mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          filtered.map((app) => (
            <div key={app.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-5">
                <div className="flex gap-4">
                  {/* Avatar */}
                  <div className={`w-12 h-12 rounded-xl ${app.avatarColor} flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm`}>
                    {app.initials}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start gap-2 justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-bold text-slate-900">{app.name}</p>
                          <span className="text-xs text-slate-500">{app.role}</span>
                          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${STATUS_STYLE[app.status]}`}>
                            {app.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          <Stars rating={app.rating} />
                          <span className="text-xs font-semibold text-slate-700">{app.rating}</span>
                          <span className="text-xs text-slate-400">({app.reviews} reviews)</span>
                          <span className="text-slate-300">·</span>
                          <span className="text-xs text-slate-500">{app.completionRate}% completion</span>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-2 shrink-0 flex-wrap">
                        {app.status === "Pending" && (
                          <>
                            <button
                              onClick={() => setStatus(app.id, "Shortlisted")}
                              className="text-xs font-semibold text-blue-600 border border-blue-200 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors"
                            >
                              Shortlist
                            </button>
                            <button
                              onClick={() => setStatus(app.id, "Accepted")}
                              className="text-xs font-semibold text-white bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-lg transition-colors"
                            >
                              Accept
                            </button>
                            <button
                              onClick={() => setStatus(app.id, "Rejected")}
                              className="text-xs font-semibold text-red-600 border border-red-200 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors"
                            >
                              Reject
                            </button>
                          </>
                        )}
                        {app.status === "Shortlisted" && (
                          <>
                            <button
                              onClick={() => setStatus(app.id, "Accepted")}
                              className="text-xs font-semibold text-white bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-lg transition-colors"
                            >
                              Accept
                            </button>
                            <button
                              onClick={() => setStatus(app.id, "Rejected")}
                              className="text-xs font-semibold text-red-600 border border-red-200 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors"
                            >
                              Reject
                            </button>
                          </>
                        )}
                        <button className="text-xs font-semibold text-slate-600 border border-slate-200 hover:bg-slate-100 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                          </svg>
                          Message
                        </button>
                      </div>
                    </div>

                    {/* Meta */}
                    <p className="text-xs text-slate-500 mb-3">
                      Applied for: <span className="font-semibold text-slate-800">{app.jobTitle}</span>
                      <span className="mx-1.5 text-slate-300">·</span>
                      Proposed: <span className="font-bold text-green-700">{app.proposed}</span>
                      <span className="mx-1.5 text-slate-300">·</span>
                      {app.experience}
                      <span className="mx-1.5 text-slate-300">·</span>
                      {app.submittedAt}
                    </p>

                    {/* Skills */}
                    <div className="flex items-center gap-1.5 flex-wrap mb-3">
                      {app.skills.map((s) => (
                        <span key={s} className="text-xs bg-slate-100 text-slate-600 font-medium px-2.5 py-1 rounded-lg">{s}</span>
                      ))}
                    </div>

                    {/* Proposal excerpt */}
                    <div className="bg-slate-50 rounded-lg border border-slate-100 px-4 py-3">
                      <p className="text-xs text-slate-600 leading-relaxed italic line-clamp-2">
                        &ldquo;{app.excerpt}&rdquo;
                      </p>
                      <button
                        onClick={() => setExpanded(expanded === app.id ? null : app.id)}
                        className="text-xs font-semibold text-green-600 hover:text-green-700 mt-1.5 transition-colors"
                      >
                        {expanded === app.id ? "Show less" : "Read full proposal →"}
                      </button>
                    </div>

                    {expanded === app.id && (
                      <div className="mt-2 bg-green-50 border border-green-100 rounded-lg px-4 py-3">
                        <p className="text-xs text-slate-700 leading-relaxed italic">&ldquo;{app.excerpt} We can schedule a discovery call to discuss project scope and deliverables in detail.&rdquo;</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
