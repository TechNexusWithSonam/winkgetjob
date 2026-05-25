import { NextRequest, NextResponse } from "next/server";
import { userSettings } from "@/lib/user/data";

export async function POST(req: NextRequest) {
  const { dataUrl } = await req.json();
  userSettings.profile.photoUrl = dataUrl ?? "";
  return NextResponse.json({ photoUrl: userSettings.profile.photoUrl });
}
