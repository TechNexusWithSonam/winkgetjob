"use client";

import { useCallback, useEffect, useState } from "react";
import {
  NOTIFICATIONS_POLL_INTERVAL_MS,
  parseNotificationsResponse,
  type AppNotification,
  type NotificationPortal,
} from "./utils";

export function useNotificationsPoll(portal: NotificationPortal) {
  const [items, setItems] = useState<AppNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const [loading, setLoading] = useState(true);

  const apiBase =
    portal === "employer" ? "/api/employer/notifications" : "/api/user/notifications";

  const fetchNotifications = useCallback(async () => {
    try {
      const r = await fetch(apiBase, { credentials: "include", cache: "no-store" });
      if (!r.ok) return;
      const d = await r.json();
      const parsed = parseNotificationsResponse(portal, d);
      setItems(parsed.disabled ? [] : parsed.items);
      setUnreadCount(parsed.disabled ? 0 : parsed.unreadCount);
      setDisabled(parsed.disabled);
    } catch {
      /* ignore */
    } finally {
      setLoading(false);
    }
  }, [apiBase, portal]);

  const markRead = useCallback(
    async (id: string) => {
      try {
        await fetch(`${apiBase}/${encodeURIComponent(id)}/read`, {
          method: "PATCH",
          credentials: "include",
        });
        setItems((prev) =>
          prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
        );
        setUnreadCount((c) => Math.max(0, c - 1));
      } catch {
        /* ignore */
      }
    },
    [apiBase]
  );

  const markAllRead = useCallback(async () => {
    try {
      await fetch(`${apiBase}/read-all`, {
        method: "PATCH",
        credentials: "include",
      });
      setItems((prev) => prev.map((n) => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch {
      /* ignore */
    }
  }, [apiBase]);

  useEffect(() => {
    fetchNotifications();
    const timer = setInterval(fetchNotifications, NOTIFICATIONS_POLL_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [fetchNotifications]);

  return {
    items,
    unreadCount,
    disabled,
    loading,
    refresh: fetchNotifications,
    markRead,
    markAllRead,
  };
}
