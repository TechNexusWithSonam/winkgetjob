"use client";

import { useWorkTracking } from "@/lib/workTracking/WorkTrackingProvider";

interface TrackingProgressModalProps {
  jobId: string;
  jobTitle: string;
  onClose: () => void;
}

export default function TrackingProgressModal({ jobId, jobTitle, onClose }: TrackingProgressModalProps) {
  const {
    session,
    displayTime,
    isActive,
    actionLoading,
    error,
    startTracking,
    pauseTracking,
    resumeTracking,
    stopTracking,
    clearError,
    screenSharing,
    shareScreen,
  } = useWorkTracking();

  const isThisJob = session?.jobId === jobId;
  const isRunning = isThisJob && session?.status === "running";
  const isPaused = isThisJob && session?.status === "paused";
  const otherJobActive = isActive && !isThisJob;

  async function handleStart() {
    clearError();
    const ok = await startTracking(jobId, jobTitle);
    if (ok) onClose();
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-600 to-green-600 px-6 py-5 text-white flex items-start justify-between">
          <div>
            <p className="text-emerald-200 text-xs font-medium mb-1">Work Progress</p>
            <h2 className="font-bold text-base">Track Progress</h2>
          </div>
          <button type="button" onClick={onClose} className="text-emerald-200 hover:text-white mt-0.5">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="rounded-xl bg-gray-50 border border-gray-100 p-4">
            <p className="text-xs text-gray-400 mb-1">Job</p>
            <p className="text-sm font-semibold text-gray-900">{jobTitle}</p>
            <p className="text-xs text-gray-500 mt-1 font-mono">{jobId}</p>
          </div>

          {isThisJob && (
            <div className="text-center py-2">
              <p className="text-xs text-gray-500 mb-1">Elapsed time</p>
              <p className="text-3xl font-mono font-extrabold text-emerald-700">{displayTime}</p>
              <p className="text-xs text-gray-400 mt-2">
                {isRunning
                  ? screenSharing
                    ? "Desktop screen is shared. Screenshots capture whatever is on your screen every 10s — even other apps."
                    : "Timer is running but screen is not shared. Share your entire screen to capture the desktop."
                  : "Timer is paused."}
              </p>
            </div>
          )}

          {!isThisJob && !otherJobActive && (
            <p className="text-xs text-gray-500 bg-gray-50 border border-gray-100 rounded-lg px-3 py-2">
              When you start, your browser will ask to share your screen. Choose <strong>Entire Screen</strong> so
              screenshots include any app or window on your desktop while the timer runs.
            </p>
          )}

          {otherJobActive && session && (
            <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
              You are already tracking <strong>{session.jobTitle}</strong>. Stop that session before starting a new one.
            </p>
          )}

          {error && (
            <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>
          )}

          <div className="flex flex-col gap-2">
            {!isThisJob && !otherJobActive && (
              <button
                type="button"
                disabled={actionLoading}
                onClick={handleStart}
                className="w-full py-3 rounded-xl bg-green-600 text-white text-sm font-bold hover:bg-green-700 transition disabled:opacity-50"
              >
                {actionLoading ? "Starting…" : "Start Tracking"}
              </button>
            )}

            {isThisJob && isRunning && !screenSharing && (
              <button
                type="button"
                disabled={actionLoading}
                onClick={() => shareScreen()}
                className="w-full py-3 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 transition disabled:opacity-50"
              >
                Share Entire Screen
              </button>
            )}

            {isThisJob && (
              <>
                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={() => (isRunning ? pauseTracking() : resumeTracking())}
                  className="w-full py-3 rounded-xl bg-emerald-100 text-emerald-800 text-sm font-bold hover:bg-emerald-200 transition disabled:opacity-50"
                >
                  {actionLoading ? "Please wait…" : isRunning ? "Pause Tracking" : "Resume Tracking"}
                </button>
                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={async () => {
                    await stopTracking();
                    onClose();
                  }}
                  className="w-full py-3 rounded-xl bg-red-500 text-white text-sm font-bold hover:bg-red-600 transition disabled:opacity-50"
                >
                  Stop Tracking
                </button>
              </>
            )}

            {(isPaused || isRunning) && isThisJob && (
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 rounded-xl text-sm font-semibold text-gray-500 hover:text-gray-700"
              >
                Close — timer keeps {isRunning ? "running" : "paused"} in the header
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
