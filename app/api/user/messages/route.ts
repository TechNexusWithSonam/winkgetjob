import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ data: [], totalUnread: 0, page: 1, limit: 20, total: 0 });
}
