import { NextResponse } from "next/server";
import { getTrustedCompanies } from "@/app/lib/data";

export async function GET() {
  return NextResponse.json({ success: true, data: getTrustedCompanies() });
}
