import { NextResponse } from "next/server";
import { HOME_CATEGORIES } from "@/app/lib/data";

export async function GET() {
  return NextResponse.json({ success: true, data: HOME_CATEGORIES });
}
