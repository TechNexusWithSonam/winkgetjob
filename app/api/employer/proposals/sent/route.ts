import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    data: [],
    counts: { pending: 0, accepted: 0, declined: 0 },
  });
}
