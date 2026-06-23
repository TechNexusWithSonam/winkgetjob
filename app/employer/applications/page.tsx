"use client";

import { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

type AppStatus = "Pending" | "Shortlisted" | "Accepted" | "Rejected";

interface Applicant {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
  role: string;
  rating: number;
  reviews: number;
  proposed: string;
  experience: string;
  jobTitle: string;
  jobId: string;
  excerpt: string;
  submittedAt: string;
  status: AppStatus;
  skills: string[];
  completionRate: number;
}

const STATUS_STYLE: Record<AppStatus, string> = { Pending: "bg-amber-100 text-amber-700", Shortlisted: "bg-blue-100 text-blue-700", Accepted: "bg-green-100 text-green-700", Rejected: "bg-red-100 text-red-600" };

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`w-3.5 h-3.5 ${i <= Math.floor(rating) ? "text-yellow-400" : "text-slate-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

function ApplicationsContent() {
  const searchParams = useSearchParams();
  const jobIdParam = searchParams.get("jobId");

  const [applications, setApplications] = useState<Applicant[]>([]);
  const [jobTitles, setJobTitles] = useState<string[]>([]);
  const [counts, setCounts] = useState({ all: 0, pending: 0, shortlisted: 0, accepted: 0, rejected: 0 });
  const [statusFilter, setStatusFilter] = useState<"all" | AppStatus>("all");
  const [jobFilter, setJobFilter] = useState("All Jobs");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (statusFilter !== "all") params.set("status", statusFilter);
    if (jobIdParam) params.set("jobId", jobIdParam);
    fetch(`/api/employer/applications?${params}`)
      .then((r) => r.json())
      .then((d) => {
        const rows = d.data ?? [];
        setApplications(rows);
        setCounts(d.counts ?? { all: 0, pending: 0, shortlisted: 0, accepted: 0, rejected: 0 });
        setJobTitles(["All Jobs", ...(d.jobTitles ?? [])]);
        if (jobIdParam && rows.length > 0) {
          const title = rows[0].jobTitle;
          if (title) setJobFilter(title);
        } else if (!jobIdParam) {
          setJobFilter("All Jobs");
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [statusFilter, jobIdParam]);

  async function updateStatus(id: string, status: AppStatus) {
    setApplications((prev) => prev.map((a) => a.id === id ? { ...a, status } : a));
    await fetch(`/api/employer/applications/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    }).catch(() => {});
  }

  const filtered = jobFilter === "All Jobs" ? applications : applications.filter((a) => a.jobTitle === jobFilter);

  const STATUS_TABS: { key: "all" | AppStatus; label: string; count: number }[] = [
    { key: "all", label: "All", count: counts.all },
    { key: "Pending", label: "Pending", count: counts.pending },
    { key: "Shortlisted", label: "Shortlisted", count: counts.shortlisted },
    { key: "Accepted", label: "Accepted", count: counts.accepted },
    { key: "Rejected", label: "Rejected", count: counts.rejected },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Applications</h1>
          <p className="text-sm text-slate-500 mt-0.5">Review and manage all proposals from freelancers</p>
        </div>
      </div>

      {/* Status tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl overflow-x-auto">
        {STATUS_TABS.map((t) => (
          <button key={t.key} onClick={() => setStatusFilter(t.key)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${statusFilter === t.key ? "bg-white text-green-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
            {t.label}
            {t.count > 0 && <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full font-bold ${statusFilter === t.key ? "bg-green-100 text-green-700" : "bg-slate-200 text-slate-500"}`}>{t.count}</span>}
          </button>
        ))}
      </div>

      {/* Job filter */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {jobTitles.map((jt) => (
          <button key={jt} onClick={() => setJobFilter(jt)}
            className={`text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${jobFilter === jt ? "bg-slate-900 text-white" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
            {jt}
          </button>
        ))}
      </div>

      {/* List */}
      {loading ? (
        <div className="space-y-4">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-44" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 py-20 text-center">
          <p className="text-4xl mb-3">📭</p>
          <p className="font-semibold text-slate-700">No applications found</p>
          <p className="text-sm text-slate-400 mt-1">Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((app) => (
            <div key={app.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-bold shrink-0 text-white ${app.avatarColor}`}>{app.initials}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-0.5">
                        <h3 className="font-bold text-slate-900">{app.name}</h3>
                        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${STATUS_STYLE[app.status]}`}>{app.status}</span>
                      </div>
                      <p className="text-sm text-slate-500">{app.role} · {app.experience}</p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <Stars rating={app.rating} />
                        <span className="text-xs font-semibold text-slate-600">{app.rating}</span>
                        <span className="text-xs text-slate-400">({app.reviews} reviews)</span>
                        <span className="text-xs text-slate-400">· {app.completionRate}% completion</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-lg font-extrabold text-slate-900">{app.proposed}</p>
                      <p className="text-xs text-slate-400">For: {app.jobTitle}</p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-500 italic bg-slate-50 px-3 py-2 rounded-xl border border-slate-100 mt-3 leading-relaxed">&ldquo;{app.excerpt}&rdquo;</p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {app.skills.map((s) => <span key={s} className="bg-slate-100 text-slate-600 border border-slate-200 text-xs font-medium px-2.5 py-1 rounded-lg">{s}</span>)}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 mt-4 pt-4 border-t border-slate-100">
                    <span className="text-xs text-slate-400">{app.submittedAt}</span>
                    <div className="flex flex-wrap gap-2 sm:ml-auto">
                      <Link href={`/employer/applications/${app.id}`} className="text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors">View Details</Link>
                      {app.status === "Pending" && (
                        <>
                          <button onClick={() => updateStatus(app.id, "Shortlisted")} className="text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-lg transition-colors">Shortlist</button>
                          <button onClick={() => updateStatus(app.id, "Accepted")} className="text-xs font-semibold text-white bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-lg transition-colors">Accept</button>
                          <button onClick={() => updateStatus(app.id, "Rejected")} className="text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors">Reject</button>
                        </>
                      )}
                      {app.status === "Shortlisted" && (
                        <>
                          <button onClick={() => updateStatus(app.id, "Accepted")} className="text-xs font-semibold text-white bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-lg transition-colors">Accept</button>
                          <button onClick={() => updateStatus(app.id, "Rejected")} className="text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors">Reject</button>
                        </>
                      )}
                    </div>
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

export default function ApplicationsPage() {
  return (
    <Suspense>
      <ApplicationsContent />
    </Suspense>
  );
}
