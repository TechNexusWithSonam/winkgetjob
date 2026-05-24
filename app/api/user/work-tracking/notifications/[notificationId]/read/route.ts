import { NextRequest, NextResponse } from "next/server";
import { workNotifications } from "@/lib/user/data";

export async function PATCH(_req: NextRequest, { params }: { params: Promise<{ notificationId: string }> }) {
  const { notificationId } = await params;
  const idx = workNotifications.findIndex((n) => n.id === notificationId);
  if (idx !== -1) workNotifications[idx] = { ...workNotifications[idx], isRead: true };
  return NextResponse.json({ isRead: true });
}
