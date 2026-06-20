import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";
import { mockDisputes, getDisputeCounts } from "@/lib/mock-disputes";

export async function GET(req: NextRequest) {
  const res = await proxySA(req, "/api/super-admin/disputes");
  if (res.status === 200) return res;
  return NextResponse.json({ data: mockDisputes, counts: getDisputeCounts() });
}
