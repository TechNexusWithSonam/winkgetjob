"use client";

import { useCallback, useEffect, useState } from "react";
import ScreenshotLightbox from "@/app/components/ScreenshotLightbox";
import { formatElapsed } from "@/lib/workTracking/format";

interface Screenshot {
  screenshotId: string;
  elapsedSeconds: number;
  capturedAt: string;
  imageUrl: string;
}

interface SessionDetail {
  sessionId: string;
  jobId: string;
  jobTitle: string;
  status: string;
  approvalStatus: string;
  approvalReason?: string | null;
  elapsedSeconds: number;
  hours: number;
  startedAt: string;
  stoppedAt?: string;
  screenshotCount: number;
}

export interface SessionActionTarget {
  sessionId: string;
  freelancerName: string;
  approvalStatus: string;
  status: string;
}

export interface TrackingSessionDetailModalProps {
  sessionId: string;
  freelancerName: string;
  detailApiUrl?: string;
  readOnly?: boolean;
  onClose: () => void;
  onRequestAction?: (session: SessionActionTarget) => void;
}

function formatWhen(iso: string) {
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default function TrackingSessionDetailModal({
  sessionId,
  freelancerName,
  detailApiUrl,
  readOnly = false,
  onClose,
  onRequestAction,
}: TrackingSessionDetailModalProps) {
  const [session, setSession] = useState<SessionDetail | null>(null);
  const [screenshots, setScreenshots] = useState<Screenshot[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const loadSession = useCallback(() => {
    setLoading(true);
    const url = detailApiUrl
      ?? `/api/employer/work-tracking/sessions/${encodeURIComponent(sessionId)}`;
    return fetch(url, {
      credentials: "include",
      cache: "no-store",
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.success) {
          setSession(d.session);
          setScreenshots(d.screenshots ?? []);
        }
      })
      .finally(() => setLoading(false));
  }, [sessionId, detailApiUrl]);

  useEffect(() => {
    loadSession();
  }, [loadSession]);

  const approval = session?.approvalStatus || "pending";
  const showApprove =
    !readOnly && session?.status === "stopped" && onRequestAction && (approval === "pending" || approval === "rejected");
  const showReject =
    !readOnly && session?.status === "stopped" && onRequestAction && (approval === "pending" || approval === "approved");

  function openActionModal() {
    if (!session || !onRequestAction) return;
    onRequestAction({
      sessionId: session.sessionId,
      freelancerName,
      approvalStatus: session.approvalStatus,
      status: session.status,
    });
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs text-slate-400 mb-0.5">Tracking session · {freelancerName}</p>
            <h2 className="font-bold text-slate-900">{session?.jobTitle || "Session detail"}</h2>
            {session && (
              <div className="flex flex-wrap items-center gap-2 mt-2 text-xs">
                <span className="font-mono font-bold text-emerald-700">{formatElapsed(session.elapsedSeconds)}</span>
                <span className="text-slate-400 capitalize">{session.status}</span>
                <span className={`font-bold px-2 py-0.5 rounded-full ${
                  session.approvalStatus === "approved" ? "bg-green-100 text-green-700"
                    : session.approvalStatus === "rejected" ? "bg-red-100 text-red-600"
                      : "bg-amber-100 text-amber-700"
                }`}>
                  {session.approvalStatus}
                </span>
                <span className="text-slate-500">{screenshots.length} screenshot{screenshots.length === 1 ? "" : "s"}</span>
              </div>
            )}
            {session?.approvalReason && (
              <p className="text-xs text-slate-500 mt-2 bg-slate-50 border border-slate-100 rounded-lg px-3 py-2">
                <span className="font-semibold">Reason:</span> {session.approvalReason}
              </p>
            )}
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700 p-1">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {loading ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-32 bg-slate-100 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : screenshots.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">
              <p className="text-3xl mb-2">📷</p>
              No screenshots were saved for this session yet.
              <p className="text-xs text-slate-400 mt-2">Screenshots are captured every 10 seconds while tracking is running.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {screenshots.map((shot, idx) => (
                <button
                  key={shot.screenshotId}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="text-left rounded-xl border border-slate-200 overflow-hidden hover:border-green-300 hover:shadow-md transition-all bg-white"
                >
                  <div className="relative bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={shot.imageUrl}
                      alt={`Screenshot ${idx + 1}`}
                      className="w-full h-auto max-h-64 object-contain object-top bg-slate-50"
                    />
                  </div>
                  <div className="px-3 py-2.5 border-t border-slate-100 space-y-1">
                    <p className="text-xs font-bold text-emerald-700 font-mono">
                      Progress time: {formatElapsed(shot.elapsedSeconds)}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Captured at: {formatWhen(shot.capturedAt)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {(showApprove || showReject) && (
          <div className="px-5 py-4 border-t border-slate-100 flex gap-2 shrink-0">
            {showApprove && (
              <button
                type="button"
                onClick={openActionModal}
                className="flex-1 py-2.5 rounded-xl bg-green-600 text-white text-sm font-bold hover:bg-green-700"
              >
                Approve Session
              </button>
            )}
            {showReject && (
              <button
                type="button"
                onClick={openActionModal}
                className="flex-1 py-2.5 rounded-xl border border-red-200 text-red-600 text-sm font-bold hover:bg-red-50"
              >
                Reject Session
              </button>
            )}
          </div>
        )}
      </div>

      {lightboxIndex !== null && screenshots.length > 0 && (
        <ScreenshotLightbox
          screenshots={screenshots}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </div>
  );
}
