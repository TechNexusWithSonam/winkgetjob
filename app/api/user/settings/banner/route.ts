import { NextRequest, NextResponse } from "next/server";
import { userSettings } from "@/lib/user/data";

export async function POST(req: NextRequest) {
  const { dataUrl } = await req.json();
  userSettings.profile.bannerUrl = dataUrl ?? "";
  return NextResponse.json({ bannerUrl: userSettings.profile.bannerUrl });
}
