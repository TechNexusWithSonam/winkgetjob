import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    counts: { critical: 0, warning: 0, info: 0 },
    data: [],
    total: 0,
    page: 1,
    limit: 50,
  });
}
