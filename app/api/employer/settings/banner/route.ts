import { NextRequest, NextResponse } from "next/server";
import { employerSettings } from "@/lib/employer/data";

export async function POST(req: NextRequest) {
  const { dataUrl } = await req.json();
  employerSettings.company.bannerUrl = dataUrl ?? "";
  return NextResponse.json({ bannerUrl: employerSettings.company.bannerUrl });
}
