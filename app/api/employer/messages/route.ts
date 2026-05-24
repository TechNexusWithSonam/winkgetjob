import { conversations } from "@/lib/employer/data";

export async function GET() {
  const list = conversations.map(({ messages: _m, ...rest }) => rest);
  const totalUnread = conversations.reduce((s, c) => s + c.unread, 0);
  return Response.json({ data: list, totalUnread });
}
