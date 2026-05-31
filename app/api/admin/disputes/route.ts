import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    data: [],
    counts: { Open: 0, "Under Review": 0, Escalated: 0, Resolved: 0 },
  });
}
