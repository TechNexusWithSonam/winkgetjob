"use client";

import { useCallback, useEffect, useState } from "react";

export function useSeekerAppliedJobs(isSeeker: boolean) {
  const [appliedIds, setAppliedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(isSeeker);

  const refresh = useCallback(() => {
    if (!isSeeker) {
      setAppliedIds(new Set());
      setLoading(false);
      return;
    }
    setLoading(true);
    fetch("/api/user/jobs/applied-ids", { credentials: "include", cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { jobIds: [] }))
      .then((data) => setAppliedIds(new Set((data.jobIds ?? []).map(String))))
      .catch(() => setAppliedIds(new Set()))
      .finally(() => setLoading(false));
  }, [isSeeker]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const markApplied = useCallback((jobId: string) => {
    setAppliedIds((prev) => new Set(prev).add(String(jobId)));
  }, []);

  const hasApplied = useCallback((jobId: string) => appliedIds.has(String(jobId)), [appliedIds]);

  return { appliedIds, hasApplied, markApplied, refresh, loading };
}
