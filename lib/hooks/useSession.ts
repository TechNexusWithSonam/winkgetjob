"use client";

import { useCallback, useEffect, useState } from "react";

export interface SessionUser {
  id: string;
  fullName: string;
  email: string;
  role: "seeker" | "employer";
  companyName?: string;
  initials: string;
  avatarClass: string;
  avatarUrl?: string | null;
}

let cachedUser: SessionUser | null = null;
let cacheReady = false;
let inflight: Promise<SessionUser | null> | null = null;
const listeners = new Set<() => void>();

function notifySessionListeners() {
  listeners.forEach((listener) => listener());
}

async function fetchSession(force = false): Promise<SessionUser | null> {
  if (!force && cacheReady) return cachedUser;
  if (inflight) return inflight;

  inflight = fetch("/api/v1/auth/me", { credentials: "include", cache: "no-store" })
    .then(async (r) => {
      const data = await r.json().catch(() => null);
      if (r.ok && data?.success && data.user) {
        cachedUser = data.user as SessionUser;
      } else if (r.status === 401) {
        cachedUser = null;
      }
      cacheReady = true;
      notifySessionListeners();
      return cachedUser;
    })
    .catch(() => {
      cacheReady = true;
      return cachedUser;
    })
    .finally(() => {
      inflight = null;
    });

  return inflight;
}

export function clearSessionCache() {
  cachedUser = null;
  cacheReady = false;
  inflight = null;
  notifySessionListeners();
}

export function patchSessionUser(patch: Partial<SessionUser>) {
  if (!cachedUser) return;
  cachedUser = { ...cachedUser, ...patch };
  notifySessionListeners();
}

export function useSession() {
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const listener = () => setVersion((v) => v + 1);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const refresh = useCallback(async () => {
    cacheReady = false;
    return fetchSession(true);
  }, []);

  useEffect(() => {
    if (cacheReady) return;
    let cancelled = false;
    fetchSession().then(() => {
      if (!cancelled) setVersion((v) => v + 1);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  void version;

  return {
    user: cacheReady ? cachedUser : null,
    loading: !cacheReady,
    refresh,
  };
}
