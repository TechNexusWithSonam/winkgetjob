const AVATAR_COLORS = [
  "bg-gradient-to-br from-purple-400 to-purple-600",
  "bg-gradient-to-br from-blue-400 to-blue-600",
  "bg-gradient-to-br from-emerald-400 to-emerald-600",
  "bg-gradient-to-br from-cyan-400 to-cyan-600",
  "bg-gradient-to-br from-pink-400 to-pink-600",
  "bg-gradient-to-br from-orange-400 to-orange-600",
  "bg-gradient-to-br from-indigo-400 to-indigo-600",
  "bg-gradient-to-br from-teal-400 to-teal-600",
];

export function initialsFromName(name: string): string {
  const parts = (name || "").trim().split(/\s+/);
  if (!parts[0]) return "?";
  return parts.length === 1
    ? parts[0].substring(0, 2).toUpperCase()
    : (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function avatarColorForName(name: string): string {
  let hash = 0;
  for (const c of name || "") hash = c.charCodeAt(0) + ((hash << 5) - hash);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export function formatMessageTimestamp(date: string | Date): string {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  const time = d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
  return `${day}-${month}-${year} ${time}`;
}

export function formatListTimestamp(date: string | Date): string {
  const d = new Date(date);
  const now = new Date();
  if (d.toDateString() === now.toDateString()) {
    return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
  }
  return d.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
}

export interface NormalizedConversation {
  id: string;
  participantName: string;
  participantInitials: string;
  participantBg: string;
  participantRole: string;
  jobTitle: string;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
}

export interface NormalizedMessage {
  id: string;
  text: string;
  fromMe: boolean;
  sentAt: string;
}

export function sortConversationsByRecent(conversations: NormalizedConversation[]): NormalizedConversation[] {
  return [...conversations].sort(
    (a, b) => new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime()
  );
}

export function sortMessagesChronological(messages: NormalizedMessage[]): NormalizedMessage[] {
  return [...messages].sort((a, b) => new Date(a.sentAt).getTime() - new Date(b.sentAt).getTime());
}

/** How often the messages page refreshes conversation list and open chat (REST polling, not WebSocket). */
export const MESSAGES_POLL_INTERVAL_MS = 30_000;

/** Max messages loaded per conversation (most recent only). */
export const MESSAGES_HISTORY_LIMIT = 100;
