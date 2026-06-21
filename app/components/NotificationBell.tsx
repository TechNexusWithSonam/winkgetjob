"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getNotificationRedirect } from "@/lib/notifications/routes";
import { formatNotificationTime } from "@/lib/notifications/utils";
import { useNotificationsPoll } from "@/lib/notifications/useNotificationsPoll";
import type { AppNotification, NotificationPortal } from "@/lib/notifications/utils";

interface NotificationBellProps {
  portal: NotificationPortal;
}

export default function NotificationBell({ portal }: NotificationBellProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const { items, unreadCount, disabled, loading, markRead, markAllRead } =
    useNotificationsPoll(portal);

  useEffect(() => {
    if (!open) return;
    function onDocClick(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [open]);

  async function handleClick(n: AppNotification) {
    if (!n.isRead) await markRead(n.id);
    setOpen(false);
    router.push(getNotificationRedirect(n.category, portal, n));
  }

  const bellBtnClass =
    portal === "employer"
      ? "relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
      : "relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors";

  return (
    <div className="relative" ref={panelRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={bellBtnClass}
        title="Notifications"
        aria-label="Notifications"
        aria-expanded={open}
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>
        {!disabled && unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 min-w-[8px] h-2 px-0.5 bg-red-500 rounded-full ring-2 ring-white" />
        )}
      </button>

      {open && (
        <div
          className={`absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border shadow-lg z-50 overflow-hidden ${
            portal === "employer"
              ? "bg-white border-slate-200"
              : "bg-white border-gray-100"
          }`}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
            <p className="text-sm font-semibold text-slate-800">Notifications</p>
            {!disabled && unreadCount > 0 && (
              <button
                type="button"
                onClick={() => markAllRead()}
                className="text-xs font-semibold text-green-600 hover:text-green-700"
              >
                Mark all read
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto">
            {loading ? (
              <p className="px-4 py-6 text-sm text-slate-400 text-center">Loading…</p>
            ) : disabled ? (
              <p className="px-4 py-6 text-sm text-slate-400 text-center">
                Notifications are turned off in Settings.
              </p>
            ) : items.length === 0 ? (
              <p className="px-4 py-6 text-sm text-slate-400 text-center">No notifications yet.</p>
            ) : (
              items.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => handleClick(n)}
                  className={`w-full text-left px-4 py-3 border-b border-slate-50 hover:bg-slate-50 transition-colors ${
                    !n.isRead ? "bg-green-50/40" : ""
                  }`}
                >
                  <p className="text-sm text-slate-800 leading-snug">{n.message}</p>
                  <p className="text-xs text-slate-400 mt-1">{formatNotificationTime(n.createdAt)}</p>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
