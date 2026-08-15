"use client";

import { Suspense, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useSession } from "@/lib/hooks/useSession";
import { AlertTriangleIcon, LockIcon, CheckCircleIcon, ClipboardListIcon, UserIcon } from "../components/Icon";

type TargetType = "Job" | "User";

const REASONS = [
  "Spam or Misleading",
  "Scam or Fraud",
  "Inappropriate Content",
  "Harassment or Abuse",
  "Fake Profile or Job",
  "Payment Issue",
  "Other",
];

const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;

interface FormState {
  targetType: TargetType;
  targetReference: string;
  reason: string;
  description: string;
}

function ReportContent() {
  const searchParams = useSearchParams();
  const { user, loading: sessionLoading } = useSession();

  const initialType: TargetType = searchParams.get("type") === "user" ? "User" : "Job";
  const [form, setForm] = useState<FormState>({
    targetType: initialType,
    targetReference: searchParams.get("ref") ?? "",
    reason: "",
    description: "",
  });
  const [attachment, setAttachment] = useState<File | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [reportId, setReportId] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    if (file && file.size > MAX_ATTACHMENT_BYTES) {
      setErrorMessage("Attachment must be 5MB or smaller.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      setAttachment(null);
      return;
    }
    setErrorMessage("");
    setAttachment(file);
  }

  function validate(): boolean {
    const errors: Partial<Record<keyof FormState, string>> = {};
    if (!form.targetReference.trim()) {
      errors.targetReference = `Please tell us which ${form.targetType.toLowerCase()} you're reporting.`;
    } else if (form.targetReference.trim().length > 200) {
      errors.targetReference = "Must be 200 characters or fewer.";
    }
    if (!form.reason) {
      errors.reason = "Please select a reason.";
    }
    const descLen = form.description.trim().length;
    if (descLen < 20) {
      errors.description = "Please provide at least 20 characters of detail.";
    } else if (descLen > 1000) {
      errors.description = "Description must be 1000 characters or fewer.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting" || status === "success") return;
    if (!validate()) return;

    setStatus("submitting");
    setErrorMessage("");

    const body = new FormData();
    body.append("targetType", form.targetType);
    body.append("targetReference", form.targetReference.trim());
    body.append("reason", form.reason);
    body.append("description", form.description.trim());
    if (attachment) body.append("attachment", attachment);

    const endpoint = user?.role === "employer" ? "/api/employer/reports" : "/api/user/reports";

    try {
      const res = await fetch(endpoint, { method: "POST", body, credentials: "include" });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setReportId(data?.data?.reportId ?? "");
        setStatus("success");
        return;
      }

      const message = data?.error?.message || "Something went wrong. Please try again.";
      setErrorMessage(message);
      setStatus("error");
    } catch {
      setErrorMessage("Network error — please check your connection and try again.");
      setStatus("error");
    }
  }

  function resetForm() {
    setForm({ targetType: "Job", targetReference: "", reason: "", description: "" });
    setAttachment(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setStatus("idle");
    setErrorMessage("");
    setReportId("");
  }

  const descLength = form.description.length;

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-br from-red-50 via-white to-orange-50 py-14 sm:py-16 border-b border-gray-100">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <AlertTriangleIcon className="w-3.5 h-3.5" /> Trust &amp; Safety
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Report a Job or User</h1>
          <p className="text-gray-600 leading-relaxed max-w-lg mx-auto">
            Seen a scam, fraud, harassment, or a policy violation? Let us know and our Trust &amp; Safety team will review it.
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {sessionLoading ? (
          <div className="h-96 bg-gray-50 rounded-3xl animate-pulse" />
        ) : !user ? (
          <div className="bg-white border border-gray-100 rounded-3xl shadow-sm p-10 text-center">
            <div className="w-14 h-14 rounded-2xl bg-gray-100 text-gray-500 flex items-center justify-center mx-auto mb-4">
              <LockIcon className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Sign in to submit a report</h2>
            <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">
              We ask reporters to sign in so our Trust &amp; Safety team can follow up if we need more information.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/login" className="bg-green-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-green-700 transition-colors text-sm">
                Sign In
              </Link>
              <Link href="/register" className="border border-gray-200 text-gray-700 font-semibold px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors text-sm">
                Create Account
              </Link>
            </div>
          </div>
        ) : status === "success" ? (
          <div className="bg-green-50 border border-green-200 rounded-3xl p-10 text-center">
            <div className="w-16 h-16 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircleIcon className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Report submitted</h2>
            <p className="text-gray-600 text-sm mb-6 max-w-sm mx-auto">
              Thanks for helping keep WinkGetJob safe. Our Trust &amp; Safety team will review your report and take action if needed.
            </p>
            {reportId && <p className="text-xs text-gray-400 mb-6">Reference ID: {reportId}</p>}
            <button onClick={resetForm} className="text-sm font-semibold text-green-600 hover:underline">
              Submit another report
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white border border-gray-100 rounded-3xl shadow-sm p-6 sm:p-8 space-y-6">
            {/* Type selector */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">What are you reporting?</label>
              <div className="grid grid-cols-2 gap-3">
                {(["Job", "User"] as TargetType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => updateField("targetType", type)}
                    className={`py-3 rounded-xl text-sm font-semibold border transition-colors ${
                      form.targetType === type
                        ? "bg-red-50 border-red-300 text-red-700"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      {type === "Job" ? <ClipboardListIcon className="w-4 h-4" /> : <UserIcon className="w-4 h-4" />}
                      {type === "Job" ? "A Job Posting" : "A User"}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Target reference */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {form.targetType === "Job" ? "Job title, ID, or link" : "Username, email, or profile link"}
              </label>
              <input
                type="text"
                value={form.targetReference}
                onChange={(e) => updateField("targetReference", e.target.value)}
                placeholder={form.targetType === "Job" ? "e.g. \"Senior React Developer\" or job link" : "e.g. username, email, or profile link"}
                className={`w-full px-4 py-3 rounded-xl border bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition ${fieldErrors.targetReference ? "border-red-400" : "border-gray-200"}`}
              />
              {fieldErrors.targetReference && <p className="text-xs text-red-600 mt-1.5">{fieldErrors.targetReference}</p>}
            </div>

            {/* Reason */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Reason</label>
              <select
                value={form.reason}
                onChange={(e) => updateField("reason", e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border bg-gray-50 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition appearance-none ${fieldErrors.reason ? "border-red-400" : "border-gray-200"}`}
              >
                <option value="">Select a reason…</option>
                {REASONS.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
              {fieldErrors.reason && <p className="text-xs text-red-600 mt-1.5">{fieldErrors.reason}</p>}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
              <textarea
                rows={5}
                value={form.description}
                onChange={(e) => updateField("description", e.target.value)}
                placeholder="Describe what happened in as much detail as possible — this helps our team investigate faster."
                className={`w-full px-4 py-3 rounded-xl border bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition resize-none ${fieldErrors.description ? "border-red-400" : "border-gray-200"}`}
              />
              <div className="flex items-center justify-between mt-1.5">
                {fieldErrors.description ? (
                  <p className="text-xs text-red-600">{fieldErrors.description}</p>
                ) : <span />}
                <p className="text-xs text-gray-400">{descLength} / 1000</p>
              </div>
            </div>

            {/* Attachment */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Attachment (optional)</label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full text-sm text-gray-600 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 cursor-pointer"
              />
              <p className="text-xs text-gray-400 mt-1.5">Screenshot or image, up to 5MB.</p>
            </div>

            {status === "error" && errorMessage && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">{errorMessage}</p>
            )}
            {status !== "error" && errorMessage && (
              <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5">{errorMessage}</p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full py-3 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700 active:scale-[0.99] transition-all shadow-sm shadow-red-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {status === "submitting" ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                  </svg>
                  Submitting…
                </>
              ) : (
                "Submit Report"
              )}
            </button>

            <p className="text-center text-xs text-gray-400">
              False reports may result in action against your account. All reports are reviewed by our Trust &amp; Safety team.
            </p>
          </form>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default function ReportClient() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ReportContent />
    </Suspense>
  );
}
