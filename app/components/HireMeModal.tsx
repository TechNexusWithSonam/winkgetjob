"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ProfileAvatar from "./ProfileAvatar";

export interface HireFreelancerInfo {
  id: string;
  name: string;
  role: string;
  initials: string;
  avatarColor: string;
  avatarUrl?: string | null;
  rating: number;
  reviews: number;
  rate: number;
  responseTime?: string;
}

interface HireMeModalProps {
  freelancer: HireFreelancerInfo;
  onClose: () => void;
}

interface ActiveJob {
  id: string;
  title: string;
}

export default function HireMeModal({ freelancer, onClose }: HireMeModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [projectType, setProjectType] = useState<"hourly" | "fixed">("hourly");
  const [budget, setBudget] = useState("");
  const [budgetError, setBudgetError] = useState("");
  const [duration, setDuration] = useState("1 week");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeJobs, setActiveJobs] = useState<ActiveJob[]>([]);
  const [selectedJobId, setSelectedJobId] = useState("");
  const [jobsLoading, setJobsLoading] = useState(true);

  useEffect(() => {
    fetch("/api/employer/jobs?status=Active&limit=50", { credentials: "include" })
      .then((r) => r.json())
      .then((d) => {
        const jobs: ActiveJob[] = (d.data || [])
          .filter((j: { id?: string; title?: string; status?: string }) => j.id && j.title)
          .map((j: { id: string; title: string }) => ({ id: j.id, title: j.title }));
        setActiveJobs(jobs);
        if (jobs[0]) setSelectedJobId(jobs[0].id);
      })
      .catch(() => setActiveJobs([]))
      .finally(() => setJobsLoading(false));
  }, []);

  function buildOfferedBudget() {
    const num = Number(budget);
    if (projectType === "hourly") {
      const weekly = num * (freelancer.rate || 0);
      return `₹${weekly.toLocaleString("en-IN")}/week (${num} hrs @ ₹${(freelancer.rate || 0).toLocaleString("en-IN")}/hr)`;
    }
    return `₹${num.toLocaleString("en-IN")} fixed`;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (description.trim().length < 20) {
      setError("Project description must be at least 20 characters.");
      return;
    }
    setError(null);
    if (!selectedJobId) {
      setError("You must post an active job before inviting freelancers.");
      return;
    }
    setSubmitting(true);

    try {
      const selectedJob = activeJobs.find((j) => j.id === selectedJobId);
      const res = await fetch("/api/employer/proposals/sent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          freelancerId: String(freelancer.id),
          freelancerName: freelancer.name,
          freelancerTitle: freelancer.role,
          freelancerRating: freelancer.rating,
          freelancerReviews: freelancer.reviews,
          jobId: selectedJobId,
          jobTitle: selectedJob?.title || "",
          offeredBudget: buildOfferedBudget(),
          message: `Duration: ${duration}\n\n${description.trim()}`,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.message || data?.error?.message || "Could not send hire request.");
        return;
      }
      setStep(3);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden">
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-6 py-5 text-white">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <ProfileAvatar
                avatarUrl={freelancer.avatarUrl}
                initials={freelancer.initials}
                avatarColor={freelancer.avatarColor}
                className="w-10 h-10 rounded-xl shrink-0"
                textClassName="text-sm"
              />
              <div>
                <p className="text-slate-300 text-xs">Sending hire request to</p>
                <h2 className="font-bold text-base">{freelancer.name}</h2>
                <p className="text-slate-300 text-xs mt-0.5">{freelancer.role}</p>
              </div>
            </div>
            <button type="button" onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6">
          {jobsLoading ? (
            <div className="py-10 text-center text-sm text-gray-500">Loading your job posts…</div>
          ) : activeJobs.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-gray-600 text-sm mb-4">Post an active job before you can invite freelancers.</p>
              <div className="flex gap-3">
                <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700">
                  Close
                </button>
                <Link href="/employer/post-job" className="flex-1 py-3 rounded-xl bg-green-600 text-white text-sm font-semibold text-center hover:bg-green-700">
                  Post a Job
                </Link>
              </div>
            </div>
          ) : step === 3 ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Hire Request Sent!</h3>
              <p className="text-gray-500 text-sm mb-6">
                Your request has been sent to <span className="font-semibold text-gray-800">{freelancer.name}</span>.
              </p>
              <div className="flex gap-3">
                <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
                  Close
                </button>
                <Link href="/employer/proposals" className="flex-1 py-3 rounded-xl bg-green-600 text-white text-sm font-semibold text-center hover:bg-green-700 transition">
                  View Proposals
                </Link>
              </div>
            </div>
          ) : step === 1 ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const num = Number(budget);
                if (!budget.trim() || Number.isNaN(num) || num <= 0) {
                  setBudgetError(projectType === "hourly" ? "Enter hours greater than 0." : "Enter a budget greater than 0.");
                  return;
                }
                setBudgetError("");
                setStep(2);
              }}
              className="space-y-5"
            >
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Select Job Post</label>
                <select
                  value={selectedJobId}
                  onChange={(e) => setSelectedJobId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm"
                  required
                >
                  {activeJobs.map((j) => (
                    <option key={j.id} value={j.id}>{j.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Project Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {(["hourly", "fixed"] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => { setProjectType(type); setBudgetError(""); }}
                      className={`py-3 rounded-xl border text-sm font-semibold transition ${
                        projectType === type ? "border-green-500 bg-green-50 text-green-700" : "border-gray-200 text-gray-600"
                      }`}
                    >
                      {type === "hourly" ? "Hourly Rate" : "Fixed Price"}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  {projectType === "hourly" ? "Estimated Hours/Week" : "Total Budget (₹)"}
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  value={budget}
                  onChange={(e) => { setBudget(e.target.value); setBudgetError(""); }}
                  className={`w-full px-4 py-3 rounded-xl border text-sm ${budgetError ? "border-red-300" : "border-gray-200"} bg-gray-50`}
                />
                {budgetError && <p className="text-xs text-red-600 mt-1">{budgetError}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Project Duration</label>
                <div className="grid grid-cols-3 gap-2">
                  {["1 week", "2 weeks", "1 month", "3 months", "6 months", "Ongoing"].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDuration(d)}
                      className={`py-2.5 rounded-xl border text-xs font-semibold ${
                        duration === d ? "border-green-500 bg-green-50 text-green-700" : "border-gray-200 text-gray-600"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
              <button type="submit" className="w-full py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700">
                Continue →
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Project Description (required)</label>
                <textarea
                  rows={6}
                  required
                  value={description}
                  onChange={(e) => { setDescription(e.target.value); setError(null); }}
                  placeholder={`Tell ${freelancer.name} about your project...`}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm resize-none"
                />
              </div>
              {error && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}
              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(1)} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700">
                  ← Back
                </button>
                <button type="submit" disabled={submitting} className="flex-1 py-3 rounded-xl bg-green-600 text-white text-sm font-semibold disabled:opacity-50">
                  {submitting ? "Sending…" : "Send Request"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
