export const MESSAGES_UNREAD_EVENT = "winkget:messages-unread";

export type MessagesPortal = "employer" | "seeker";

export function dispatchMessagesUnread(count: number, portal: MessagesPortal) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(MESSAGES_UNREAD_EVENT, { detail: { count, portal } })
  );
}

export function sumConversationUnread(
  conversations: { unreadCount?: number }[]
): number {
  return conversations.reduce((s, c) => s + (c.unreadCount ?? 0), 0);
}

export function totalUnreadFromListResponse(data: {
  totalUnread?: number;
  data?: { unreadCount?: number }[];
}): number {
  if (typeof data.totalUnread === "number") return data.totalUnread;
  return sumConversationUnread(data.data ?? []);
}
