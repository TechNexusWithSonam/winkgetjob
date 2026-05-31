import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    data: [],
    page: 1,
    limit: 20,
    total: 0,
    counts: { active: 0, completed: 0, cancelled: 0 },
  });
}
