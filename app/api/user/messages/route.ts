import { NextResponse } from "next/server";
import { userConversations } from "@/lib/user/data";

export async function GET() {
  const totalUnread = userConversations.reduce((s, c) => s + c.unread, 0);
  return NextResponse.json({
    data: userConversations.map((c) => ({
      id: c.id,
      participantName: c.name,
      participantInitials: c.initials,
      participantBg: c.bg,
      participantRole: c.role,
      jobTitle: c.jobTitle,
      lastMessage: c.lastMessage,
      lastMessageAt: c.time,
      unreadCount: c.unread,
      isOnline: c.online,
    })),
    totalUnread,
    page: 1,
    limit: 20,
    total: userConversations.length,
  });
}
