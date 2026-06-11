"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  capturePageScreenshot,
  isDesktopCaptureStream,
  requestDisplayCaptureStream,
  stopDisplayCaptureStream,
} from "./captureScreenshot";
import { formatElapsed } from "./format";

export interface TrackingSession {
  sessionId: string;
  jobId: string;
  jobTitle: string;
  status: "running" | "paused" | "stopped";
  elapsedSeconds: number;
  startedAt?: string;
  lastResumeAt?: string | null;
  stoppedAt?: string | null;
}

interface WorkTrackingContextValue {
  session: TrackingSession | null;
  displaySeconds: number;
  displayTime: string;
  isActive: boolean;
  loading: boolean;
  actionLoading: boolean;
  error: string | null;
  screenSharing: boolean;
  startTracking: (jobId: string, jobTitle: string) => Promise<boolean>;
  pauseTracking: () => Promise<void>;
  resumeTracking: () => Promise<void>;
  stopTracking: () => Promise<void>;
  shareScreen: () => Promise<boolean>;
  clearError: () => void;
}

const WorkTrackingContext = createContext<WorkTrackingContextValue | null>(null);

const SCREENSHOT_INTERVAL_MS = 10_000;

function computeLiveSeconds(session: TrackingSession | null): number {
  if (!session) return 0;
  let total = session.elapsedSeconds || 0;
  if (session.status === "running" && session.lastResumeAt) {
    total += Math.floor((Date.now() - new Date(session.lastResumeAt).getTime()) / 1000);
  }
  return Math.max(0, total);
}

async function parseSessionResponse(res: Response): Promise<{ session: TrackingSession | null; error?: string }> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    return { session: null, error: data?.error?.message || "Request failed." };
  }
  return { session: data.session ?? null };
}

export function WorkTrackingProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<TrackingSession | null>(null);
  const [displaySeconds, setDisplaySeconds] = useState(0);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [screenSharing, setScreenSharing] = useState(false);
  const sessionRef = useRef<TrackingSession | null>(null);
  const screenshotBusy = useRef(false);
  const displayStreamRef = useRef<MediaStream | null>(null);

  const bindDisplayStream = useCallback((stream: MediaStream) => {
    stopDisplayCaptureStream(displayStreamRef.current);
    displayStreamRef.current = stream;
    setScreenSharing(true);

    const [track] = stream.getVideoTracks();
    if (!track) return;

    track.onended = () => {
      if (displayStreamRef.current === stream) {
        displayStreamRef.current = null;
        setScreenSharing(false);
        setError("Screen sharing stopped. Share your entire screen again to continue screenshots.");
      }
    };
  }, []);

  useEffect(() => {
    sessionRef.current = session;
  }, [session]);

  const syncDisplay = useCallback((s: TrackingSession | null) => {
    setDisplaySeconds(computeLiveSeconds(s));
  }, []);

  const refreshActive = useCallback(async () => {
    try {
      const res = await fetch("/api/user/work-tracking/sessions/active", {
        credentials: "include",
        cache: "no-store",
      });
      if (res.status === 401) {
        setSession(null);
        syncDisplay(null);
        return;
      }
      const { session: active } = await parseSessionResponse(res);
      setSession(active);
      syncDisplay(active);
    } catch {
      /* ignore — user may be logged out */
    } finally {
      setLoading(false);
    }
  }, [syncDisplay]);

  useEffect(() => {
    refreshActive();
  }, [refreshActive]);

  useEffect(() => {
    if (!session || session.status !== "running" || displayStreamRef.current?.active) return;
    setError("Share your entire screen to capture desktop screenshots while the timer runs.");
  }, [session?.sessionId, session?.status]);

  useEffect(() => {
    if (!session || session.status !== "running") return;
    const id = window.setInterval(() => {
      syncDisplay(sessionRef.current);
    }, 1000);
    return () => window.clearInterval(id);
  }, [session?.sessionId, session?.status, syncDisplay]);

  const uploadScreenshot = useCallback(async () => {
    const s = sessionRef.current;
    if (!s || s.status !== "running" || screenshotBusy.current) return;
    if (!displayStreamRef.current?.active) return;

    screenshotBusy.current = true;
    try {
      const elapsedSeconds = computeLiveSeconds(s);
      const imageBase64 = await capturePageScreenshot(elapsedSeconds, displayStreamRef.current);
      if (!imageBase64) return;
      await fetch(`/api/user/work-tracking/sessions/${s.sessionId}/screenshots`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64,
          elapsedSeconds,
          capturedAt: new Date().toISOString(),
        }),
      });
    } finally {
      screenshotBusy.current = false;
    }
  }, []);

  useEffect(() => {
    if (!session || session.status !== "running") return;

    const intervalId = window.setInterval(() => {
      uploadScreenshot();
    }, SCREENSHOT_INTERVAL_MS);

    const initialDelay = window.setTimeout(() => {
      uploadScreenshot();
    }, 3_000);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(initialDelay);
    };
  }, [session?.sessionId, session?.status, uploadScreenshot]);

  const applySession = useCallback(
    (next: TrackingSession | null) => {
      setSession(next);
      syncDisplay(next);
    },
    [syncDisplay],
  );

  const startTracking = useCallback(
    async (jobId: string, _jobTitle: string) => {
      setActionLoading(true);
      setError(null);
      try {
        const stream = await requestDisplayCaptureStream();
        if (!stream) {
          setError(
            "Screen sharing is required. Click Start again and choose Entire Screen in the browser dialog.",
          );
          return false;
        }
        bindDisplayStream(stream);

        if (!isDesktopCaptureStream(stream)) {
          setError(
            "For desktop screenshots, select Entire Screen (not a single window or tab) in the share dialog.",
          );
        }

        const res = await fetch(`/api/user/work-tracking/${encodeURIComponent(jobId)}/sessions/start`, {
          method: "POST",
          credentials: "include",
        });
        const { session: next, error: err } = await parseSessionResponse(res);
        if (!res.ok || !next) {
          stopDisplayCaptureStream(stream);
          setScreenSharing(false);
          setError(err || "Could not start tracking.");
          return false;
        }
        applySession(next);
        return true;
      } catch {
        setError("Network error. Please try again.");
        return false;
      } finally {
        setActionLoading(false);
      }
    },
    [applySession, bindDisplayStream],
  );

  const pauseTracking = useCallback(async () => {
    const s = sessionRef.current;
    if (!s) return;
    setActionLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/user/work-tracking/sessions/${s.sessionId}/pause`, {
        method: "PATCH",
        credentials: "include",
      });
      const { session: next, error: err } = await parseSessionResponse(res);
      if (!res.ok || !next) {
        setError(err || "Could not pause tracking.");
        return;
      }
      applySession(next);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setActionLoading(false);
    }
  }, [applySession]);

  const resumeTracking = useCallback(async () => {
    const s = sessionRef.current;
    if (!s) return;
    setActionLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/user/work-tracking/sessions/${s.sessionId}/resume`, {
        method: "PATCH",
        credentials: "include",
      });
      const { session: next, error: err } = await parseSessionResponse(res);
      if (!res.ok || !next) {
        setError(err || "Could not resume tracking.");
        return;
      }
      applySession(next);

      if (!displayStreamRef.current?.active) {
        const stream = await requestDisplayCaptureStream();
        if (stream) {
          bindDisplayStream(stream);
        } else {
          setError("Share your entire screen to resume desktop screenshots.");
        }
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setActionLoading(false);
    }
  }, [applySession, bindDisplayStream]);

  const stopTracking = useCallback(async () => {
    const s = sessionRef.current;
    if (!s) return;
    setActionLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/user/work-tracking/sessions/${s.sessionId}/stop`, {
        method: "PATCH",
        credentials: "include",
      });
      const { session: next, error: err } = await parseSessionResponse(res);
      if (!res.ok) {
        setError(err || "Could not stop tracking.");
        return;
      }
      applySession(null);
      stopDisplayCaptureStream(displayStreamRef.current);
      displayStreamRef.current = null;
      setScreenSharing(false);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setActionLoading(false);
    }
  }, [applySession]);

  const shareScreen = useCallback(async () => {
    setError(null);
    const stream = await requestDisplayCaptureStream();
    if (!stream) {
      setError("Could not share screen. Choose Entire Screen in the browser dialog.");
      return false;
    }
    bindDisplayStream(stream);
    if (!isDesktopCaptureStream(stream)) {
      setError("Select Entire Screen (not a window or tab) for full desktop capture.");
    }
    return true;
  }, [bindDisplayStream]);

  const value = useMemo<WorkTrackingContextValue>(
    () => ({
      session,
      displaySeconds,
      displayTime: formatElapsed(displaySeconds),
      isActive: !!session && (session.status === "running" || session.status === "paused"),
      loading,
      actionLoading,
      error,
      screenSharing,
      startTracking,
      pauseTracking,
      resumeTracking,
      stopTracking,
      shareScreen,
      clearError: () => setError(null),
    }),
    [
      session,
      displaySeconds,
      loading,
      actionLoading,
      error,
      screenSharing,
      startTracking,
      pauseTracking,
      resumeTracking,
      stopTracking,
      shareScreen,
    ],
  );

  return <WorkTrackingContext.Provider value={value}>{children}</WorkTrackingContext.Provider>;
}

export function useWorkTracking() {
  const ctx = useContext(WorkTrackingContext);
  if (!ctx) {
    throw new Error("useWorkTracking must be used within WorkTrackingProvider");
  }
  return ctx;
}

export function useWorkTrackingOptional() {
  return useContext(WorkTrackingContext);
}
