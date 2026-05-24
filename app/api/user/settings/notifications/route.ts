import { NextRequest, NextResponse } from "next/server";
import { userSettings } from "@/lib/user/data";

export async function PUT(req: NextRequest) {
  const body = await req.json();
  Object.assign(userSettings.notifications, body);
  return NextResponse.json(userSettings.notifications);
}
