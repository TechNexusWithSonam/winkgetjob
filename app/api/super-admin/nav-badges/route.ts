import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ adminCount: 0, openDisputeCount: 0 });
}
