import { NextRequest, NextResponse } from "next/server";
import { userConversations } from "@/lib/user/data";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ conversationId: string }> }) {
  const { conversationId } = await params;
  const conv = userConversations.find((c) => c.id === conversationId);
  if (!conv) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Conversation not found", status: 404 } }, { status: 404 });
  const idx = userConversations.indexOf(conv);
  userConversations[idx] = { ...conv, unread: 0 };
  return NextResponse.json({
    conversationId: conv.id,
    participant: {
      id: conv.id,
      name: conv.name,
      initials: conv.initials,
      bg: conv.bg,
      role: conv.role,
      isOnline: conv.online,
      jobTitle: conv.jobTitle,
    },
    messages: conv.messages.map((m) => ({
      id: m.id,
      text: m.text,
      fromMe: m.sender === "me",
      sentAt: m.time,
    })),
    page: 1,
    limit: 50,
    total: conv.messages.length,
  });
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ conversationId: string }> }) {
  const { conversationId } = await params;
  const idx = userConversations.findIndex((c) => c.id === conversationId);
  if (idx === -1) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Conversation not found", status: 404 } }, { status: 404 });
  const body = await req.json();
  const text = String(body.text ?? "").trim();
  if (!text) return NextResponse.json({ error: { code: "INVALID", message: "Text required", status: 422 } }, { status: 422 });
  const messageId = `msg-${Date.now()}`;
  const sentAt = new Date().toISOString();
  const newMsg = { id: messageId, sender: "me" as const, text, time: sentAt };
  userConversations[idx] = {
    ...userConversations[idx],
    messages: [...userConversations[idx].messages, newMsg],
    lastMessage: text,
    time: sentAt,
  };
  return NextResponse.json({ messageId, sentAt }, { status: 201 });
}
