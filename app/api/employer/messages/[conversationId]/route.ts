import { NextRequest } from "next/server";
import { conversations } from "@/lib/employer/data";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ conversationId: string }> }
) {
  const { conversationId } = await params;
  const conv = conversations.find((c) => c.id === conversationId);
  if (!conv) return Response.json({ error: "Conversation not found" }, { status: 404 });
  conv.unread = 0;
  return Response.json(conv);
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ conversationId: string }> }
) {
  const { conversationId } = await params;
  const conv = conversations.find((c) => c.id === conversationId);
  if (!conv) return Response.json({ error: "Conversation not found" }, { status: 404 });

  const body = await request.json() as { text: string };
  if (!body.text?.trim()) return Response.json({ error: "text required" }, { status: 400 });

  const now = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  const msg = { id: String(Date.now()), text: body.text.trim(), time: now, fromMe: true };
  conv.messages.push(msg);
  conv.lastMessage = msg.text;
  conv.lastTime = now;
  return Response.json(msg, { status: 201 });
}
