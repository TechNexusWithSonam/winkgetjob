import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    data: [],
    counts: { new: 0, shortlisted: 0, accepted: 0, rejected: 0 },
  });
}
