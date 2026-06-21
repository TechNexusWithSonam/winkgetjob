import type { NotificationCategory, NotificationPortal } from "./utils";

export function getNotificationRedirect(
  category: NotificationCategory,
  portal: NotificationPortal,
  notification: {
    conversationId?: string | null;
    applicationId?: string | null;
    invitationId?: string | null;
  }
): string {
  const conv = notification.conversationId
    ? `?conversation=${encodeURIComponent(notification.conversationId)}`
    : "";

  if (category === "message") {
    return portal === "employer"
      ? `/employer/messages${conv}`
      : `/dashboard/messages${conv}`;
  }

  if (category === "application" || category === "approval") {
    return portal === "employer" ? "/employer/applications" : "/dashboard/applications";
  }

  if (category === "proposal") {
    return portal === "employer" ? "/employer/proposals" : "/dashboard/proposals";
  }

  return portal === "employer" ? "/employer" : "/dashboard";
}
