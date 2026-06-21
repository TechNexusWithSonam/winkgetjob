"use client";

import { useEffect, useCallback } from "react";
import {
  MESSAGES_UNREAD_EVENT,
  totalUnreadFromListResponse,
  type MessagesPortal,
} from "@/lib/messages/events";
import { MESSAGES_POLL_INTERVAL_MS } from "@/lib/messages/utils";

export function useMessagesUnreadBadge(
  portal: MessagesPortal,
  onCount: (count: number) => void
) {
  const fetchUnread = useCallback(async () => {
    const api = portal === "employer" ? "/api/employer/messages" : "/api/user/messages";
    try {
      const r = await fetch(api, { credentials: "include", cache: "no-store" });
      if (!r.ok) return;
      const d = await r.json();
      onCount(totalUnreadFromListResponse(d));
    } catch {
      /* ignore */
    }
  }, [portal, onCount]);

  useEffect(() => {
    fetchUnread();

    const timer = setInterval(fetchUnread, MESSAGES_POLL_INTERVAL_MS);

    const onEvent = (e: Event) => {
      const { count, portal: eventPortal } = (
        e as CustomEvent<{ count: number; portal: MessagesPortal }>
      ).detail;
      if (eventPortal === portal) onCount(count);
    };

    window.addEventListener(MESSAGES_UNREAD_EVENT, onEvent);
    return () => {
      clearInterval(timer);
      window.removeEventListener(MESSAGES_UNREAD_EVENT, onEvent);
    };
  }, [fetchUnread, portal, onCount]);
}
