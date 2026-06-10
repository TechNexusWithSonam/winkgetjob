import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { proxySA } from "@/lib/proxy";

export async function GET(req: NextRequest) {
  const store = await cookies();
  if (store.get("sa-token")?.value === "mock-sa-token-local-dev") {
    return NextResponse.json({ adminCount: 3, openDisputeCount: 2 });
  }
  return proxySA(req, "/api/super-admin/nav-badges");
}
