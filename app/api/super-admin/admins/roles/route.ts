import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";
import { ROLE_PERMISSIONS } from "@/lib/mock-admins";

export async function GET(req: NextRequest) {
  const backendRes = await proxySA(req, "/api/super-admin/admins/roles");
  if (backendRes.status === 200) return backendRes;

  return NextResponse.json({ roles: ROLE_PERMISSIONS });
}
