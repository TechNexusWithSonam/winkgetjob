import { NextResponse } from "next/server";
import { getPublicStats } from "@/app/lib/data";

export async function GET() {
  return NextResponse.json({ success: true, data: getPublicStats() });
}
