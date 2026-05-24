import { NextRequest, NextResponse } from "next/server";
import { earningsTransactions } from "@/lib/user/data";

export async function GET(req: NextRequest) {
  const type = req.nextUrl.searchParams.get("type");
  const filtered = type ? earningsTransactions.filter((t) => t.type === type) : earningsTransactions;
  return NextResponse.json({ data: filtered, page: 1, limit: 20, total: filtered.length });
}
