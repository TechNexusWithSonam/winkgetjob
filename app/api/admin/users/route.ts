import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    data: [],
    stats: { total: 0, flagged: 0, suspended: 0, pending: 0 },
  });
}
