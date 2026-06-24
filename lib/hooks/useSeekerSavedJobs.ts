"use client";

import { useCallback, useEffect, useState } from "react";

let cachedIds: Set<string> | null = null;
let cacheReady = false;
let inflight: Promise<Set<string>> | null = null;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((fn) => fn());
}

async function fetchSavedIds(): Promise<Set<string>> {
  if (inflight) return inflight;

  inflight = fetch("/api/user/jobs/saved-ids", { credentials: "include", cache: "no-store" })
    .then(async (r) => {
      if (r.ok) {
        const data = await r.json();
        cachedIds = new Set((data.jobIds ?? []).map(String));
      } else {
        cachedIds = new Set();
      }
      cacheReady = true;
      notify();
      return cachedIds;
    })
    .catch(() => {
      cachedIds = cachedIds ?? new Set();
      cacheReady = true;
      return cachedIds;
    })
    .finally(() => {
      inflight = null;
    });

  return inflight;
}

export function invalidateSavedJobsCache() {
  cachedIds = null;
  cacheReady = false;
  inflight = null;
}

export function useSeekerSavedJobs(isSeeker: boolean) {
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const listener = () => setVersion((v) => v + 1);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const refresh = useCallback(async () => {
    if (!isSeeker) {
      cachedIds = new Set();
      cacheReady = true;
      notify();
      return cachedIds;
    }
    cacheReady = false;
    cachedIds = null;
    return fetchSavedIds();
  }, [isSeeker]);

  useEffect(() => {
    if (!isSeeker) {
      cachedIds = new Set();
      cacheReady = true;
      notify();
      return;
    }
    if (cacheReady) return;
    let cancelled = false;
    fetchSavedIds().then(() => {
      if (!cancelled) setVersion((v) => v + 1);
    });
    return () => {
      cancelled = true;
    };
  }, [isSeeker]);

  void version;

  const savedIds = isSeeker && cacheReady && cachedIds ? cachedIds : new Set<string>();

  const isSaved = useCallback((jobId: string) => savedIds.has(String(jobId)), [savedIds]);

  const toggleSave = useCallback(
    async (jobId: string): Promise<boolean> => {
      const id = String(jobId);
      const wasSaved = savedIds.has(id);
      const method = wasSaved ? "DELETE" : "POST";

      const res = await fetch(`/api/user/jobs/${encodeURIComponent(id)}/save`, {
        method,
        credentials: "include",
      });

      if (!res.ok) return false;

      const next = new Set(savedIds);
      if (wasSaved) next.delete(id);
      else next.add(id);
      cachedIds = next;
      cacheReady = true;
      notify();
      return true;
    },
    [savedIds],
  );

  return {
    savedIds,
    isSaved,
    toggleSave,
    refresh,
    loading: isSeeker && !cacheReady,
  };
}
