"use client";

import Link from "next/link";
import { useWorkTrackingOptional } from "@/lib/workTracking/WorkTrackingProvider";

interface WorkTrackingBarProps {
  variant?: "dashboard" | "navbar";
}

export default function WorkTrackingBar({ variant = "dashboard" }: WorkTrackingBarProps) {
  const tracking = useWorkTrackingOptional();
  if (!tracking?.isActive || !tracking.session) return null;

  const {
    session,
    displayTime,
    actionLoading,
    screenSharing,
    shareScreen,
    pauseTracking,
    resumeTracking,
    stopTracking,
  } = tracking;
  const isRunning = session.status === "running";
  const needsScreen = isRunning && !screenSharing;

  const compact = variant === "navbar";

  return (
    <div
      className={`work-tracking-bar flex items-center gap-2 shrink-0 rounded-xl border ${
        compact
          ? "bg-emerald-50 border-emerald-200 px-2.5 py-1.5"
          : "bg-emerald-50 border-emerald-200 px-3 py-1.5"
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full shrink-0 ${
          needsScreen ? "bg-blue-500 animate-pulse" : isRunning ? "bg-green-500 animate-pulse" : "bg-amber-400"
        }`}
        title={needsScreen ? "Share screen for desktop capture" : isRunning ? "Tracking" : "Paused"}
      />
      <div className="min-w-0">
        <p className={`font-mono font-bold text-emerald-800 leading-none ${compact ? "text-xs" : "text-sm"}`}>
          {displayTime}
        </p>
        {!compact && (
          <Link
            href={`/dashboard/jobs/${session.jobId}`}
            className="text-[10px] text-emerald-600 hover:text-emerald-800 truncate block max-w-[140px]"
          >
            {session.jobTitle}
          </Link>
        )}
      </div>
      {needsScreen && (
        <button
          type="button"
          disabled={actionLoading}
          onClick={() => shareScreen()}
          className={`font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50 ${
            compact ? "text-[10px] px-2 py-1" : "text-xs px-2.5 py-1"
          }`}
        >
          Share screen
        </button>
      )}
      <button
        type="button"
        disabled={actionLoading}
        onClick={() => (isRunning ? pauseTracking() : resumeTracking())}
        className={`font-semibold rounded-lg transition-colors disabled:opacity-50 ${
          compact
            ? "text-[10px] text-emerald-700 hover:bg-emerald-100 px-2 py-1"
            : "text-xs text-emerald-700 hover:bg-emerald-100 px-2.5 py-1"
        }`}
      >
        {isRunning ? "Pause" : "Resume"}
      </button>
      <button
        type="button"
        disabled={actionLoading}
        onClick={() => stopTracking()}
        className={`font-semibold text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors disabled:opacity-50 ${
          compact ? "text-[10px] px-2 py-1" : "text-xs px-2.5 py-1"
        }`}
      >
        Stop
      </button>
    </div>
  );
}
