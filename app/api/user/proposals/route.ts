import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    data: [],
    page: 1,
    limit: 20,
    total: 0,
    counts: { pending: 0, accepted: 0, rejected: 0, withdrawn: 0 },
  });
}
