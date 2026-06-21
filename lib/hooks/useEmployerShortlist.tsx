"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";

type ShortlistContextValue = {
  isEmployer: boolean;
  loaded: boolean;
  savedIds: Set<string>;
  isSaved: (freelancerId: string) => boolean;
  toggleSave: (freelancerId: string, redirectPath?: string) => Promise<void>;
  refreshIds: () => Promise<void>;
};

const ShortlistContext = createContext<ShortlistContextValue | null>(null);

export function EmployerShortlistProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [isEmployer, setIsEmployer] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  const refreshIds = useCallback(async () => {
    try {
      const meRes = await fetch("/api/v1/auth/me", { credentials: "include", cache: "no-store" });
      const meData = meRes.ok ? await meRes.json() : null;
      const employer = meData?.success && meData.user?.role === "employer";
      setIsEmployer(employer);

      if (!employer) {
        setSavedIds(new Set());
        return;
      }

      const res = await fetch("/api/employer/shortlist/ids", { credentials: "include", cache: "no-store" });
      const data = res.ok ? await res.json() : null;
      if (data?.success && Array.isArray(data.data)) {
        setSavedIds(new Set(data.data.map(String)));
      }
    } catch {
      setSavedIds(new Set());
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    refreshIds();
  }, [refreshIds]);

  const toggleSave = useCallback(
    async (freelancerId: string, redirectPath = "/freelancers") => {
      const meRes = await fetch("/api/v1/auth/me", { credentials: "include", cache: "no-store" });
      const meData = meRes.ok ? await meRes.json() : null;
      const employer = meData?.success && meData.user?.role === "employer";

      if (!employer) {
        router.push(`/login?role=employer&redirect=${encodeURIComponent(redirectPath)}`);
        return;
      }

      const id = String(freelancerId);
      const alreadySaved = savedIds.has(id);
      const method = alreadySaved ? "DELETE" : "POST";
      const res = await fetch(`/api/employer/shortlist/${encodeURIComponent(id)}`, {
        method,
        credentials: "include",
      });
      const data = await res.json().catch(() => null);

      if (res.status === 401) {
        router.push(`/login?role=employer&redirect=${encodeURIComponent(redirectPath)}`);
        return;
      }

      if (data?.success) {
        setSavedIds((prev) => {
          const next = new Set(prev);
          if (alreadySaved) next.delete(id);
          else next.add(id);
          return next;
        });
      }
    },
    [router, savedIds],
  );

  const value = useMemo<ShortlistContextValue>(
    () => ({
      isEmployer,
      loaded,
      savedIds,
      isSaved: (freelancerId) => savedIds.has(String(freelancerId)),
      toggleSave,
      refreshIds,
    }),
    [isEmployer, loaded, savedIds, toggleSave, refreshIds],
  );

  return <ShortlistContext.Provider value={value}>{children}</ShortlistContext.Provider>;
}

export function useEmployerShortlist() {
  const ctx = useContext(ShortlistContext);
  if (!ctx) {
    throw new Error("useEmployerShortlist must be used within EmployerShortlistProvider");
  }
  return ctx;
}

export function useEmployerShortlistOptional() {
  return useContext(ShortlistContext);
}
