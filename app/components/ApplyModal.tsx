"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { checkSeekerCanApply, SKILLS_REQUIRED_MSG } from "@/lib/seekerSkills";
import { formatBudgetRange, budgetLabel } from "@/lib/formatBudget";

export interface ApplyJobInfo {
  id: string;
  title: string;
  company: string;
  budget: number;
  budgetMax?: number | null;
  budgetType: string;
}

function budgetLabelLocal(type: string) {
  return budgetLabel(type);
}

interface ApplyModalProps {
  job: ApplyJobInfo;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function ApplyModal({ job, onClose, onSuccess }: ApplyModalProps) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [coverLetter, setCoverLetter] = useState("");
  const [rate, setRate] = useState(String(job.budget));
  const [availability, setAvailability] = useState("Immediately");
  const [attachResume, setAttachResume] = useState(true);
  const [resumeReady, setResumeReady] = useState<boolean | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [skillsBlocked, setSkillsBlocked] = useState(false);
  const [checkingSkills, setCheckingSkills] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    checkSeekerCanApply()
      .then((result) => {
        if (!result.ok) {
          setSkillsBlocked(true);
          setError(result.message);
        }
      })
      .finally(() => setCheckingSkills(false));
  }, []);

  useEffect(() => {
    fetch("/api/user/resume/status")
      .then((r) => r.ok ? r.json() : { ready: false })
      .then((res) => {
        const ready = !!res.ready;
        setResumeReady(ready);
        if (!ready) setAttachResume(false);
      })
      .catch(() => {
        setResumeReady(false);
        setAttachResume(false);
      });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const proposedRate = Number(rate);
    if (job.budgetMax && proposedRate > job.budgetMax) {
      setError(`Your bid cannot exceed ₹${job.budgetMax.toLocaleString("en-IN")}.`);
      return;
    }
    setSubmitting(true);

    try {
      const res = await fetch(`/api/user/jobs/${job.id}/apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          coverLetter: coverLetter.trim(),
          proposedRate: Number(rate),
          availability,
          attachResume,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.status === 401) {
        router.push(`/login?redirect=/jobs/${job.id}`);
        return;
      }
      if (!res.ok) {
        const code = data?.error?.code;
        const msg =
          data?.error?.message ||
          data?.message ||
          (code === "ALREADY_APPLIED"
            ? "You have already applied to this job."
            : code === "SKILLS_REQUIRED"
              ? SKILLS_REQUIRED_MSG
              : "Could not submit application. Please try again.");
        if (code === "SKILLS_REQUIRED") setSkillsBlocked(true);
        setError(msg);
        return;
      }
      setStep(3);
      onSuccess?.();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const letterLen = coverLetter.trim().length;
  const letterValid = letterLen >= 50 && letterLen <= 2000;

  const modal = (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
      onClick={onClose}
    >
      <div
        className="relative z-[201] bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[min(90vh,720px)] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-5 text-white shrink-0">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-green-200 text-xs font-medium mb-1">Applying to</p>
              <h2 id="apply-modal-title" className="font-bold text-base leading-snug">{job.title}</h2>
              <p className="text-green-100 text-sm mt-0.5">{job.company}</p>
            </div>
            <button type="button" onClick={onClose} className="text-green-200 hover:text-white transition-colors mt-0.5">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          {step < 3 && (
            <div className="flex items-center gap-2 mt-4">
              {[1, 2].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= s ? "bg-white text-green-700" : "bg-white/20 text-white"}`}>
                    {step > s ? "✓" : s}
                  </div>
                  <span className={`text-xs ${step >= s ? "text-white" : "text-green-300"}`}>
                    {s === 1 ? "Your Proposal" : "Rate & Availability"}
                  </span>
                  {s < 2 && <div className="w-8 h-0.5 bg-white/30" />}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 overflow-y-auto flex-1 bg-white">
          {checkingSkills ? (
            <div className="py-10 text-center text-sm text-gray-500">Checking your profile…</div>
          ) : skillsBlocked ? (
            <div className="text-center py-4">
              <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">⚠️</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Skills required</h3>
              <p className="text-sm text-gray-500 mb-6 leading-relaxed">{SKILLS_REQUIRED_MSG}</p>
              <div className="flex gap-3">
                <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
                  Close
                </button>
                <Link href="/dashboard/settings" className="flex-1 py-3 rounded-xl bg-green-600 text-white text-sm font-semibold text-center hover:bg-green-700 transition">
                  Add Skills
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
              <h3 className="text-xl font-bold text-gray-900 mb-2">Application Submitted!</h3>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                Your proposal has been sent to <span className="font-medium text-gray-700">{job.company}</span>. They typically respond within 24–48 hours.
              </p>
              <div className="flex gap-3">
                <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
                  Close
                </button>
                <Link href="/dashboard/applications" className="flex-1 py-3 rounded-xl bg-green-600 text-white text-sm font-semibold text-center hover:bg-green-700 transition">
                  View My Applications
                </Link>
              </div>
            </div>
          ) : step === 1 ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (letterValid) setStep(2);
                else setError("Cover letter must be 50–2000 characters.");
              }}
              className="space-y-5"
            >
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Cover Letter <span className="text-gray-400 font-normal">(required, 50–2000 chars)</span>
                </label>
                <textarea
                  rows={6}
                  required
                  value={coverLetter}
                  onChange={(e) => { setCoverLetter(e.target.value); setError(null); }}
                  placeholder="Introduce yourself and explain why you're a great fit for this role..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition resize-none"
                />
                <p className={`text-xs mt-1.5 ${letterValid ? "text-gray-400" : "text-amber-600"}`}>{letterLen}/2000 characters</p>
              </div>
              {error && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}
              <button
                type="submit"
                disabled={!letterValid}
                className="w-full py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 active:scale-[0.99] transition-all disabled:opacity-50"
              >
                Continue →
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Your Rate (₹/{budgetLabelLocal(job.budgetType)})
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold text-sm">₹</span>
                  <input
                    type="number"
                    required
                    min={1}
                    max={job.budgetMax || undefined}
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                    className="w-full pl-8 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1.5">
                  Client&apos;s budget: {formatBudgetRange(job.budget, job.budgetMax, `/${budgetLabelLocal(job.budgetType)}`)}
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Availability</label>
                <div className="grid grid-cols-3 gap-2">
                  {["Immediately", "1 week", "2 weeks"].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAvailability(opt)}
                      className={`py-2.5 rounded-xl border text-xs font-semibold transition ${
                        availability === opt
                          ? "border-green-500 bg-green-50 text-green-700"
                          : "border-gray-200 text-gray-600 hover:border-gray-300"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {resumeReady === false ? (
                <div className="p-3 rounded-xl border border-amber-200 bg-amber-50">
                  <p className="text-sm text-amber-800 font-medium">Complete your profile to attach a resume</p>
                  <p className="text-xs text-amber-700 mt-0.5">
                    Add a title, summary, skills, and at least one work experience or education entry, then{" "}
                    <Link href="/dashboard/profile" target="_blank" className="underline font-semibold">update your profile</Link>.
                  </p>
                </div>
              ) : (
                <label className="flex items-start gap-2.5 p-3 rounded-xl border border-gray-200 bg-gray-50 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={attachResume}
                    onChange={(e) => setAttachResume(e.target.checked)}
                    disabled={resumeReady !== true}
                    className="mt-0.5 w-4 h-4 accent-green-600 rounded disabled:opacity-50"
                  />
                  <span className="text-sm text-gray-700">
                    Attach my WinkGetJob resume
                    <Link href="/dashboard/resume" target="_blank" className="ml-1.5 text-green-600 hover:underline font-medium">
                      Preview
                    </Link>
                    <span className="block text-xs text-gray-400 mt-0.5">Generated from your profile — skills, bio, portfolio, and experience.</span>
                  </span>
                </label>
              )}

              {error && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}

              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(1)} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
                  ← Back
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 active:scale-[0.99] transition-all disabled:opacity-50"
                >
                  {submitting ? "Submitting…" : "Submit Application"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );

  if (!mounted) return null;
  return createPortal(modal, document.body);
}
