"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import ProfileAvatar from "@/app/components/ProfileAvatar";
import RichTextView from "@/app/components/RichTextView";

function looksLikeHtml(value: string) {
  return /<[a-z][\s\S]*>/i.test(value);
}

interface JobApplication {
  id: string;
  seekerId: string;
  name: string;
  initials: string;
  avatarColor: string;
  avatarUrl?: string | null;
  role: string;
  status: string;
  statusDisplay: string;
  coverLetter: string;
  proposedRate: number | null;
  proposedRateDisplay: string;
  availability: string;
  submittedAt: string;
  skills: string[];
}

interface JobDetailData {
  job: {
    id: string;
    title: string;
    postingType?: "job" | "task";
    description: string;
    category: string;
    budget: string;
    type: string;
    status: string;
    skills: string[];
    experience?: string;
    workMode?: string;
    jobRole?: string;
    department?: string;
    area?: string;
    location?: string;
    employmentType?: string;
    shift?: string;
    education?: string;
    gender?: string;
    jobType?: string;
    salaryType?: string;
    budgetAmount?: number;
    budgetMax?: number | null;
    duration?: string;
    responsibilities?: string[];
    requirements?: string[];
    jobVacancy?: number;
    vacanciesFilled?: number;
    applications?: number;
    hires?: number;
    postedAt?: string;
    deadline?: string;
    deadlineIso?: string;
    faqs?: { q: string; a: string }[];
    perks?: string[];
  };
  acceptedApplicants: Array<{
    id: string;
    name: string;
    initials: string;
    role: string;
    contractJobId: string | null;
  }>;
  applications: JobApplication[];
  links?: {
    publicJobUrl: string;
    workTrackingSessionsUrl?: string | null;
  };
}

const STATUS_STYLE: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  shortlisted: "bg-blue-100 text-blue-700",
  accepted: "bg-green-100 text-green-700",
  rejected: "bg-slate-100 text-slate-500",
};

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

function DetailRow({ label, value }: { label: string; value?: string | number | null }) {
  if (value == null || value === "") return null;
  return (
    <div className="py-2.5 border-b border-slate-50 last:border-0">
      <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide mb-0.5">{label}</p>
      <p className="text-sm text-slate-800 whitespace-pre-wrap">{value}</p>
    </div>
  );
}

export default function EmployerJobDetailPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const [data, setData] = useState<JobDetailData | null>(null);
  const [loading, setLoading] = useState(true);

  const loadDetail = useCallback(async () => {
    if (!jobId) return;
    const res = await fetch(`/api/employer/jobs/${jobId}/detail`, { credentials: "include", cache: "no-store" });
    const json = await res.json().catch(() => null);
    if (!res.ok || !json?.job) {
      setData(null);
      return;
    }
    const { success: _s, ...detail } = json;
    setData(detail as JobDetailData);
  }, [jobId]);

  useEffect(() => {
    setLoading(true);
    loadDetail().finally(() => setLoading(false));
  }, [loadDetail]);

  if (loading) {
    return (
      <div className="space-y-4 max-w-[1100px]">
        <Skeleton className="h-10 w-80" />
        <Skeleton className="h-32" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-20">
        <h1 className="text-xl font-bold text-slate-900 mb-2">Job not found</h1>
        <Link href="/employer/jobs" className="text-sm text-green-600 font-semibold">Back to My Jobs</Link>
      </div>
    );
  }

  const { job, applications = [], links } = data;
  const publicUrl = links?.publicJobUrl || `/jobs/${job.id}`;
  const progressUrl =
    links?.workTrackingSessionsUrl || `/employer/work-tracking/tracking-sessions/${encodeURIComponent(job.id)}`;

  return (
    <div className="space-y-6 max-w-[1100px]">
      <div>
        <Link href="/employer/jobs" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-green-600 mb-3">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          My Jobs
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className={`text-xs font-extrabold px-2.5 py-1 rounded-full shadow-sm ${job.postingType === "task" ? "bg-purple-600 text-white" : "bg-blue-600 text-white"}`}>
                {job.postingType === "task" ? "TASK" : "JOB"}
              </span>
              <h1 className="text-2xl font-extrabold text-slate-900">{job.title}</h1>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-green-100 text-green-700">{job.status}</span>
            </div>
            <p className="text-sm text-slate-500">{job.category} · {job.budget} · {job.type}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              href={progressUrl}
              className="text-sm font-semibold text-blue-600 border border-blue-200 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg"
            >
              View Progress
            </Link>
            <Link
              href={publicUrl}
              target="_blank"
              className="text-sm font-semibold text-blue-600 border border-blue-200 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg"
            >
              View Public Job
            </Link>
            <Link
              href={`/employer/jobs/${jobId}/edit`}
              className="text-sm font-semibold text-slate-600 border border-slate-200 hover:bg-slate-50 px-4 py-2 rounded-lg"
            >
              Edit Job
            </Link>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h2 className="font-bold text-slate-900 mb-4">Job Posting Details</h2>
          <DetailRow label="Job Title" value={job.title} />
          <DetailRow label="Department / Category" value={job.department || job.category} />
          <DetailRow label="Job Role" value={job.jobRole} />
          <DetailRow label="Location / Area" value={job.area || job.location} />
          <DetailRow label="Salary / Budget" value={job.budget} />
          <DetailRow label="Salary Type" value={job.salaryType} />
          {job.budgetMax != null && job.budgetMax > 0 && (
            <DetailRow label="Salary Max" value={`₹${Number(job.budgetMax).toLocaleString("en-IN")}`} />
          )}
          <DetailRow label="Job Type" value={job.jobType} />
          <DetailRow label="Work Mode" value={job.workMode} />
          <DetailRow label="Employment Type" value={job.employmentType} />
          <DetailRow label="Shift" value={job.shift} />
          <DetailRow label="Experience Required" value={job.experience} />
          <DetailRow label="Education" value={job.education} />
          <DetailRow label="Gender Preference" value={job.gender} />
          <DetailRow label="Duration" value={job.duration} />
          <DetailRow label="Vacancies" value={`${job.vacanciesFilled ?? 0} / ${job.jobVacancy ?? 1} filled`} />
          <DetailRow label="Posted" value={job.postedAt} />
          <DetailRow label="Deadline" value={job.deadline} />
          <DetailRow label="Applications" value={job.applications ?? applications.length} />
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <h2 className="font-bold text-slate-900">Responsibilities & Requirements</h2>
          <div>
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide mb-1">Description</p>
            {looksLikeHtml(job.description) ? (
              <RichTextView html={job.description} />
            ) : (
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">{job.description}</p>
            )}
          </div>
          {(job.responsibilities?.length ?? 0) > 0 && (
            <div>
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide mb-2">Responsibilities</p>
              <ul className="space-y-1.5">
                {job.responsibilities!.map((r, i) => (
                  <li key={i} className="text-sm text-slate-600 flex gap-2">
                    <span className="text-green-500 shrink-0">✓</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {(job.requirements?.length ?? 0) > 0 && (
            <div>
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide mb-2">Requirements</p>
              <ul className="space-y-1.5">
                {job.requirements!.map((r, i) => (
                  <li key={i} className="text-sm text-slate-600 flex gap-2">
                    <span className="text-slate-400 shrink-0">•</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide mb-2">Skills</p>
            <div className="flex flex-wrap gap-1.5">
              {(job.skills ?? []).map((s) => (
                <span key={s} className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg">{s}</span>
              ))}
            </div>
          </div>
          {(job.faqs?.filter((f) => f.q?.trim()).length ?? 0) > 0 && (
            <div>
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide mb-2">FAQs</p>
              <div className="space-y-2">
                {job.faqs!.filter((f) => f.q?.trim()).map((f, i) => (
                  <div key={i} className="text-sm bg-slate-50 rounded-lg p-3">
                    <p className="font-semibold text-slate-800">{f.q}</p>
                    {f.a && <p className="text-slate-600 mt-1">{f.a}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-bold text-slate-900">All Applications</h2>
            <p className="text-xs text-slate-400 mt-0.5">{applications.length} total</p>
          </div>
          <Link
            href={`/employer/applications?jobId=${job.id}`}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            Manage applications →
          </Link>
        </div>
        {applications.length === 0 ? (
          <p className="px-5 py-8 text-sm text-slate-400 text-center">No applications yet.</p>
        ) : (
          <div className="divide-y divide-slate-50">
            {applications.map((app) => (
              <div key={app.id} className="px-5 py-4">
                <div className="flex items-start gap-3">
                  <ProfileAvatar
                    avatarUrl={app.avatarUrl}
                    initials={app.initials}
                    avatarColor={app.avatarColor}
                    className="w-10 h-10 rounded-xl shrink-0"
                    textClassName="text-xs font-bold"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{app.name}</p>
                        <p className="text-xs text-slate-400">{app.role}</p>
                      </div>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_STYLE[app.status] || STATUS_STYLE.pending}`}>
                        {app.statusDisplay}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-3 mt-2 text-xs text-slate-500">
                      <span>Proposed: {app.proposedRateDisplay}</span>
                      {app.availability && <span>Available: {app.availability}</span>}
                      <span>
                        Applied: {new Date(app.submittedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </span>
                    </div>
                    {app.coverLetter && (
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed line-clamp-3">{app.coverLetter}</p>
                    )}
                    {app.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {app.skills.map((s) => (
                          <span key={s} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{s}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
