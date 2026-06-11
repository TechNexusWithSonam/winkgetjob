"use client";

import { useState } from "react";

interface TrackingSessionActionModalProps {
  sessionId: string;
  freelancerName: string;
  approvalStatus: string;
  status: string;
  onClose: () => void;
  onComplete: () => void;
}

export default function TrackingSessionActionModal({
  sessionId,
  freelancerName,
  approvalStatus,
  status,
  onClose,
  onComplete,
}: TrackingSessionActionModalProps) {
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const approval = approvalStatus || "pending";
  const canAct = status === "stopped";
  const showApprove = canAct && (approval === "pending" || approval === "rejected");
  const showReject = canAct && (approval === "pending" || approval === "approved");

  async function submit(action: "approve" | "reject") {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/employer/work-tracking/sessions/${encodeURIComponent(sessionId)}/${action}`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reason: reason.trim() || undefined }),
        },
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.message || `Could not ${action} session.`);
        return;
      }
      onComplete();
      onClose();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-900">Review tracking session</h3>
          <p className="text-xs text-slate-500 mt-1">
            {freelancerName} · <span className="font-mono">{sessionId}</span>
          </p>
        </div>

        <div className="px-5 py-4 space-y-4">
          <p className="text-sm text-slate-600">
            Are you sure you want to approve or reject this tracking session? This updates the freelancer&apos;s
            logged hours for this job.
          </p>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1.5">
              Reason (optional)
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={4}
              placeholder="Write a short reason for your decision…"
              className="w-full text-sm border border-slate-200 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-green-500/30 resize-none"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{error}</p>
          )}
        </div>

        <div className="px-5 py-4 border-t border-slate-100 flex gap-2">
          <button
            type="button"
            disabled={loading}
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>
          {showReject && (
            <button
              type="button"
              disabled={loading}
              onClick={() => submit("reject")}
              className="flex-1 py-2.5 rounded-xl border border-red-200 text-red-600 text-sm font-bold hover:bg-red-50 disabled:opacity-50"
            >
              {loading ? "Please wait…" : "Reject"}
            </button>
          )}
          {showApprove && (
            <button
              type="button"
              disabled={loading}
              onClick={() => submit("approve")}
              className="flex-1 py-2.5 rounded-xl bg-green-600 text-white text-sm font-bold hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? "Please wait…" : "Approve"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
