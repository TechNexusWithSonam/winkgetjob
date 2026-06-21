"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ProfileAvatar from "./ProfileAvatar";

interface ActiveJob {
  id: string;
  title: string;
}

interface SendMessageModalProps {
  freelancerId: string;
  freelancerName: string;
  freelancerInitials: string;
  freelancerAvatarColor: string;
  freelancerAvatarUrl?: string | null;
  onClose: () => void;
}

export default function SendMessageModal({
  freelancerId,
  freelancerName,
  freelancerInitials,
  freelancerAvatarColor,
  freelancerAvatarUrl,
  onClose,
}: SendMessageModalProps) {
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ conversationId: string } | null>(null);
  const [activeJobs, setActiveJobs] = useState<ActiveJob[]>([]);
  const [selectedJobId, setSelectedJobId] = useState("");
  const [jobsLoading, setJobsLoading] = useState(true);

  useEffect(() => {
    fetch("/api/employer/jobs?status=Active&limit=50", { credentials: "include" })
      .then((r) => r.json())
      .then((d) => {
        const jobs: ActiveJob[] = (d.data || [])
          .filter((j: { id?: string; title?: string }) => j.id && j.title)
          .map((j: { id: string; title: string }) => ({ id: j.id, title: j.title }));
        setActiveJobs(jobs);
        if (jobs[0]) setSelectedJobId(jobs[0].id);
      })
      .catch(() => setActiveJobs([]))
      .finally(() => setJobsLoading(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = message.trim();
    if (!text) return;

    setSubmitting(true);
    setError(null);

    const selectedJob = activeJobs.find((j) => j.id === selectedJobId);
    const body: Record<string, string> = { freelancerId, text };
    if (selectedJob) {
      body.jobId = selectedJob.id;
      body.jobTitle = selectedJob.title;
    }

    try {
      const res = await fetch("/api/employer/messages", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.message || data.error?.message || "Failed to send message.");
        return;
      }
      const conversationId = data.data?.conversationId ?? data.conversationId;
      if (conversationId) {
        setSuccess({ conversationId });
      } else {
        onClose();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900">Send Message</h2>
          <button onClick={onClose} className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-6 py-5">
          {success ? (
            <div className="text-center space-y-4">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-sm text-gray-600">Your message was sent to <span className="font-semibold text-gray-900">{freelancerName}</span>.</p>
              <div className="flex gap-3">
                <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50">
                  Close
                </button>
                <Link
                  href={`/employer/messages?conversation=${success.conversationId}`}
                  className="flex-1 py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 text-center"
                >
                  View in Messages
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 mb-5 p-3 bg-gray-50 rounded-xl">
                <ProfileAvatar
                  initials={freelancerInitials}
                  avatarColor={freelancerAvatarColor}
                  avatarUrl={freelancerAvatarUrl}
                  className="w-12 h-12 rounded-xl shrink-0"
                />
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{freelancerName}</p>
                  <p className="text-xs text-gray-400">Freelancer</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {!jobsLoading && activeJobs.length > 0 && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Related Job (optional)</label>
                    <select
                      value={selectedJobId}
                      onChange={(e) => setSelectedJobId(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm"
                    >
                      <option value="">No job selected</option>
                      {activeJobs.map((j) => (
                        <option key={j.id} value={j.id}>{j.title}</option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message</label>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => { setMessage(e.target.value); setError(null); }}
                    placeholder={`Write your message to ${freelancerName}...`}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm resize-none outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500"
                  />
                </div>

                {error && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}

                <div className="flex gap-3 pt-1">
                  <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50">
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting || !message.trim()}
                    className="flex-1 py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? "Sending…" : "Send Message"}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
