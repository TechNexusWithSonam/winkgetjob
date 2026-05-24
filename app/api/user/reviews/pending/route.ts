import { NextResponse } from "next/server";
import { pendingReviews } from "@/lib/user/data";

export async function GET() {
  return NextResponse.json({ data: pendingReviews });
}
