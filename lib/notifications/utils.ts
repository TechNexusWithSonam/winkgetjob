export type NotificationPortal = "employer" | "seeker";

export type NotificationCategory =
  | "message"
  | "application"
  | "proposal"
  | "approval"
  | "general";

export interface AppNotification {
  id: string;
  message: string;
  type: string;
  category: NotificationCategory;
  isRead: boolean;
  jobId?: string | null;
  conversationId?: string | null;
  applicationId?: string | null;
  invitationId?: string | null;
  relatedUserId?: string | null;
  createdAt: string;
}

export const NOTIFICATIONS_POLL_INTERVAL_MS = 60_000;

export function formatNotificationTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMin = Math.floor(diffMs / 60_000);
  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 7) return `${diffDay}d ago`;
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export function parseNotificationsResponse(
  portal: NotificationPortal,
  payload: Record<string, unknown>
): {
  items: AppNotification[];
  unreadCount: number;
  disabled: boolean;
} {
  const items = (portal === "employer"
    ? (payload.data as AppNotification[] | undefined)
    : (payload.data as AppNotification[] | undefined)) ?? [];
  const unreadCount = typeof payload.unreadCount === "number" ? payload.unreadCount : 0;
  const disabled = Boolean(payload.disabled) || payload.notificationsEnabled === false;
  return { items, unreadCount, disabled };
}
